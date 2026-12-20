# Mapa de Claude

Todo lo que Claude puede hacer, ordenado por dónde lo usás y para qué te sirve en vacamuertaen3d. Los nombres y planes cambian: si algo no aparece en tu cuenta, preguntale a Claude "¿esto está disponible en mi plan?".

## Dónde está Claude

| Lugar | Qué es | Uso en tu proyecto |
| --- | --- | --- |
| **App de Claude** (web, escritorio y celular) | El chat principal, con Proyectos, archivos, búsqueda web, memoria y entregables | Todo el trabajo diario |
| **App de escritorio** | Además: navegador integrado, acceso a carpetas de tu compu y uso de la computadora (necesitan la app abierta) | Que Claude opere Meta Business Suite, tu web o apps del escritorio |
| **App del celular** | Chat, voz y fotos | Grabar ideas por voz en el yacimiento, sacar foto a un equipo y pedir guion |
| **Modo voz** | Hablar con Claude (también en CarPlay y en Apple Watch) | Pensar ideas manejando a la locación |
| **Claude Duet** | App aparte (iOS, Android y claude.ai) donde Claude trabaja de forma proactiva: te manda un brief a la mañana, mira tus apps conectadas, te avisa cuando algo necesita tu atención y hace tareas en segundo plano. Usa tu memoria, skills y conectores. Planes Pro, Max, Ultra y Team | Brief diario de ventas, consultas del Institucional y comentarios que piden respuesta (ver [Agentes](#/agentes)) |
| **Claude Code** | Agente de programación (terminal, web, escritorio) | Programar los simuladores y la web en el repo |
| **Claude en Chrome** | Extensión que actúa en tu Chrome | Tareas en sitios donde ya tenés sesión iniciada |
| **Claude para Google Workspace / M365** | Claude dentro de Docs, Sheets, Gmail, Excel, Word | Si trabajás planillas o documentos ahí |
| **API y Console** | Para integrar Claude en tus productos | Un asistente dentro de PetroK4 o de la Escuela (avanzado) |

## Los modelos: cuál elegir

Modelos vigentes (diciembre 2026, según la documentación oficial de Anthropic): **Opus 5.5**, **Sonnet 5.5**, **Haiku 5.5** y **Fable 5.2**.

| Modelo | Cuándo usarlo |
| --- | --- |
| **Opus 5.5** (el recomendado para casi todo) | Estrategia, código difícil, física del simulador, modo exigente, trabajos largos con agentes |
| **Sonnet 5.5** | El mejor equilibrio velocidad/calidad: guiones, planes, producción en serie |
| **Haiku 5.5** | El más rápido: captions, correcciones, traducciones, resúmenes, clasificar comentarios |
| **Fable 5.2** (gama Mythos) | Razonamiento muy exigente y tareas largas de varios pasos, si tu plan lo incluye |

> [!TIP]
> Podés cambiar de modelo en medio de un chat. Estrategia con Opus o Fable y producción en serie con Sonnet o Haiku: rinde más y gasta menos.

> [!INFO]
> Chat y Cowork ahora son **una sola conversación**: no elegís modo. Claude decide si responde, busca, corre código o entrega un archivo terminado. Todo queda en una sola lista de Recientes (web, escritorio y celular).

## Funciones dentro de la app

| Función | Qué hace | Ejemplo para vacamuertaen3d |
| --- | --- | --- |
| **Proyectos** | Carpeta con instrucciones, archivos, chats y memoria propia | Todo lo de la marca en un lugar |
| **Instrucciones generales** | Reglas que valen para todas tus charlas (Configuración > Your Claude) | "Respondé en rioplatense y cerrá con el próximo paso" |
| **Memoria** | Recuerda datos entre chats | Precios, nombres de productos, decisiones |
| **Búsqueda web** | Busca información actual con fuentes | Noticias de Vaca Muerta, RIGI, precios de competidores |
| **Investigación profunda** | Investiga muchas fuentes y arma un informe (escribí `/deep-research` o usá el botón +) | Mercado de capacitación petrolera en Argentina |
| **Archivos** | Lee PDF, Excel, Word, imágenes, audio y video | Analizar tus métricas exportadas o un manual de equipo |
| **Entregables** | Docs, planillas (Claude Sheets), presentaciones, diseños (Claude Design ahora vive dentro de Claude), tableros, pizarras (Claude Whiteboards) y animaciones (Claude Motion, solo Team y Enterprise) | Ver [Docs, planillas, slides y diseños](#/artefactos) |
| **Mover chats a un Proyecto** | Desde el menú de opciones de un chat: **Move to project** (beta en Pro, Max y Ultra; no se puede deshacer) | Ordenar en el Proyecto vacamuertaen3d los chats que empezaste sueltos |
| **Dictado y traducción** | Dictado rápido en otras apps de la compu (beta) y traducción en voz alta entre dos personas con un solo celular (beta) | Dictar guiones mientras editás; atender a un visitante extranjero en un congreso |
| **Skills** | Recetas expertas | Ver [Skills](#/skills) |
| **Conectores** | Acceso a tus apps; ahora Claude también manda archivos a tus apps conectadas y los trae de ahí | Ver [Conectores](#/conectores) |
| **Agentes** | Varios Claude trabajando en paralelo | Benchmark de 10 cuentas a la vez |
| **Tareas programadas** | Trabajo que corre solo en la nube, aunque tu compu esté apagada (menú **Programadas**) | Reporte de los lunes, revisión de los domingos |
| **Navegador integrado** | Claude navega y hace clics por vos | Configurar algo en tu web o en una red |
| **Uso de la computadora** | Claude ve tu pantalla y usa apps | Exportar algo de un programa sin conector |
| **Plugins** | Paquetes de skills, comandos y conectores; se manejan desde la página **Plugins** (claude.ai/plugins) | Los paquetes de redes y de pequeña empresa que ya tenés |
| **Chat incógnito** | Chat que no usa ni guarda memoria (tampoco crea archivos ni corre código) | Pruebas o temas que no querés que queden |

## Qué pedirle según lo que necesitás

| Necesitás | Pedí |
| --- | --- |
| Una respuesta rápida | Pregunta directa en el chat |
| Algo para guardar o compartir | "Hacelo como doc / planilla / presentación" |
| Datos actuales | "Buscá en la web y citá las fuentes" |
| Algo grande | "Usá agentes en paralelo" |
| Que se repita solo | "Creá una tarea programada" |
| Que se haga en una app | "Usá [conector]" o "hacelo en el navegador" |
| Una receta que repetís seguido | "Convertí esto en una skill" |

```prompt
Mostrame qué funciones, skills y conectores tengo activos en esta cuenta y armame una tabla: función | para qué me sirve en vacamuertaen3d | prompt de ejemplo. Marcá cuáles no estoy usando y deberían darme más plata.
```
