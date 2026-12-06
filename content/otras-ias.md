# Claude + Gemini + Grok

Sí se puede trabajar con varias IA, y conviene: cada una tiene fortalezas. Claude no las maneja directamente, así que vos sos el puente (copiar y pegar), o este repo hace de memoria compartida con el archivo `CONTEXTO.md`. Claude queda como el que decide, verifica y ejecuta.

## Quién hace qué

| IA | Úsala para |
| --- | --- |
| **Claude** | Estrategia, código de la web y simuladores, guiones, documentos, ejecutar con tus conectores, verificar lo que traen las otras |
| **Gemini** | Ecosistema Google y YouTube, análisis de videos largos, imágenes y video con los modelos de Google |
| **Grok** | Lo que se habla ahora en X: tendencias, noticias del petróleo y reacciones en tiempo real |
| **Otras** (ChatGPT, Perplexity) | Segunda o tercera opinión, búsquedas rápidas con fuentes |

## El método puente

1. Pedile a Claude el prompt para la otra IA.
2. Pegalo en la otra IA junto con `CONTEXTO.md`.
3. Copiá la respuesta y volvé a Claude.
4. Claude verifica, filtra y lo convierte en trabajo terminado.

```prompt
Escribime el prompt ideal para que Grok me traiga las tendencias y noticias de esta semana sobre Vaca Muerta, petróleo en Argentina y RIGI, con links. Decime qué tengo que traerte de vuelta.
```

```prompt
Esto dijo [Gemini/Grok]: [pegar]. Verificá los datos con fuentes actuales, quedate con lo útil y convertilo en 5 guiones para mis redes.
```

```prompt
Segunda opinión: te pego lo que propuso [Gemini/Grok] para [tema]. Compará con lo que propusiste vos, decime en qué tiene razón, en qué se equivoca y armá la versión final mejor que las dos.
```

## Prompts para usar en las otras IA

### Para Gemini (YouTube y video)

```prompt
[Pegar CONTEXTO.md]. Analizá este video de YouTube: [link]. Dame la estructura segundo a segundo, el hook, los momentos de mayor retención probable y 5 ideas para un video mejor para mi canal. Respondé en una tabla.
```

### Para Grok (tiempo real en X)

```prompt
[Pegar CONTEXTO.md]. ¿Qué se está diciendo hoy en X sobre Vaca Muerta, fractura, RIGI e inversiones petroleras en Argentina? Dame las 10 conversaciones más activas con links, el tono y 3 ángulos de video que nadie está cubriendo.
```

### Para cualquier IA (benchmark rápido)

```prompt
[Pegar CONTEXTO.md]. Estas son cuentas que compiten conmigo: [links]. ¿Qué hacen mejor que yo? Dame 5 ideas concretas para superarlas en 30 días.
```

## La memoria compartida

El archivo [`CONTEXTO.md`](https://github.com/rjrm84/claude-vacamuertaen3d/blob/main/CONTEXTO.md) de este repo resume la marca, los productos, las reglas y el objetivo. Pegalo al empezar cualquier charla con otra IA para que arranque sabiendo lo mismo que Claude.

> [!TIP]
> Lo que decidas con otra IA, traelo a Claude y pedile "guardá esta decisión": así queda en la memoria y en el Proyecto, que es tu fuente única de verdad.
