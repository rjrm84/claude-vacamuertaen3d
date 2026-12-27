# Claude + Gemini + Grok

**Respuesta corta:** no hay un conector oficial de Claude para Grok ni para Gemini, pero ya funciona de dos formas y la tercera está construida, lista para instalar.

| Forma | Estado (6 de diciembre de 2026) |
| --- | --- |
| Navegador integrado con tus cuentas | **Probado y funcionando:** Claude abrió grok.com (cuenta Tigbuh) y gemini.google.com (Gemini Pro), les preguntó por Vaca Muerta y leyó las respuestas |
| Conector propio `ia-puente` | **Código listo y probado** en la carpeta [`ia-puente`](https://github.com/rjrm84/claude-vacamuertaen3d/tree/main/ia-puente) de este repo. Falta cargar tus claves de API y publicarlo (10 minutos) |

| Forma | Cómo funciona | Esfuerzo | Calidad |
| --- | --- | --- | --- |
| **1. Puente manual** | Claude te escribe el prompt, vos lo pegás en Gemini o Grok y traés la respuesta | Nada que instalar | Buena, pero copiás y pegás |
| **2. Navegador integrado** | Claude abre grok.com o gemini.google.com en el navegador de la app (donde ya tenés sesión), escribe la pregunta y lee la respuesta | Nada que instalar; pide permiso por sitio | Muy buena para consultas puntuales |
| **3. Conector propio (MCP)** | Un pequeño servidor con tus claves de API de xAI y Google expone herramientas `preguntar_grok`, `preguntar_gemini` y `segunda_opinion`. Lo agregás como conector personalizado en claude.ai o en Claude Code | Una vez: claves de API + publicar el servidor (Cloudflare, que ya usás) | La mejor: Claude las consulta solo, en paralelo |

> [!TIP]
> Recomendación: empezá ya con la forma 2 y pedile a Claude que te construya la forma 3 en tu Cloudflare. Ya tenés en el repo de sinestesia un Worker que guarda una clave de IA en el servidor: es la misma idea.

> [!TIP]
> Los prompts para usar Gemini directamente (voz rioplatense, Nano Banana, Gems y más) están en [Gemini a fondo](#/gemini).

## Quién hace qué

| IA | Úsala para |
| --- | --- |
| **Claude** | Estrategia, código de la web y simuladores, guiones, documentos, ejecutar con tus conectores, verificar y decidir |
| **Gemini** | Ecosistema Google y YouTube, análisis de videos largos, imágenes y video con modelos de Google |
| **Grok** | Lo que se habla ahora en X: tendencias, noticias del petróleo, reacciones en tiempo real; también Grok Imagine para imágenes |
| **Grok Bot** (app que tenés en la Mac) | Tareas en tu computadora con Grok, en paralelo a Claude, en otra carpeta |

## Forma 1: puente manual

```prompt
Escribime el prompt ideal para que Grok me traiga las tendencias y noticias de esta semana sobre Vaca Muerta, petróleo en Argentina y RIGI, con links. Decime qué tengo que traerte de vuelta.
```

```prompt
Esto dijo [Gemini/Grok]: [pegar]. Verificá los datos con fuentes actuales, quedate con lo útil y convertilo en 5 guiones para mis redes.
```

## Forma 2: Claude usa Grok y Gemini en el navegador

Claude abre la web de la otra IA en el navegador integrado de la app de escritorio, con tu sesión iniciada, escribe el pedido y lee la respuesta.

```prompt
Abrí grok.com en el navegador integrado y preguntale: "[pregunta]". Leé la respuesta completa, verificá los datos clave con búsqueda web y traeme un resumen con lo que coincide, lo que no y tu conclusión.
```

```prompt
Segunda opinión triple sobre [tema]: armá tu propuesta, después abrí gemini.google.com y grok.com en el navegador integrado, haceles la misma pregunta a cada uno y compará las tres respuestas en una tabla. Quedate con lo mejor y armá la versión final.
```

```prompt
Abrí gemini.google.com y pedile que analice este video de YouTube: [link]. Traeme la estructura segundo a segundo, el hook y 5 ideas para un video mejor para mi canal.
```

> [!INFO]
> La primera vez el navegador te pide aprobar cada sitio. No uses la cuenta de otra persona, y no le pidas a Claude que acepte términos nuevos de esos servicios: eso lo hacés vos.

## Forma 3: tu propio conector de IA (MCP)

Un servidor MCP es un "enchufe" que le da a Claude herramientas nuevas. Con tus claves de API (xAI para Grok y Google AI Studio para Gemini) se arma uno chico en Cloudflare Workers. Después lo agregás en claude.ai como **conector personalizado** y aparece como cualquier otro conector. También sirve en Claude Code (`claude mcp add`) y en Grok, que acepta conectores MCP propios.

> [!INFO]
> Tu suscripción de Gemini Pro y tu cuenta de Grok sirven en el navegador, pero no incluyen acceso por API. Para el conector hacen falta claves: la de Gemini es gratis en Google AI Studio (con tus límites) y la de Grok se paga por uso en console.x.ai.

Ya está construido en la carpeta `ia-puente` de este repo (instrucciones completas en su README). Lo que te falta:

- [ ] Clave gratis de Gemini en aistudio.google.com (Get API key)
- [ ] Clave de Grok en console.x.ai, con un límite de gasto
- [ ] En la Terminal: `cd ia-puente`, `npx wrangler login` y cargar los tres secretos (`XAI_API_KEY`, `GEMINI_API_KEY`, `ACCESS_TOKEN`)
- [ ] `npx wrangler deploy` y copiar la URL `https://ia-puente.TU-CUENTA.workers.dev/mcp/TU_TOKEN`
- [ ] En claude.ai: configuración de conectores (claude.ai/customize/connectors) → agregar conector personalizado → pegar la URL
- [ ] En Claude Code: `claude mcp add --transport http ia-puente URL`

Si preferís que lo haga Claude:

```prompt
(Ya está hecho; este prompt sirve para rehacerlo o mejorarlo.) Creá en un repo nuevo [ia-puente] un servidor MCP remoto en Cloudflare Workers (TypeScript) con tres herramientas: preguntar_grok, preguntar_gemini y segunda_opinion (manda el mismo prompt a ambos en paralelo y devuelve las respuestas lado a lado). Las claves XAI_API_KEY y GEMINI_API_KEY van como secretos de wrangler, nunca en el código. Protegelo con un token propio, poné límite diario de uso, pruebas, README en español y los pasos para agregarlo como conector personalizado en claude.ai y en Claude Code. Abrí PR, no publiques sin mi OK.
```

Después, con el conector andando:

```prompt
Usá segunda_opinion para preguntarles a Grok y Gemini [pregunta]. Compará con tu propia respuesta, marcá en qué discrepan y verificá con búsqueda web lo que no coincida.
```

> [!INFO]
> Desde diciembre de 2026, Claude Code puede sumar un conector a tu cuenta de claude.ai con `claude mcp add --web`. **Para ia-puente no sirve tal cual:** tu URL lleva el token adentro y el comando rechaza direcciones que parecen tener un secreto. Agregalo desde claude.ai/customize/connectors (y en Claude Code con `--transport http`, como arriba).

> [!WARN]
> Las APIs de xAI y Google cobran por uso. Poné un límite de gasto en cada consola y un tope diario en el servidor.

## Triangulación: las tres IA, un solo resultado

Cuando una decisión vale plata (precio, lanzamiento, tema de la serie del mes), hacé que las tres IA trabajen el mismo pedido con el **mismo formato de salida**, así Claude las compara sin perder tiempo.

```prompt
Vamos a triangular [decisión, por ejemplo: los 10 temas de video de enero]. 1) Hacé tu propuesta con búsqueda web y fuentes. 2) Consultá a Gemini y a Grok con la forma que tengamos disponible (conector propio, navegador integrado o, si no, escribime los prompts para pegar): Gemini (foco: búsquedas y videos que crecen en YouTube en español) y Grok (foco: lo que se discute hoy en X sobre Vaca Muerta y empleo petrolero), los dos con CONTEXTO.md, pidiendo la respuesta en esta tabla: idea | evidencia con link | potencial 1-10 | por qué ahora. 3) Con las respuestas, verificá cada link, descartá lo que no tenga evidencia, puntuá todo con el mismo criterio y entregame la lista final con la fuente de cada idea.
```

### Para Gemini (búsquedas y YouTube)

```prompt
[Pegar CONTEXTO.md]. Buscá en YouTube y Google Trends en español los temas sobre Vaca Muerta, petróleo y empleo técnico que crecieron en los últimos 30 días. Dame 10 en esta tabla: tema | 3 videos de referencia con link y vistas | por qué crece | ángulo que nadie cubre para un ingeniero con simuladores. No inventes cifras: si no tenés el dato, poné "sin dato".
```

### Para Grok (pulso de X)

```prompt
[Pegar CONTEXTO.md]. Revisá los posts de X de los últimos 7 días sobre Vaca Muerta, fractura, RIGI y búsquedas laborales en Neuquén. Dame las 10 discusiones con más interacción en esta tabla: tema | post de referencia con link | sentimiento | pregunta que la gente se hace | video de 30 segundos que la responde. Separá hechos de rumores.
```

## La memoria compartida

El archivo [`CONTEXTO.md`](https://github.com/rjrm84/claude-vacamuertaen3d/blob/main/CONTEXTO.md) de este repo resume la marca, los productos, las reglas y el objetivo. Pegalo al empezar con otra IA (formas 1 y 2) o hacé que el conector lo mande como contexto (forma 3).

## Prompts para usar en las otras IA

### Gemini (YouTube y video)
```prompt
[Pegar CONTEXTO.md]. Analizá este video de YouTube: [link]. Dame en una tabla la estructura segundo a segundo (qué se ve, qué se dice, qué recurso visual usa), el gancho de los primeros 3 segundos y por qué funciona, los 3 momentos donde probablemente se va la gente y por qué, y cómo vende o lleva a un producto (si lo hace). Después dame 5 ideas para hacer un video mejor en mi canal: título, gancho, el dato técnico que yo puedo mostrar en 3D y ellos no, y el producto pago al que lleva. Si no podés ver el video completo, decilo.
```

### Grok (tiempo real en X)
```prompt
[Pegar CONTEXTO.md]. ¿Qué se está diciendo hoy en X sobre Vaca Muerta, fractura, RIGI, empleo e inversiones petroleras en Argentina? Dame las 10 conversaciones más activas con link, cantidad de interacciones y tono, y separá lo que es dato verificable de lo que es opinión o rumor. Después dame 3 ángulos de video que nadie está cubriendo: gancho de 3 segundos, el dato con su fuente y el producto pago (simulador, libro o curso) al que lleva. No nombres operadoras y no inventes posts.
```

### Cualquier IA (benchmark rápido)
```prompt
[Pegar CONTEXTO.md]. Estas son cuentas que compiten conmigo: [links]. Para cada una abrí sus últimas 15 publicaciones y decime: las 3 con más rendimiento (link y número), qué hacen mejor que yo, qué venden y cómo lo venden. Después dame 5 acciones para superarlas en 30 días, cada una con: qué publico, qué producto pago empuja y qué número tiene que moverse. Si no podés abrir un perfil, decilo; no inventes cuentas ni cifras.
```

### Gemini y Grok como compradores escépticos
```prompt
[Pegar CONTEXTO.md]. Sos [un técnico de 28 años que quiere entrar a Vaca Muerta / el director de un instituto técnico de Neuquén] y nunca me compraste nada. Leé esta oferta: [texto o link]. Decime con honestidad brutal: 1) en qué segundo dejarías de leer y por qué; 2) las 3 objeciones que te frenan para pagar; 3) qué tendría que ver o leer para comprar hoy; 4) cuánto pagarías de verdad. Nada de elogios.
```

### Gemini (YouTube): huecos de búsqueda que nadie llena
```prompt
[Pegar CONTEXTO.md]. Buscá en YouTube en español los 20 videos con más vistas de los últimos 12 meses sobre [tema: fractura / perforación / cómo entrar a trabajar en Vaca Muerta]. Para cada uno: link, vistas, duración, fecha y la pregunta que responde. Después leé los comentarios de los 5 más vistos y listá las preguntas que la gente repite y que el video NO contesta. Esos son mis huecos: para cada uno proponé un título, un gancho de 3 segundos y el producto pago al que lleva (simulador, libro o curso). Solo datos con link; si no podés abrir algo, decilo.
```

### Grok (X): alerta de oportunidad de la semana
```prompt
[Pegar CONTEXTO.md]. Revisá X de los últimos 7 días en español: noticias, anuncios de inversión, búsquedas laborales y quejas sobre capacitación en Vaca Muerta. Dame las 5 conversaciones con más interacción (link, número de interacciones, tono). Para cada una: un reel que se pueda publicar en 48 horas (gancho, dato verificable con fuente y cierre que pida guardar o compartir) y una oferta concreta que se pueda colgar de esa conversación. Marcá cuál vence primero. No nombres operadoras.
```

### Gemini + Grok: validar un producto físico antes de imprimirlo
```prompt
[Pegar CONTEXTO.md]. Estoy por vender como merch una maqueta imprimible de [equipo genérico: aparato de bombeo / equipo de perforación / árbol de Navidad de pozo] con mi logo. Gemini: buscá en la web y en tiendas en español 10 productos parecidos (maquetas, réplicas, llaveros de la industria petrolera), con link, precio y reseñas, y decime qué se queja la gente. Grok: buscá en X de los últimos 90 días quién muestra o pide este tipo de objetos (regalos de fin de obra, escritorio, egresados), con link. Con eso, decime si lo vendo, a qué precio y en qué formato (unidad, kit para egresados, regalo corporativo). Solo datos con link.
```

## Para que no se pisen

- **Un agente por carpeta:** si Grok Bot está trabajando en una carpeta, no abras Claude Code en la misma a la vez.
- **Claude decide:** lo que digan Gemini o Grok se verifica antes de publicar.
- **Lo decidido se guarda en Claude:** "guardá esta decisión" para que quede en la memoria y en el Proyecto.
