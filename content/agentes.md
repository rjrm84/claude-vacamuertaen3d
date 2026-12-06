# Agentes y automatización

Para trabajos grandes, Claude puede dividir la tarea entre varios agentes que trabajan en paralelo, y dejar tareas que corren solas en un horario. Así funciona como un equipo, no como un chat.

## Agentes en paralelo

Un agente es otra instancia de Claude que hace una parte del trabajo y le devuelve el resultado al principal. Sirve cuando hay varias partes independientes.

| Usalos para | No hacen falta para |
| --- | --- |
| Analizar 10 competidores a la vez | Un caption |
| Auditar web, redes y simuladores juntos | Corregir un texto |
| Investigar 5 mercados o productos | Una pregunta puntual |
| Revisar un trabajo con "ojos frescos" | Ediciones chicas |

```prompt
Usá agentes en paralelo: uno analiza mis redes con vidIQ, otro la web y el SEO, otro los simuladores y su página de pago, otro la competencia. Al final, un agente revisor critica todo sin piedad. Juntá todo en un doc con las 10 acciones de mayor impacto.
```

> [!TIP]
> Pedí siempre un **agente revisor** al final: alguien que no hizo el trabajo y lo critica. Es la forma más simple de subir la calidad.

## Tareas programadas

Una tarea programada es un pedido que Claude ejecuta solo en un horario (cada hora, cada día, días hábiles, cada semana o a pedido). Corre **en la nube**, aunque tu compu esté apagada o la app cerrada. Cada ejecución arranca de cero, por eso el pedido tiene que ser completo.

- **Crearla:** pedila en cualquier chat ("todos los lunes a las 8:40…") y tocá *Programar*, o andá a **Programadas** en el menú lateral > *Nueva tarea*.
- **Manejarla:** desde **Programadas** ves corridas pasadas y próximas, editás el pedido, el horario o el modo de aprobación, la pausás o la corrés en el momento.
- **Aprobaciones:** si un conector está en "Preguntar siempre", la tarea puede quedar esperando tu OK o terminar sin esa herramienta. Para lo que corre sin vos, dejá en automático solo lo que no publica ni envía.
- **Si necesita tu compu** (carpetas locales, Chrome): activá *Requerir esta computadora*; solo corre con la compu despierta y la app abierta.

```prompt
Creá una tarea programada todos los lunes a las 8:40 (hora de Argentina): traer con vidIQ las métricas de la semana de IG, TikTok y YouTube, comparar con la semana anterior y con 3 competidores, y mandarme el reporte con las 3 decisiones de la semana.
```

```prompt
Creá una tarea programada el día 1 de cada mes: revisar precios y novedades de mis competidores, noticias de Vaca Muerta y RIGI, y proponerme 20 ideas de contenido del mes.
```

```prompt
Listame mis tareas programadas, cuándo corren y para qué sirven. Proponé cuáles sumar o borrar.
```

> [!INFO]
> Esta guía tiene su propia tarea programada: **todos los domingos** Claude la revisa, la actualiza y deja el cambio en [Novedades](#/novedades).

## Claude Code: programar los simuladores

Claude Code es el agente de programación. Trabaja dentro de tu repo: lee el código, corre pruebas, cambia archivos y abre PR. Lo usás desde la web, la terminal o el escritorio, o pidiéndole a Claude en este chat que trabaje en el repo.

```prompt
En el repo de la web, agregá a PetroK4 [función]. Antes escribí la especificación, después implementala con pruebas, revisala con engineering:code-review y abrime un PR con capturas. No hagas merge.
```

## Plugins

Un plugin agrupa skills, comandos y conectores, y se maneja desde la página **Plugins**. Ya tenés el de redes sociales, el de pequeña empresa, el de producto, el de diseño y el de ingeniería. Podés crear uno propio de vacamuertaen3d con tus skills.

```prompt
Armame un plugin propio de vacamuertaen3d que junte mis skills (vista-explosionada, reporte-semanal, propuesta-institucional) y un comando /semana que haga la rutina completa del lunes.
```

## Automatizar fuera de Claude

Algunas automatizaciones viven en otras plataformas y Claude te ayuda a configurarlas:

- **Meta Business Suite:** respuesta automática por DM a quien comenta una palabra (por ejemplo, "operador" → guía PDF).
- **Email marketing:** secuencias automáticas al suscribirse.
- **Web:** pase gratis automático para ganadores de un reto.

```prompt
Diseñá 5 automatizaciones de comentario → DM para mis reels (palabra clave, mensaje, recurso que se entrega, CTA). Después ayudame a configurarlas en Meta Business Suite usando el navegador, pidiéndome OK antes de guardar.
```
