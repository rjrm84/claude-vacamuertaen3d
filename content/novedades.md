# Novedades y revisiones

Registro de cambios de esta guía. Claude la revisa todos los domingos y anota acá qué cambió.

## Cómo se revisa

Cada domingo Claude:

1. Chequea que skills, conectores, modelos y funciones de Claude sigan vigentes y suma lo nuevo.
2. Revisa los resultados de la semana (métricas, lo que funcionó) y ajusta los prompts.
3. Incorpora ideas guardadas en `ideas.md`, si existe.
4. Corrige datos viejos de la marca (precios, productos, metas).
5. Publica los cambios y los anota acá.

```prompt
Revisá la guía claude-vacamuertaen3d como en la revisión de los domingos, pero ahora: [qué querés que cambie o sume].
```

## Historial

- **2/1/2027:** página nueva «Tablero de crecimiento» (seguidores, reels, ventas y metas).

### 31 de diciembre de 2026: papers 2027

- Página nueva [Papers 2027: uno por mes](#/papers): seis temas de enero a junio, tres de Argentina y tres de Venezuela, con la pregunta, los datos, los cuidados y cómo divulgar cada uno.

### 27 de diciembre de 2026: revisión de los domingos

**Vigencia (verificado en la documentación oficial de Anthropic):**
- **Modelos nuevos: Opus 5.6 y Sonnet 5.6** (21/12), en todos los planes pagos; en el gratis, solo Sonnet 5.6. Opus 5.6 trabaja horas casi sin supervisión y mejoró en gráficos, diagramas y diseños 3D; Sonnet 5.6 siempre piensa antes de responder. Cuestan lo mismo que los 5.5, que siguen disponibles. Opus 5.6 pasa a ser el recomendado. Actualizados el [Mapa de Claude](#/claude-mapa) y el [Glosario](#/glosario).
- **Claude 3D Builds (beta en Pro, Max y Ultra):** describís un objeto y Claude diseña un modelo 3D para imprimir, con exportación en STL, 3MF o STEP. Sumado a [Docs, planillas, slides y diseños](#/artefactos) con un prompt de merch para el Taller 3D.
- **Proyectos que se hablan (beta en Pro, Max y Ultra, 22/12):** un Proyecto le puede mandar mensajes a otro. Explicado en [El Proyecto](#/proyecto), con prompt Redes ↔ Ventas.
- **Claude Duet:** ahora elegís modelo y nivel de esfuerzo. Ver [Agentes](#/agentes).
- **Conectores:** mandar y guardar archivos en tus apps conectadas ya no es beta (18/12). Ver [Conectores](#/conectores).
- Memoria, skills y tareas programadas: sin cambios.
- No había `ideas.md` para incorporar.

**Prompts nuevos y mejorados:**
- [Monetización](#/monetizacion): balance 2026 y plan de ingresos 2027 por trimestre, calculado con código y triangulado con Gemini (creadores que ya monetizan) y Grok (temas que crecen en X).
- [Docs, planillas, slides y diseños](#/artefactos): maqueta imprimible de un aparato de bombeo genérico con la vaca fósil, con costo, precio y reel; y más exigentes el plan de la Escuela, la planilla de ventas (con alertas por canal), la presentación del Institucional (con piloto medible y revisión de Gemini) y las landings (una hipótesis por opción).
- [El Proyecto](#/proyecto): Proyecto de Redes que le consulta al de Ventas y arma los reels de la semana con CTA medibles.
- [Claude + Gemini + Grok](#/otras-ias): validar un producto físico antes de imprimirlo; análisis de video de Gemini y pulso de X de Grok ahora separan datos de rumores y llevan a un producto pago.

### 20 de diciembre de 2026: revisión de los domingos

**Vigencia (verificado en la documentación oficial de Anthropic):**
- Modelos sin cambios: Opus 5.5 (recomendado), Sonnet 5.5, Haiku 5.5 y Fable 5.2.
- **Claude Sheets, Claude Whiteboards y Claude Motion** salieron de la beta (17/12). Motion es solo para Team y Enterprise. Actualizados [Docs, planillas, slides y diseños](#/artefactos) y el [Mapa de Claude](#/claude-mapa).
- **Conectores:** Claude ya manda archivos a tus apps conectadas y los guarda desde ellas; se pueden conectar varias cuentas de Gmail, Calendar o Drive (beta); algunos plugins se inician con tu cuenta de Claude (beta). El navegador en la nube guarda inicios de sesión (beta) y pide PIN o claves en un formulario seguro. Ver [Conectores](#/conectores).
- **Skills:** las skills que trae un conector vienen activadas por defecto en Pro, Max y Ultra. Ver [Skills](#/skills).
- **Proyectos:** ahora podés mover un chat suelto a un Proyecto (beta en Pro, Max y Ultra). Ver [El Proyecto](#/proyecto).
- Dictado rápido en otras apps de la compu y traducción en voz alta entre dos personas (beta).
- Memoria y tareas programadas: sin cambios.

**Prompts nuevos y mejorados:**
- [Docs, planillas, slides y diseños](#/artefactos): modelo de ingresos a 12 meses en Claude Sheets, con escenarios y el supuesto que más pesa.
- [Conectores](#/conectores): kit de medios para sponsors de punta a punta (vidIQ → PDF → Drive → borradores en Gmail con adjunto); análisis de ventas de Drive calculado con código.
- [Monetización](#/monetizacion): precio ganador triangulado (Grok mide percepción en X, Gemini releva precios comparables, Claude diseña un test de 14 días); propuesta del Institucional más exigente, con piloto medible y retorno calculado.
- [Claude + Gemini + Grok](#/otras-ias): huecos de búsqueda en YouTube con Gemini y alerta de oportunidad semanal con Grok.

### 13 de diciembre de 2026: revisión de los domingos

**Vigencia (verificado en la documentación oficial de Anthropic):**
- Modelos sin cambios: Opus 5.5 (recomendado), Sonnet 5.5, Haiku 5.5 y Fable 5.2.
- Nuevo: **Claude Duet** salió de la vista previa (Pro, Max, Ultra y Team). Es una app aparte que te manda un brief a la mañana, mira tus apps conectadas y te avisa cuando algo necesita tu atención. Sumado al [Mapa de Claude](#/claude-mapa) y a [Agentes](#/agentes), con su prompt.
- **Diseño ya vive dentro de Claude**: el sitio aparte claude.ai/design cierra el 14 de diciembre. Los docs compartidos ahora los puede exportar quien los recibe. Ver [Docs, planillas, slides y diseños](#/artefactos).
- Modo voz también en **Apple Watch**.
- Claude Code suma `claude mcp add --web` para agregar un conector a tu cuenta de claude.ai desde la terminal. Aclarado en [Claude + Gemini + Grok](#/otras-ias) que para ia-puente conviene agregarlo desde la página de conectores, porque la URL lleva el token.
- Memoria, Proyectos, skills y tareas programadas: sin cambios desde la revisión anterior.

**Prompts nuevos y mejorados:**
- [Monetización](#/monetizacion): auditoría de la página de pago triangulada (Claude navega, Gemini mira las capturas, Grok busca quejas reales en X) y oferta de temporada de 21 días para enero y febrero, atacada por Grok y Gemini antes de salir.
- [Agentes](#/agentes): brief diario de ventas con Claude Duet.
- [Claude + Gemini + Grok](#/otras-ias): Gemini y Grok como compradores escépticos; benchmark rápido con números y sin cuentas inventadas.
- [Escuela](#/escuela): estrategia del libro con comparación de tiendas y bundle; Biblioteca priorizada por potencial de venta y lista para que la citen las IA.
- [Rutina semanal](#/rutina): el benchmark de los viernes ahora pide piezas que superaron 2 veces el promedio, con link, y conecta cada idea con un producto pago.

### 9 de diciembre de 2026: Gemini a fondo

- Nueva página [Gemini a fondo: prompts](#/gemini): voz en off con acento rioplatense en AI Studio, verificación de datos con el botón "G", imágenes con Nano Banana (personaje fijo y texto en la imagen), resumen de YouTube, quizzes, Deep Research e instrucciones para tres Gems (Verificador VM, Guionista de reels y Redactor de la Escuela).

### 7 de diciembre de 2026 (noche): agente de reels

- Nueva página [Agente de reels](#/agente-reels): arma reels con ganchos triangulados entre Grok, Gemini y Claude, render 3D de Gemini, marca de la vaca, voz en off, y los publica uno por día desde una cola aprobada.

### 7 de diciembre de 2026 (noche): regalo «Mapa de Vaca Muerta»

- Nuevo PDF para la comunidad: [Mapa de Vaca Muerta](descargas/mapa-vaca-muerta.pdf), con límites provinciales reales, 12 bloques con su operadora, plantas, refinerías, ductos y puertos, más el viaje de un barril del pozo al buque. Se entrega por mensaje a quien comente MILLÓN.

### 7 de diciembre de 2026 (tarde): auditoría de competencia y calendario corregido

- Página nueva [Auditoría de competencia y plan a 90 días](#/competencia): 11 cuentas del nicho verificadas abriendo cada perfil, triangulada con Grok y Gemini (de los 11 canales que propuso Gemini, 7 no existían y se descartaron), los 4 patrones que ganan, plan a 90 días puntuado, calendario de la primera quincena de enero y prompts generativos por serie.
- [Calendario sugerido](#/calendario) cruzado contra lo ya publicado en Instagram: se reemplazaron 4 temas repetidos (barco de GNL, Mendoza, árbol de Navidad y empleo de GNL) por antorcha, cementación y pesca con demanda probada; el árbol queda como repost. Ganchos sin preguntas, cierres que piden compartir o guardar y horario sugerido 19:00.
- Prueba real: Grok y Gemini generaron la escena del reel del 15/12 en 9:16 con audio.

### 7 de diciembre de 2026: MAQUIN4 y OILK4 listos para Play

- Mergeados los PR de las apps de Play: OILK4 (#113, con verificación de compras en el Worker) y MAQUIN4 (#111, modo tienda con créditos). La web no cambia; el modo tienda solo se activa dentro de la app.
- Arreglada la caché de MAQUIN4: ahora todos los módulos llevan versión (import map, `v=6`). Ver la nota en [MAQUIN4](#/maquin4).
- Cerrados los PR viejos #29, #33 y #34. No queda ningún PR abierto.

### 7 de diciembre de 2026: MAQUIN4 llega a 11 equipos

- PR #115 en producción: bomba triplex (BO-04), boca de pozo con bombeo mecánico (BP-03), separador trifásico (SE-02) y tanque API 650 (TQ-01).

### 7 de diciembre de 2026: calendario sugerido de publicaciones

- Página nueva [Calendario sugerido de publicaciones](#/calendario): 13 reels del 15 al 31 de diciembre, triangulados con Claude, Grok y Gemini y con cada link verificado. Cada reel trae descripción, vista explosionada, render, voz en off de Francisco, libreto con tiempos, fuente y prompt listo para crearlo uno por uno. Los prompts no dependen de vidIQ: sirven en Claude, Grok o Gemini y siempre piden la voz en off.

### 7 de diciembre de 2026: MAQUIN4 crece (en producción)

- PR #109 y #110: válvula esférica con trunnion (VA-02) y compresor reciprocante de gas (CO-01). MAQUIN4 tiene 7 equipos jugables, con la versión de app.js actualizada para que los navegadores los vean enseguida.

- Los tres PR se mergearon y se publicaron en vacamuertaen3d.com. El Worker del cobro también quedó desplegado y verificado.

- PR #104: datos técnicos corregidos (desbalance de corrientes, ISO 20816-3, orden de cierre de la bomba) y quiz sin pistas, con una prueba automática que lo controla.
- PR #106: cobro reforzado (prueba gratis al entrar, sin abrir candados si falla la API, contador por dispositivo en el servidor, licencia Pro en hasta 2 dispositivos, sin email en el token).
- PR #107: dos equipos nuevos, bomba de fractura (FR-01) y árbol de producción (BP-02): MAQUIN4 pasa a 5 equipos.

### 6 de diciembre de 2026 (noche): MAQUIN4 y conector propio

- Página nueva **MAQUIN4 a fondo**: tres datos técnicos para corregir, sesgo del quiz, cobro, PWA, rendimiento, accesibilidad y SEO, con sus prompts.
- **Grok y Gemini:** probado que Claude los usa con tus cuentas desde el navegador integrado.
- **Conector propio `ia-puente`:** servidor MCP para Cloudflare con `preguntar_grok`, `preguntar_gemini` y `segunda_opinion`, con 7 pruebas. Falta cargar las claves y publicarlo (ver su README).

### 6 de diciembre de 2026: revisión de los domingos

**Vigencia (verificado en la documentación oficial de Anthropic):**
- Modelos actualizados: Opus 5.5 (recomendado), Sonnet 5.5, Haiku 5.5 y Fable 5.2 (gama Mythos).
- Chat y Cowork ahora son una sola conversación: Claude elige la herramienta. `/deep-research` para investigación profunda.
- Skills, conectores y plugins se manejan desde la página **Plugins** (claude.ai/plugins).
- Memoria: se edita por temas en Configuración > Your Claude; memoria propia por Proyecto con opción de separarla de la cuenta; memoria apagable por chat; temas sensibles opcionales; importar y exportar.
- Tareas programadas: corren en la nube con la compu apagada, se manejan desde **Programadas** y tienen modo de aprobación.
- Instrucciones generales: ahora en Configuración > Your Claude. El chat incógnito no crea archivos ni corre código.

**Prompts nuevos y mejorados:**
- Monetización: escalera de valor, sprint de ingresos de 7 días, "por qué no me compran" y diagnóstico semanal del embudo con experimento.
- Benchmark: matriz para superar a la competencia y auditoría de visibilidad en IA (Claude + Gemini + Grok).
- Claude + Gemini + Grok: método de triangulación con formato de salida común y prompts nuevos para cada IA.
- Redes: plan semanal exigente con patrón de los mejores videos, hooks A/B y CTA rotado.
- Modo exigente: criterio de "terminado" con revisor. Escuela: validación de preventa antes de producir un curso.

### 6 de diciembre de 2026: guía ampliada

- Auditoría de todos los repos activos con las necesidades ordenadas por impacto y su prompt.
- Páginas nuevas: Auditoría y necesidades, Cosas nuevas que podés hacer, Tus plugins (ECC, claude-mem, GateGuard, Lyra, Grok Bot), Claude Code, Meta Business Suite e Instagram, Google Play Console.
- Claude + Gemini + Grok reescrita: tres formas reales de usarlos (puente manual, navegador integrado y conector propio MCP).
- Armador de prompts con nuevas áreas y conectores.

### 6 de diciembre de 2026: tercer simulador

- El tercer simulador se llama MAQUIN4: actualizado en instrucciones del Proyecto, contexto para otras IA, armador y prompts.

### 6 de diciembre de 2026: lanzamiento

- Primera versión de la guía publicada en GitHub Pages.
- 23 páginas: empezar, Claude a fondo, tu proyecto y referencia.
- Buscador (Ctrl K), temas, biblioteca de prompts, armador de prompts y banco de ideas y benchmark.
- Revisión automática programada para todos los domingos.
