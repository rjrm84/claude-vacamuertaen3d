// ia-puente: servidor MCP remoto (Cloudflare Workers) que le da a Claude
// tres herramientas: preguntar_grok, preguntar_gemini y segunda_opinion.
// Las claves viven como secretos de wrangler (XAI_API_KEY, GEMINI_API_KEY)
// y el acceso se protege con un token propio en la URL: /mcp/<ACCESS_TOKEN>.

const PROTOCOL = "2025-06-18";
const SERVER = { name: "ia-puente", version: "1.0.0" };

const TOOLS = [
  {
    name: "preguntar_grok",
    description:
      "Le pregunta a Grok (xAI). Úsalo para lo que se está hablando ahora en X, tendencias y noticias en tiempo real. Devuelve el texto de la respuesta.",
    inputSchema: {
      type: "object",
      properties: {
        pregunta: { type: "string", description: "Lo que querés preguntarle a Grok." },
        contexto: { type: "string", description: "Contexto opcional (por ejemplo, el de vacamuertaen3d)." },
      },
      required: ["pregunta"],
    },
  },
  {
    name: "preguntar_gemini",
    description:
      "Le pregunta a Gemini (Google). Úsalo para una segunda opinión, temas de YouTube y Google, o análisis de textos largos. Devuelve el texto de la respuesta.",
    inputSchema: {
      type: "object",
      properties: {
        pregunta: { type: "string", description: "Lo que querés preguntarle a Gemini." },
        contexto: { type: "string", description: "Contexto opcional." },
      },
      required: ["pregunta"],
    },
  },
  {
    name: "segunda_opinion",
    description:
      "Manda la misma pregunta a Grok y a Gemini en paralelo y devuelve las dos respuestas lado a lado para comparar.",
    inputSchema: {
      type: "object",
      properties: {
        pregunta: { type: "string" },
        contexto: { type: "string" },
      },
      required: ["pregunta"],
    },
  },
];

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });

const rpcResult = (id, result) => ({ jsonrpc: "2.0", id, result });
const rpcError = (id, code, message) => ({ jsonrpc: "2.0", id, error: { code, message } });

function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function prompt(args) {
  const p = String(args?.pregunta ?? "").trim();
  if (!p) throw new Error("Falta la pregunta.");
  if (p.length > 8000) throw new Error("La pregunta es demasiado larga (máximo 8000 caracteres).");
  const c = String(args?.contexto ?? "").trim().slice(0, 8000);
  return { p, c };
}

// Tope diario opcional: si existe el KV "USO", cuenta llamadas por día.
async function checkQuota(env) {
  if (!env.USO) return;
  const max = Number(env.MAX_LLAMADAS_DIA || 100);
  const key = "dia:" + new Date().toISOString().slice(0, 10);
  const n = Number((await env.USO.get(key)) || 0);
  if (n >= max) throw new Error(`Se alcanzó el tope diario de ${max} consultas. Probá mañana o subí MAX_LLAMADAS_DIA.`);
  await env.USO.put(key, String(n + 1), { expirationTtl: 60 * 60 * 48 });
}

export async function askGrok(env, { p, c }, fetchImpl = fetch) {
  if (!env.XAI_API_KEY) throw new Error("Falta configurar XAI_API_KEY (wrangler secret put XAI_API_KEY).");
  const messages = [];
  if (c) messages.push({ role: "system", content: c });
  messages.push({ role: "user", content: p });
  const r = await fetchImpl("https://api.x.ai/v1/chat/completions", {
    method: "POST",
    headers: { authorization: `Bearer ${env.XAI_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({ model: env.XAI_MODEL || "grok-4", messages }),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`Grok respondió ${r.status}: ${data?.error?.message || data?.error || "error"}`);
  return data?.choices?.[0]?.message?.content ?? "(Grok no devolvió texto)";
}

export async function askGemini(env, { p, c }, fetchImpl = fetch) {
  if (!env.GEMINI_API_KEY) throw new Error("Falta configurar GEMINI_API_KEY (wrangler secret put GEMINI_API_KEY).");
  const model = env.GEMINI_MODEL || "gemini-2.5-flash";
  const body = { contents: [{ role: "user", parts: [{ text: p }] }] };
  if (c) body.systemInstruction = { parts: [{ text: c }] };
  const r = await fetchImpl(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
    method: "POST",
    headers: { "x-goog-api-key": env.GEMINI_API_KEY, "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`Gemini respondió ${r.status}: ${data?.error?.message || "error"}`);
  const parts = data?.candidates?.[0]?.content?.parts || [];
  return parts.map((x) => x.text || "").join("").trim() || "(Gemini no devolvió texto)";
}

async function callTool(env, name, args, fetchImpl) {
  const q = prompt(args);
  await checkQuota(env);
  if (name === "preguntar_grok") return await askGrok(env, q, fetchImpl);
  if (name === "preguntar_gemini") return await askGemini(env, q, fetchImpl);
  if (name === "segunda_opinion") {
    const [g, m] = await Promise.allSettled([askGrok(env, q, fetchImpl), askGemini(env, q, fetchImpl)]);
    const out = (s) => (s.status === "fulfilled" ? s.value : `Error: ${s.reason?.message || s.reason}`);
    return `## Grok\n\n${out(g)}\n\n## Gemini\n\n${out(m)}`;
  }
  throw new Error(`Herramienta desconocida: ${name}`);
}

export async function handleRpc(env, msg, fetchImpl = fetch) {
  const { id, method, params } = msg || {};
  if (method === "initialize") {
    return rpcResult(id, {
      protocolVersion: params?.protocolVersion || PROTOCOL,
      capabilities: { tools: {} },
      serverInfo: SERVER,
      instructions:
        "Herramientas para consultar a Grok y a Gemini. Verificá lo que devuelvan antes de usarlo y citá de qué IA vino cada dato.",
    });
  }
  if (method === "ping") return rpcResult(id, {});
  if (method === "tools/list") return rpcResult(id, { tools: TOOLS });
  if (method === "tools/call") {
    try {
      const text = await callTool(env, params?.name, params?.arguments, fetchImpl);
      return rpcResult(id, { content: [{ type: "text", text }] });
    } catch (e) {
      return rpcResult(id, { content: [{ type: "text", text: String(e.message || e) }], isError: true });
    }
  }
  if (id === undefined || id === null) return null; // notificación: sin respuesta
  return rpcError(id, -32601, `Método no soportado: ${method}`);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const m = url.pathname.match(/^\/mcp\/([^/]+)\/?$/);
    if (url.pathname === "/" ) return new Response("ia-puente: servidor MCP. Usá /mcp/<token>.", { status: 200 });
    if (!m) return new Response("No encontrado", { status: 404 });
    if (!env.ACCESS_TOKEN || !safeEqual(m[1], env.ACCESS_TOKEN)) return new Response("No autorizado", { status: 401 });
    if (request.method === "GET") return new Response("Método no permitido", { status: 405, headers: { allow: "POST" } });
    if (request.method !== "POST") return new Response("Método no permitido", { status: 405 });

    let body;
    try {
      body = await request.json();
    } catch {
      return json(rpcError(null, -32700, "JSON inválido"), 400);
    }
    if (Array.isArray(body)) {
      const out = (await Promise.all(body.map((x) => handleRpc(env, x)))).filter(Boolean);
      return out.length ? json(out) : new Response(null, { status: 202 });
    }
    const res = await handleRpc(env, body);
    return res ? json(res) : new Response(null, { status: 202 });
  },
};
