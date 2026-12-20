# Docs, planillas, slides y diseños

Claude no solo responde en el chat: entrega trabajo terminado en formatos que podés editar, compartir y descargar. Pedí siempre el formato correcto.

## Qué pedir para cada cosa

| Necesitás | Pedí | Se descarga como |
| --- | --- | --- |
| Plan, guía, propuesta, informe, curso | **Doc** | Word, PDF, Markdown |
| Control de ventas, calendario, prospectos, presupuesto | **Planilla** | Excel (.xlsx) |
| Presentación del plan Institucional, charla | **Slides** | PowerPoint, PDF |
| Landing, pantallas del simulador, flyer, post | **Diseño** | PDF, imagen |
| Colores, tipografías y estilo de la marca | **Design system** | Referencia para todo lo demás |
| Lluvia de ideas, flujo, mapa del embudo | **Pizarra (whiteboard)** | Compartible |
| Métricas, KPIs, tablero de datos | **Tablero de datos** | Página con gráficos |
| Animación corta (gráficos, textos, formas) | **Motion** (solo planes Team y Enterprise) o vidIQ | Video |
| Una página o herramienta web | **Página publicada** | Link para compartir |

> [!TIP]
> Si necesitás un archivo específico ("dame un PowerPoint", "un Excel"), decilo. Si no, Claude crea el formato editable de Claude, que igual se descarga en Word, Excel, PowerPoint o PDF.

> [!INFO]
> **Diseño ya está dentro de Claude.** El sitio aparte claude.ai/design cierra el 14 de diciembre de 2026: si tenías proyectos ahí, movelos o descargalos antes. Y los docs que compartís ahora los puede exportar quien los recibe (útil para mandar la propuesta del Institucional a un instituto).

> [!INFO]
> **Desde el 17 de diciembre de 2026 ya no son beta:** Claude Sheets (planillas editables: control de ventas, presupuestos, modelos con fórmulas), Claude Whiteboards (pizarra compartida para pensar con Claude) y Claude Motion (animaciones de gráficos y textos, solo en Team y Enterprise). Si tenés plan individual, para animar seguí usando vidIQ o Gemini.

## Prompts por formato

```prompt
Hacé un doc con el plan de estudios completo de la Escuela de vacamuertaen3d: niveles, lecciones, duración, qué es gratis y qué es pago, y el simulador que cierra cada lección.
```

```prompt
Armá una planilla de seguimiento de ventas: fecha, producto (PetroK4, OILK4, libro, Institucional), precio, canal de origen, país, y totales por mes con gráfico.
```

```prompt
Armá en Claude Sheets el modelo de ingresos de vacamuertaen3d para los próximos 12 meses. Una fila por producto (pase PetroK4, pase OILK4, MAQUIN4, libro, curso de la Escuela, plan Institucional, sponsors). Columnas con fórmulas: tráfico mensual, conversión, precio en USD, ventas, ingreso, costo (comisiones de cobro, créditos de IA, hosting) y margen. Tres escenarios (pesimista, base, optimista) que cambien con una celda de supuestos, más un gráfico de ingreso acumulado. Marcá en rojo el supuesto que más mueve el resultado y decime qué experimento de esta semana lo valida. Mis números actuales: [tráfico, conversión y ventas por producto].
```

```prompt
Hacé una presentación de 10 slides para vender el plan Institucional a institutos técnicos: problema, solución, demo de los simuladores, resultados, planes y precios, próximos pasos.
```

```prompt
Diseñá 3 opciones de landing para el pase de PetroK4, en mi estilo, pensadas para celular, con prueba social y un CTA único.
```

```prompt
Creá el design system de vacamuertaen3d (colores, tipografías, logo la vaca fósil, botones, tarjetas) para que todos los diseños salgan iguales.
```

```prompt
Armá una pizarra con el embudo completo de vacamuertaen3d: de cada red al imán gratis, al email y a cada producto, con los números actuales en cada paso.
```

```prompt
Hacé un tablero de datos con la producción de Vaca Muerta de los últimos 12 meses (fuentes oficiales citadas) para publicar en la sección datos de la web.
```

## Editar lo que ya existe

- "Cambiá solo la slide 4" o "agregá una columna de margen" edita sin rehacer todo.
- Podés editar a mano en el doc o la planilla y después pedir "seguí desde lo que cambié".
- Podés comentar sobre una parte y mandarle el comentario a Claude.
