# Agente de reels

Un agente de Claude que **arma reels con la marca Vaca Muerta en 3D y los publica solo**, uno por día, en Instagram (y en TikTok y YouTube Shorts cuando están configurados). Combina tres IA: Grok y Gemini proponen ganchos, Gemini dibuja los renders 3D y Claude elige, edita, pone la marca y publica.

> [!INFO]
> Nada se publica sin tu aprobación. Cada reel entra a la cola como **no aprobado**; la tarea diaria solo publica los que aprobaste, con el video y el texto exactos que viste.

## Cómo funciona

| Paso | Quién | Qué hace |
| --- | --- | --- |
| 1. Ganchos | Grok + Gemini + Claude | Mismo pedido a las dos IA, Claude suma los suyos, filtra los genéricos y puntúa. |
| 2. Render 3D | Gemini (Crear imagen / Veo) | Escenas low-poly verticales con la paleta de la marca. |
| 3. Animación | Claude (local) | Movimiento de cámara sobre el render: superficie → pozo → detalle → vista completa. |
| 4. Marca | Claude (local) | Gancho en naranja, subtítulo en amarillo, logo de la vaca y placa final con @vacamuertaen3d. |
| 5. Voz en off | Claude (local) | Guion de frases cortas, una por plano, que entra justo en la duración. |
| 6. Cola | Vos | Ves video + caption y aprobás. |
| 7. Publicación | Tarea programada + vidIQ | Todos los días a las 20 publica el próximo aprobado y deja el link en el registro. |

Todo lo local es gratis (Python + ffmpeg en la Mac). vidIQ solo se usa para publicar, que no gasta créditos.

## Ganchos con punch

El gancho es lo más importante del reel. Reglas que sigue el agente:

- **Fórmulas:** número absurdo + comparación cotidiana · te-habla-a-vos ("Si vivís en Neuquén…") · mito vs. realidad · riesgo o tensión · POV de un puesto del equipo.
- **Prohibido:** "¿Sabías que…?", "En este video", "Hoy te explico", "pasa esto", "no vas a creer".
- **Filtro de originalidad:** se descarta todo gancho que otra cuenta podría usar cambiando una palabra, los que Grok marca como quemados en X/TikTok y los que ya usamos.
- **Puntaje 1–5** en especificidad, sorpresa, voz propia y promesa que el video cumple. Menos de 15/20 → otra ronda.
- **Gancho doble:** el texto en pantalla y la primera frase de la voz son distintos y se suman.

```prompt
Usá la skill reels-vacamuerta: armá un reel nuevo sobre [tema]. Triangulá ganchos con Grok y Gemini, mostrame la tabla con puntajes, generá el render en Gemini, animalo, poné la marca y la voz en off, y cargalo a la cola sin aprobar.
```

## Usarlo

```prompt
Armá [3] reels nuevos para la cola de reels sobre [temas]. Mostrame cada uno con su caption para aprobar.
```

```prompt
Mostrame la cola de reels: qué está aprobado, qué falta aprobar y qué se publicó (con links).
```

```prompt
Aprobá los reels [ids] de la cola de reels.
```

```prompt
Adelantá el reel [id] para que salga en la próxima publicación.
```

```prompt
Pasá estos videos viejos por la marca (solo placa final) y cargalos a la cola: [carpeta o archivos].
```

## Dónde vive

En la carpeta del sitio, en la Mac:

- `.claude/skills/reels-vacamuerta/SKILL.md`: las instrucciones del agente.
- `reels/cola.json`: la cola (video, caption, aprobado, publicado por red).
- `reels/registro.txt`: qué se publicó, cuándo y con qué link.
- `reels/config.json`: redes de destino y ajustes de TikTok/YouTube.
- `reels/marca.py`, `reels/animar.py`, `reels/voz.py`: marca, animación y voz en off.
- Tarea programada **Reels Vaca Muerta en 3D: 1 publicación diaria** (20 h).

> [!WARN]
> La tarea programada corre **en la Mac** (usa archivos locales): solo publica con la app de Claude abierta y la compu despierta. Si estaba cerrada, corre al abrirla.

## Pendientes

- [ ] Elegir los ajustes de TikTok (privacidad, comentarios, música) y YouTube (público / oculto) para sumar esas redes.
- [ ] Facebook: activar "Compartir reels en Facebook" desde Instagram, o conectar la página en vidIQ.
- [ ] Voz más natural: generar la locución con Gemini en Google AI Studio en lugar de la voz del sistema.
- [ ] Veo (video directo en Gemini) cuando esté habilitado en la cuenta.
