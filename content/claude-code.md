# Claude Code: programar los simuladores

Claude Code es Claude trabajando directo en tu código: lee el repo, corre las pruebas, cambia archivos y abre PR. Se usa en la terminal de tu Mac, en la app de escritorio o en la web, y también pidiéndoselo a Claude en un chat ("cloná el repo y…").

## Arrancar

```text
cd ruta/al/repo-de-la-web
claude
```

La primera vez en un repo, corré `/init`: Claude lee el proyecto y arma el `CLAUDE.md` con la estructura, cómo probar y cómo publicar. Revisalo y sumale tus reglas de marca.

## Comandos que más vas a usar

Escribí `/` para ver la lista completa de tu versión. Las básicas:

| Comando | Para qué |
| --- | --- |
| `/init` | Crear el CLAUDE.md del repo |
| `/model` | Cambiar de modelo (Opus para lo difícil, Sonnet para el día a día) |
| `/clear` | Empezar de cero en la misma terminal (ahorra uso) |
| `/compact` | Resumir la conversación para seguir sin perder el hilo |
| `/resume` | Retomar una sesión anterior |
| `/memory` | Ver o editar las memorias y reglas de Claude Code |
| `/plugin` | Ver, instalar o quitar plugins (ECC, claude-mem…) |
| `/mcp` | Ver los servidores MCP conectados (por ejemplo, tu futuro puente con Grok y Gemini) |
| `claude mcp add --web [nombre] [url]` | Desde la terminal, agrega un servidor MCP remoto como **conector de tu cuenta de claude.ai**: queda disponible en la app y en Claude Code (planes pagos) |
| `/agents` | Ver y crear subagentes especializados |
| `/hooks` | Ver las automatizaciones que corren antes o después de cada acción |
| `/permissions` | Qué puede hacer Claude sin preguntarte |

> [!TIP]
> Para cambios grandes, empezá pidiendo un plan: "planificá esto sin tocar código". Con ECC tenés el comando `plan` para eso. Recién cuando el plan te cierra, decí "dale".

## El flujo de trabajo recomendado

1. **Plan:** `/ecc:plan "[función]"` o "planificá sin tocar código".
2. **Rama:** "creá una rama para esto".
3. **Pruebas primero** (con ECC: `tdd`).
4. **Código.**
5. **Revisión:** `code-review` de ECC o la skill engineering:code-review.
6. **PR** con descripción y capturas.
7. **Vos revisás y aprobás.** Cloudflare publica.

```prompt
En Claude Code, dentro del repo de la web: planificá [función] sin tocar código. Decime qué archivos cambiarías, qué pruebas agregarías y qué riesgos ves. Esperá mi OK antes de programar.
```

## Comandos propios para vacamuertaen3d

Podés crear tus propios comandos en `.claude/commands/` del repo. Un archivo `.md` = un comando.

```prompt
Creá en el repo de la web estos comandos de Claude Code en .claude/commands/: /deploy-check (corre todas las pruebas y revisa que no haya secretos antes de publicar), /nuevo-reto (crea un reto mensual con fechas y premio), /novedad (registra un cambio para publicar en redes) y /clip (escribe un guion de TikTok de 30 s sobre la última mejora). En español rioplatense.
```

## Subagentes

Un subagente es un Claude especializado con sus propias instrucciones (revisor de seguridad, experto en física del simulador, redactor de notas). ECC ya trae muchos; podés crear los tuyos con `/agents`.

```prompt
Creá un subagente "fisico-simulador" para el repo: revisa que cada cambio en el motor de PETROK4, OILK4 y MAQUIN4 respete la física (unidades, órdenes de magnitud, conservación) y explica el cálculo. Que se use automáticamente cuando cambie algo en engine/.
```

## Claude Code en la web y en paralelo

Además de la terminal, podés lanzar sesiones de Claude Code en la nube desde claude.ai o la app de escritorio: trabajan en tu repo de GitHub aunque tengas la Mac apagada y te dejan un PR. Ideal para tareas largas (las mejoras de la [auditoría](#/auditoria)).

```prompt
Lanzá en Claude Code una sesión por cada una de estas mejoras del repo de la web, en paralelo y cada una en su rama: [lista]. Cada una termina en un PR con pruebas. Avisame cuando estén listos para revisar.
```
