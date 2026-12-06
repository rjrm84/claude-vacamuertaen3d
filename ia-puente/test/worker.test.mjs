import test from "node:test";
import assert from "node:assert/strict";
import worker, { handleRpc } from "../src/worker.js";

const env = { ACCESS_TOKEN: "t0k3n-de-prueba-123", XAI_API_KEY: "x", GEMINI_API_KEY: "g" };

const fakeFetch = async (url, init) => {
  const body = JSON.parse(init.body);
  if (url.includes("api.x.ai")) {
    assert.equal(init.headers.authorization, "Bearer x");
    return new Response(JSON.stringify({ choices: [{ message: { content: "respuesta grok: " + body.messages.at(-1).content } }] }));
  }
  if (url.includes("generativelanguage")) {
    assert.equal(init.headers["x-goog-api-key"], "g");
    return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: "respuesta gemini: " + body.contents[0].parts[0].text }] } }] }));
  }
  throw new Error("url inesperada " + url);
};

const req = (path, body, method = "POST") =>
  new Request("https://ia-puente.example.workers.dev" + path, {
    method,
    headers: { "content-type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

test("rechaza token incorrecto o ausente", async () => {
  assert.equal((await worker.fetch(req("/mcp/malo", { jsonrpc: "2.0", id: 1, method: "ping" }), env)).status, 401);
  assert.equal((await worker.fetch(req("/mcp/x", { jsonrpc: "2.0", id: 1, method: "ping" }), {})).status, 401);
  assert.equal((await worker.fetch(req("/otra", {}), env)).status, 404);
});

test("initialize y tools/list", async () => {
  const r = await worker.fetch(req("/mcp/" + env.ACCESS_TOKEN, { jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-06-18" } }), env);
  const j = await r.json();
  assert.equal(j.result.serverInfo.name, "ia-puente");
  assert.ok(j.result.capabilities.tools);
  const l = await (await worker.fetch(req("/mcp/" + env.ACCESS_TOKEN, { jsonrpc: "2.0", id: 2, method: "tools/list" }), env)).json();
  assert.deepEqual(l.result.tools.map((t) => t.name), ["preguntar_grok", "preguntar_gemini", "segunda_opinion"]);
});

test("notificación devuelve 202", async () => {
  const r = await worker.fetch(req("/mcp/" + env.ACCESS_TOKEN, { jsonrpc: "2.0", method: "notifications/initialized" }), env);
  assert.equal(r.status, 202);
});

test("preguntar_grok y preguntar_gemini", async () => {
  const g = await handleRpc(env, { jsonrpc: "2.0", id: 3, method: "tools/call", params: { name: "preguntar_grok", arguments: { pregunta: "hola" } } }, fakeFetch);
  assert.match(g.result.content[0].text, /respuesta grok: hola/);
  const m = await handleRpc(env, { jsonrpc: "2.0", id: 4, method: "tools/call", params: { name: "preguntar_gemini", arguments: { pregunta: "hola", contexto: "ctx" } } }, fakeFetch);
  assert.match(m.result.content[0].text, /respuesta gemini: hola/);
});

test("segunda_opinion junta ambas y tolera un error", async () => {
  const r = await handleRpc(env, { jsonrpc: "2.0", id: 5, method: "tools/call", params: { name: "segunda_opinion", arguments: { pregunta: "q" } } }, fakeFetch);
  assert.match(r.result.content[0].text, /## Grok[\s\S]*## Gemini/);
  const sinGrok = await handleRpc({ ...env, XAI_API_KEY: "" }, { jsonrpc: "2.0", id: 6, method: "tools/call", params: { name: "segunda_opinion", arguments: { pregunta: "q" } } }, fakeFetch);
  assert.match(sinGrok.result.content[0].text, /Falta configurar XAI_API_KEY[\s\S]*respuesta gemini/);
});

test("errores como isError", async () => {
  const r = await handleRpc(env, { jsonrpc: "2.0", id: 7, method: "tools/call", params: { name: "preguntar_grok", arguments: {} } }, fakeFetch);
  assert.equal(r.result.isError, true);
});

test("tope diario con KV", async () => {
  const store = new Map();
  const USO = { get: async (k) => store.get(k) ?? null, put: async (k, v) => store.set(k, v) };
  const e = { ...env, USO, MAX_LLAMADAS_DIA: "1" };
  const call = () => handleRpc(e, { jsonrpc: "2.0", id: 8, method: "tools/call", params: { name: "preguntar_grok", arguments: { pregunta: "q" } } }, fakeFetch);
  assert.ok(!(await call()).result.isError);
  const second = await call();
  assert.equal(second.result.isError, true);
  assert.match(second.result.content[0].text, /tope diario/);
});
