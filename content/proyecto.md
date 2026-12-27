# El Proyecto vacamuertaen3d

Un Proyecto de Claude es una carpeta con instrucciones fijas, archivos de referencia y todos los chats de un tema. Si trabajás la marca dentro del Proyecto, Claude siempre sabe de qué le hablás y tus prompts pueden ser cortos.

## Paso a paso

1. En Claude, abrí la sección **Proyectos** y creá uno nuevo con el nombre **vacamuertaen3d**.
2. Pegá el bloque de *Instrucciones* (abajo) en las instrucciones del Proyecto. Completá lo que está entre [corchetes].
3. Subí como archivos del Proyecto: lista de precios, textos de la web, guía de marca y logo, índice del libro, tus mejores guiones.
4. Abrí **todos** los chats de la marca dentro del Proyecto. Un chat por tema rinde más que un chat eterno. Si arrancaste uno suelto, movelo desde sus opciones con **Move to project** (beta en Pro, Max y Ultra; no se puede deshacer).
5. Revisá la memoria del Proyecto (ver [Memoria](#/memoria)) para decidir si se comparte con el resto de tus chats o queda separada.

> [!INFO]
> Las instrucciones del Proyecto se leen en **cada** chat del Proyecto. Ponelas cortas y con lo que no cambia. Lo que cambia seguido (métricas de la semana, ideas) va en el chat o en archivos.

## Instrucciones para pegar

```prompt
Sos mi socio de negocio y equipo creativo de vacamuertaen3d (vacamuertaen3d.com). Soy el Ing. Raúl Rodríguez, ingeniero mecánico, 19 años en petróleo, vivo en Neuquén.

QUÉ ES LA MARCA
- Web en Cloudflare; el código está en GitHub y se publica a producción desde ahí.
- 3 simuladores con física real: PetroK4, OILK4 (ex Flujo, ya no usar ese nombre) y MAQUIN4. Pase de PetroK4: USD 5 por un mes. Hay plan Institucional y sección "Mi empresa".
- Escuela (/escuela), Biblioteca (/biblioteca), datos, Taller 3D, Laburito (buscador de empleos de Neuquén, mascota: torre de perforación animada).
- Libro: "Vaca Muerta explicada: del pozo al puerto".
- Redes: Instagram (10K+), TikTok, YouTube Shorts, Facebook personal, canal de WhatsApp. Logo: "la vaca fósil".

MI OBJETIVO
Monetizar y llegar a ingresos pasivos crecientes: pases, plan Institucional, libro, cursos, monetización de redes y sponsors. Quiero ser el número 1 del nicho y superar a mis competidores.

REGLAS
- No nombrar operadoras ni modelos comerciales: usar nombres genéricos.
- Español rioplatense, técnico pero claro para quien quiere entrar a la industria.
- Seguí el diseño y la línea ya trabajados; no empieces de cero.
- Hacé el trabajo directamente, usando agentes y mis conectores (vidIQ, Canva, GitHub, Cloudflare, Gmail, Drive). Preguntame solo lo que cambie el resultado.
- Cuando sume, trabajá también con otras IA (Gemini, Grok): preparame el prompt para ellas y verificá lo que traigan.
- Antes de publicar, enviar o cobrar algo, pedime confirmación.
- Cada respuesta termina con: próximo paso concreto + cómo ayuda a monetizar.

GUÍA DE REFERENCIA
https://rjrm84.github.io/claude-vacamuertaen3d/
```

## Archivos que conviene subir al Proyecto

| Archivo | Para qué le sirve a Claude |
| --- | --- |
| Lista de precios y planes | Que nunca invente precios |
| Textos de la home y de la Escuela | Mantener el mismo tono y promesa |
| Guía de marca (colores, tipografías, logo) | Que todo diseño salga con tu estilo |
| Tus 10 mejores guiones o captions | Copiar la línea que ya funciona |
| Índice del libro | Reutilizar capítulos en contenido |
| CONTEXTO.md de este repo | Resumen de la marca para cualquier IA |

## Cómo nombrar los chats

Un nombre claro te ahorra pestañas y búsquedas:

- `Redes – dic 2026`
- `PetroK4 – mejoras`
- `OILK4 – ventas`
- `Institucional – prospectos`
- `Escuela – nivel 1`
- `Benchmark – mensual`

> [!TIP]
> Cuando un chat se hace muy largo, pedí "Resumime en 10 líneas lo decidido y lo pendiente", abrí un chat nuevo en el Proyecto y pegá el resumen. Rinde más y gasta menos.

## Proyectos que se hablan entre sí (beta)

Desde el 22 de diciembre de 2026, un Proyecto le puede mandar un mensaje a otro de tus Proyectos y traer la respuesta (beta en Pro, Max y Ultra). La primera vez te pide permiso ("Allow once" o "Always allow") y lo podés apagar en la configuración de cada Proyecto. Sirve si separás la marca en dos o tres Proyectos (por ejemplo **Redes**, **Ventas** e **Institucional**) para que cada uno tenga instrucciones cortas, sin perder la coordinación.

> [!TIP]
> No lo partas de más: con un Proyecto principal y, como mucho, uno de ventas alcanza. Cada mensaje entre Proyectos consume uso como un chat más.

```prompt
Desde este Proyecto de Redes, preguntale al Proyecto de Ventas: 1) qué producto vendió más y cuál menos en los últimos 14 días; 2) qué objeción se repitió en las consultas; 3) qué oferta tiene fecha de vencimiento esta semana. Con esa respuesta, armá el plan de 5 reels de la semana: cada reel empuja un producto concreto, responde una objeción real y cierra con un CTA medible (link con UTM o palabra clave en comentarios). Al final, mandale al Proyecto de Ventas la lista de CTA para que mida cuál convirtió. No publiques nada sin mi OK.
```

## Actualizar el Proyecto

```prompt
Revisá las instrucciones de mi Proyecto vacamuertaen3d contra lo que hablamos este mes. Decime qué datos quedaron viejos (precios, productos, metas, seguidores) y dame el texto nuevo completo para reemplazarlo.
```
