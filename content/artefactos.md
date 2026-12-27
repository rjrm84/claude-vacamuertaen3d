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
| Objeto para imprimir en 3D (merch, maqueta, soporte) | **Claude 3D Builds** (beta en Pro, Max y Ultra) | STL, 3MF o STEP |
| Una página o herramienta web | **Página publicada** | Link para compartir |

> [!TIP]
> Si necesitás un archivo específico ("dame un PowerPoint", "un Excel"), decilo. Si no, Claude crea el formato editable de Claude, que igual se descarga en Word, Excel, PowerPoint o PDF.

> [!INFO]
> **Diseño ya está dentro de Claude.** El sitio aparte claude.ai/design cierra el 14 de diciembre de 2026: si tenías proyectos ahí, movelos o descargalos antes. Y los docs que compartís ahora los puede exportar quien los recibe (útil para mandar la propuesta del Institucional a un instituto).

> [!INFO]
> **Desde el 17 de diciembre de 2026 ya no son beta:** Claude Sheets (planillas editables: control de ventas, presupuestos, modelos con fórmulas), Claude Whiteboards (pizarra compartida para pensar con Claude) y Claude Motion (animaciones de gráficos y textos, solo en Team y Enterprise). Si tenés plan individual, para animar seguí usando vidIQ o Gemini.

> [!INFO]
> **Nuevo (21/12/2026): Claude 3D Builds, en beta.** Describís un objeto (podés sumar foto o boceto y medidas) y Claude diseña un modelo 3D que podés ajustar, probar y exportar: **STL** (solo forma), **3MF** (con colores y ajustes de impresión) o **STEP** (para otros programas de CAD). Necesita activada la opción de crear y editar archivos en Configuración > Capacidades. Un diseño tarda varios minutos y gasta más uso que un chat. Las simulaciones de resistencia son estimaciones: nada que pueda lastimar a alguien si se rompe sin revisión de un profesional.

## Prompts por formato

```prompt
Hacé un doc con el plan de estudios completo de la Escuela de vacamuertaen3d: niveles, lecciones, duración, qué es gratis y qué es pago, y el simulador que cierra cada lección. Para cada nivel: el resultado concreto que logra el alumno (qué sabe hacer al terminar), la lección gratis que funciona de anzuelo, el punto exacto donde aparece la oferta paga y el certificado o prueba que justifica pagar. Compará con los 3 cursos en español del nicho que más se venden (con link) y marcá qué tengo que ellos no tienen. Cerrá con la lección que conviene grabar primero por potencial de venta.
```

```prompt
Armá en Claude Sheets una planilla de seguimiento de ventas: fecha, producto (PetroK4, OILK4, MAQUIN4, libro, Institucional), precio en USD, medio de pago, canal de origen (reel, WhatsApp, correo, búsqueda), pieza de contenido que la trajo y país. Con fórmulas: totales por mes y por canal, ticket promedio, producto estrella del mes y una alerta en rojo si un canal cae más de 30 % contra el mes anterior. Sumá un gráfico de ingreso por canal. Dejala lista para que la tarea de los lunes la lea.
```

```prompt
Armá en Claude Sheets el modelo de ingresos de vacamuertaen3d para los próximos 12 meses. Una fila por producto (pase PetroK4, pase OILK4, MAQUIN4, libro, curso de la Escuela, plan Institucional, sponsors). Columnas con fórmulas: tráfico mensual, conversión, precio en USD, ventas, ingreso, costo (comisiones de cobro, créditos de IA, hosting) y margen. Tres escenarios (pesimista, base, optimista) que cambien con una celda de supuestos, más un gráfico de ingreso acumulado. Marcá en rojo el supuesto que más mueve el resultado y decime qué experimento de esta semana lo valida. Mis números actuales: [tráfico, conversión y ventas por producto].
```

```prompt
Hacé una presentación de 10 slides para vender el plan Institucional al director de un instituto técnico: el problema en sus palabras (alumnos que egresan sin haber visto un equipo), la solución, demo de los simuladores con capturas, un piloto de 30 días con resultado medible, comparación de costo contra una práctica presencial, planes y precios, objeciones frecuentes con su respuesta y un único próximo paso con fecha. Antes de cerrarla, pedile a Gemini que la lea como director escéptico y corregí lo que marque.
```

```prompt
Diseñá 3 opciones de landing para el pase de PetroK4, en mi estilo, pensadas para celular, con prueba social real (sin testimonios inventados) y un CTA único. Cada opción prueba una promesa distinta (entrar a la industria / practicar sin riesgo / prepararte para la entrevista). Para cada una decime qué hipótesis prueba y qué métrica la define, y cuál publicarías primero.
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

```prompt
Usá Claude 3D Builds para diseñar un modelo de escritorio imprimible de un aparato de bombeo genérico (sin marcas ni modelos comerciales) con la vaca fósil en relieve en la base: [altura en cm], que se imprima sin soportes en una impresora FDM común y con el balancín que se mueva a mano. Exportalo en 3MF con colores. Después armame: costo estimado de impresión por unidad, precio de venta sugerido como merch del Taller 3D o regalo a sponsors, 3 fotos de producto que tengo que sacar y el guion de un reel de 20 segundos mostrando cómo se imprime. Marcá cualquier parte frágil.
```

## Editar lo que ya existe

- "Cambiá solo la slide 4" o "agregá una columna de margen" edita sin rehacer todo.
- Podés editar a mano en el doc o la planilla y después pedir "seguí desde lo que cambié".
- Podés comentar sobre una parte y mandarle el comentario a Claude.
