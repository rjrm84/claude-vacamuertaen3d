# ia-puente: Grok y Gemini dentro de Claude

Servidor MCP chiquito que corre en tu Cloudflare y le da a Claude tres herramientas:

| Herramienta | Qué hace |
| --- | --- |
| `preguntar_grok` | Consulta a Grok (xAI): lo que se habla en X, tendencias, tiempo real |
| `preguntar_gemini` | Consulta a Gemini (Google): segunda opinión, YouTube, textos largos |
| `segunda_opinion` | Manda la misma pregunta a los dos en paralelo y devuelve ambas respuestas |

Las claves de API quedan guardadas como secretos en Cloudflare, nunca en el código. El acceso se protege con un token tuyo en la URL.

## Por qué hacen falta claves de API

Tu suscripción de Gemini Pro y tu cuenta de Grok sirven para usarlos en el navegador, pero no dan acceso por API. Para que Claude los llame solo hace falta:

- **Gemini:** una clave gratis de Google AI Studio (aistudio.google.com → Get API key), con tu cuenta de Google. Tiene un nivel gratuito con límites.
- **Grok:** una clave de console.x.ai (entrás con tu cuenta de X). Se paga por uso; cargá poco crédito y poné un límite de gasto.

Mientras tanto, Claude ya puede usar Grok y Gemini con tus cuentas desde el **navegador integrado** de la app de escritorio.

## Instalación (10 minutos)

Desde la Terminal de tu Mac:

```bash
cd ruta/a/claude-vacamuertaen3d/ia-puente
npx wrangler login                       # abre el navegador para autorizar Cloudflare
npx wrangler secret put XAI_API_KEY      # pegá la clave de xAI
npx wrangler secret put GEMINI_API_KEY   # pegá la clave de Google AI Studio
npx wrangler secret put ACCESS_TOKEN     # inventá un token largo, por ejemplo 40 letras y números al azar
npx wrangler deploy
```

`deploy` imprime la URL, por ejemplo `https://ia-puente.TU-CUENTA.workers.dev`. Tu conector es:

```text
https://ia-puente.TU-CUENTA.workers.dev/mcp/TU_ACCESS_TOKEN
```

Tratá esa URL como una contraseña: quien la tenga puede gastar tus créditos.

## Agregarlo a Claude

- **claude.ai (web, escritorio y celular):** configuración de conectores → agregar conector personalizado → pegá la URL. Después activalo en el chat.
- **Claude Code (terminal):**

```bash
claude mcp add --transport http ia-puente https://ia-puente.TU-CUENTA.workers.dev/mcp/TU_ACCESS_TOKEN
claude mcp list
```

- **Grok** también acepta conectores MCP propios (grok.com/connectors), pero no tiene sentido que Grok se pregunte a sí mismo.

## Probar

En Claude:

> Usá segunda_opinion para preguntarles a Grok y Gemini qué se está hablando esta semana de Vaca Muerta, y compará con tu propia búsqueda.

## Pruebas automáticas

```bash
npm test
```

## Costos y límites

- `MAX_LLAMADAS_DIA` (en `wrangler.toml`) pone un tope diario si creás el KV `USO`.
- Poné también un límite de gasto en console.x.ai y en Google AI Studio.
- Los modelos se cambian en `wrangler.toml` (`XAI_MODEL`, `GEMINI_MODEL`) sin tocar el código.
