# Cómo escribir prompts

Un prompt efectivo es un **encargo bien hecho**: quién, qué, con qué, cómo entregarlo y para qué. Con el Proyecto configurado, en el día a día solo escribís la tarea, las herramientas, el formato y la meta.

## La fórmula de 6 partes

1. **Contexto**: "En vacamuertaen3d…" (lo cubre el Proyecto).
2. **Rol**: "Actuá como mi growth manager / ingeniero de producto / guionista".
3. **Tarea concreta**: qué querés, para qué producto o red, con cantidad.
4. **Herramientas**: qué skill y qué conector usar ("usá tiktok-script y vidIQ").
5. **Formato de entrega**: doc, planilla, guion, video, rama en GitHub, borrador en Gmail.
6. **Meta y límite**: número a mover y plazo ("para vender 20 pases en enero").

```prompt
Actuá como [rol] de vacamuertaen3d.
Tarea: [qué], para [producto/red], [cantidad].
Usá la skill [nombre] y [conector].
Entregámelo como [doc / planilla / guion / video / PR en GitHub].
Objetivo: [número] en [plazo]. Si te falta un dato, preguntame una sola vez y seguí.
```

> [!TIP]
> ¿No sabés qué rol o skill poner? Usá el [Armador de prompts](#/armador): elegís de listas y te arma el texto.

## Palabras que cambian el resultado

| Escribí | Para lograr |
| --- | --- |
| "Hacelo directamente" | Que ejecute en vez de explicarte cómo |
| "Usá agentes en paralelo" | Trabajos grandes divididos (5 competidores a la vez) |
| "Compará contra [cuenta o sitio]" | Forzar el benchmark |
| "Dame 3 opciones y recomendá una" | Decidir rápido cuando dudás |
| "Seguí la línea de [video/post anterior]" | Mantener tu estilo |
| "Mostrame un borrador antes de publicar" | Control antes de que algo salga al público |
| "Citá las fuentes" | Datos verificables |
| "Criticá esto como el mejor del nicho" | Feedback duro, sin halagos |
| "Respondé en 5 líneas" | Ahorrar uso y tiempo |
| "Pensalo paso a paso antes de responder" | Problemas complejos (precios, física del simulador) |

## Técnicas avanzadas

### Dar ejemplos (few-shot)

Pegale 2 o 3 ejemplos de lo que ya funcionó y pedile "en este estilo". Es la forma más rápida de que suene a vos.

```prompt
Estos son mis 3 reels con más vistas (guion y caption): [pegar]. Analizá qué tienen en común y escribí 5 guiones nuevos con ese mismo patrón sobre [tema].
```

### Separar las partes con etiquetas

Cuando pegás mucho material, separalo para que no se mezcle:

```prompt
<contexto>[datos de la semana]</contexto>
<material>[texto o transcripción]</material>
<tarea>Convertí el material en 3 guiones de 30 segundos y 1 carrusel.</tarea>
<formato>Tabla: hook | guion | CTA | plataforma</formato>
```

### Restricciones claras

Decí lo que **no** querés: "sin nombrar operadoras", "máximo 45 segundos", "sin jerga en inglés", "sin emojis", "presupuesto cero".

### Pedir autocrítica

```prompt
Revisá tu respuesta anterior como si fueras un competidor que quiere encontrarle fallas. Listá los 5 puntos más débiles y entregame la versión corregida.
```

### Iterar en vez de empezar de nuevo

"Mantené todo igual, pero cambiá solo el hook del video 3" ahorra uso y conserva lo bueno.

### Que Claude te entreviste

```prompt
Antes de armar [plan / curso / campaña], haceme las 5 preguntas que más cambien el resultado. Después hacelo con mis respuestas.
```

### Pedirle el prompt a Claude

```prompt
Quiero lograr [objetivo]. Escribime el mejor prompt posible para pedírtelo, usando mis skills y conectores. Después ejecutalo.
```

## Errores comunes

| Error | Mejor |
| --- | --- |
| "Haceme un video" | "Guion de 30 s de vista explosionada de un BOP, hook en 2 s, CTA a la Escuela" |
| Pedir 10 cosas distintas en un chat eterno | Un chat por tema dentro del Proyecto |
| Aceptar la primera respuesta | Pedir 3 opciones, autocrítica o comparación |
| No decir el formato | "Entregalo como planilla con columnas…" |
| No poner meta | "Para pasar de 10K a 15K en IG en 60 días" |
| Pegar el mismo contexto cada vez | Ponerlo en el Proyecto o en la memoria |

## Plantillas de respuesta útiles

- **Tabla:** "Entregalo en tabla con columnas X | Y | Z".
- **Plan:** "Semana por semana, con responsable y métrica".
- **Decisión:** "Opción recomendada, por qué, riesgos, plan B".
- **Ejecución:** "Al final listame qué quedó hecho, qué necesita mi OK y qué no se pudo".
