# Tus plugins y herramientas instaladas

Tenés dos "Claudes" con cosas instaladas en lugares distintos, y por eso a veces no ves lo que instalaste:

| Dónde | Qué tiene | Cómo lo ves |
| --- | --- | --- |
| **Tu cuenta de claude.ai** (web, app, celular) | Plugins y skills de la cuenta: redes sociales (106 skills), pequeña empresa, producto, diseño, ingeniería, escritura, memoria estructurada, modernización de código, frontend, rankedin, headroom, task-observer, recomendador de automatizaciones | Escribí `/` en el chat o preguntá "¿qué plugins tengo?" |
| **Claude Code en tu Mac** (terminal) | Lo que instalaste con `/plugin` o con comandos de GitHub: **ECC** (everything-claude-code), **claude-mem**, **GateGuard** | Solo dentro de Claude Code: `/plugin` o `claude plugin list` |

> [!INFO]
> Lo que instalás con `/plugin` o `claude plugin install` queda **en esa compu** y no se suma a tu cuenta de claude.ai. Por eso ECC no aparece en este chat: funciona cuando abrís Claude Code en la terminal.

## Ver lo que tenés en la Mac

Abrí la Terminal y escribí:

```text
claude plugin list
```

O, dentro de una sesión de Claude Code:

```text
/plugin
```

Se abre un panel con la pestaña **Installed**. Para ver los comandos de un plugin, escribí `/` y buscá los que empiezan con su nombre (por ejemplo `/ecc:` o `/everything-claude-code:`).

```prompt
Estoy en Claude Code. Listame todos los plugins, skills, agentes, comandos y hooks que tengo instalados en esta Mac, agrupados por plugin, con una línea de para qué sirve cada uno y un ejemplo de uso para el repo de vacamuertaen3d. Marcá los que se pisan entre sí o están duplicados.
```

## ECC (Everything Claude Code)

ECC es un paquete comunitario (no de Anthropic) que le suma a Claude Code muchos agentes especializados, skills, comandos, hooks y reglas: planificador, arquitecto, revisor de código, revisor de seguridad, corrector de errores de build, TDD, memoria entre sesiones y más. Es para **programar**: la web, los simuladores y las apps.

### Cómo usarlo

1. Abrí la Terminal en la carpeta del repo de la web: `cd ruta/al/repo`
2. Iniciá Claude Code: `claude`
3. Escribí `/` y buscá los comandos de ECC. Según cómo lo instalaste se llaman `/ecc:plan`, `/everything-claude-code:plan` o simplemente `/plan`.

| Para | Usá (los nombres exactos los ves con `/`) |
| --- | --- |
| Planificar una función nueva antes de programar | `plan` |
| Programar con pruebas primero | `tdd` |
| Revisar el código antes de publicar | `code-review` |
| Arreglar un build roto | `build-fix` |
| Pruebas de punta a punta en el navegador | `e2e` |
| Limpiar código muerto | `refactor-clean` |
| Guardar lo aprendido de la sesión | `learn` |
| Verificar que todo funcione antes de cerrar | `verify` |

```text
/ecc:plan "Agregar a PetroK4 un ranking semanal con premio de pase gratis para el top 3"
```

```prompt
Estoy en Claude Code con ECC instalado. Explicame cada comando y agente de ECC que tengo, en español y con un ejemplo aplicado al repo de vacamuertaen3d (simuladores PetroK4, OILK4 y MAQUIN4). Después armame una "receta" de 5 pasos con ECC para agregar una función nueva sin romper producción.
```

> [!WARN]
> ECC instala **reglas** y **hooks** que cambian cómo trabaja Claude Code en todos tus proyectos. Si algo se comporta raro (bloqueos, avisos de más), pedí: "revisá mis hooks de ECC y desactivá los que no sirvan para un proyecto web chico".

## GateGuard

GateGuard es un "portón" que obliga a Claude Code a **investigar antes de editar**: si intenta cambiar un archivo que no leyó, lo frena y le pide hechos concretos (quién usa ese archivo, cómo son los datos, qué pediste). Viene como skill dentro de ECC. Mejora la calidad del código y hace que cada cambio tarde un poco más.

- Si te parece que Claude Code "pide permiso de más" o lee mucho antes de cambiar algo: es GateGuard trabajando.
- Para configurarlo: "configurá GateGuard para que ignore node_modules, dist y .wrangler".

## claude-mem

claude-mem le da a **Claude Code** memoria entre sesiones: guarda observaciones de lo que hiciste y las inyecta al empezar una sesión nueva en el mismo proyecto. Es independiente de la memoria de claude.ai (la de este chat).

| Memoria | Dónde funciona | Qué recuerda |
| --- | --- | --- |
| Memoria de claude.ai | Chat web, app, celular | Quién sos, tu marca, decisiones |
| claude-mem | Claude Code en tu Mac | Qué se hizo en cada repo, errores, decisiones técnicas |

```prompt
En Claude Code: buscá en claude-mem todo lo que trabajamos en el repo de vacamuertaen3d el último mes y resumime decisiones técnicas, bugs abiertos y pendientes.
```

## Lyra CLI

Lyra es un asistente de IA para la terminal, independiente de Claude. Tenés un perfil configurado. Usalo como segunda opinión rápida en la terminal; para trabajo serio en el repo, Claude Code con ECC.

## Grok Bot (app de escritorio de Grok)

Tenés instalada la app **Grok Bot**, con uso de la computadora y ejecución local. Es "el Claude Code de Grok": puede operar apps de tu Mac por su cuenta. Ver [Claude + Gemini + Grok](#/otras-ias) para combinarlos sin que se pisen.

> [!TIP]
> Regla para que no choquen: **un agente por tarea y por carpeta**. Si Grok Bot está trabajando en una carpeta, no abras Claude Code en la misma al mismo tiempo.

## Cursor y Copilot

También tenés Cursor y GitHub Copilot. Son editores con IA. Para mantener todo ordenado:

- **Claude Code + ECC**: cambios grandes, funciones nuevas, auditorías.
- **Cursor o Copilot**: retoques chicos mientras editás a mano.
- **Un solo `CLAUDE.md`** por repo como fuente de reglas. Si usás Cursor, pedí "generá `.cursor/rules` a partir del CLAUDE.md" para que los dos sigan lo mismo.

## Tus plugins de la cuenta de claude.ai

| Plugin | Qué te da | Arrancá con |
| --- | --- | --- |
| Redes sociales (106 skills) | Guiones, crecimiento por plataforma, monetización, competencia | `/tiktok-script`, `/competitor-analysis` |
| Pequeña empresa | Ventas, prospectos, propuestas, cobros, reportes | `/smb-router` (te deriva a la skill justa) |
| Producto | Especificaciones, roadmap, sprints, competencia | `/write-spec` |
| Diseño | Crítica, accesibilidad, design system, textos de UI | `/design-critique` |
| Ingeniería | Revisión de código, debug, deuda técnica, arquitectura | `/code-review` |
| Escritura (21 estilos) | Lenguaje claro, quitar "sonido a IA", prensa | `/de-ai`, `/plain-language` |
| Memoria estructurada | Memoria por categorías para Claude Code | `/structured-memory` |
| Modernización de código | Auditar y modernizar código viejo con pruebas | `/modernize` |
| Recomendador de automatizaciones | Hooks, skills, MCP y subagentes para un repo | `/claude-automation-recommender` |
| Frontend design | UI con diseño cuidado | `/frontend-design` |
| rankedin | Perfil de LinkedIn y carrera | `/profile-review` |
| headroom | Leer archivos gigantes sin gastar contexto | `/headroom` |
| task-observer | Guardar tus correcciones como reglas permanentes | `/learn` |

```prompt
Usá claude-automation-recommender sobre el repo de vacamuertaen3d y recomendame qué hooks, skills, agentes y servidores MCP sumar a Claude Code para trabajar más rápido y seguro. Compará con lo que ya me da ECC para no duplicar.
```
