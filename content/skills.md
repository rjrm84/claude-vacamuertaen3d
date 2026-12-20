# Skills

Una skill es una receta experta que Claude carga cuando hace falta: le dice paso a paso cómo hacer bien un tipo de tarea. Tenés más de 200 instaladas. Esta página explica cómo verlas, llamarlas, combinarlas y crear las tuyas, con el catálogo de las que más te sirven.

## Cómo ver cuáles tenés

- Escribí `/` en el cuadro del chat: aparece la lista de skills y comandos para elegir.
- O preguntá:

```prompt
Listame las skills que tengo instaladas, agrupadas por para qué sirven en vacamuertaen3d, con una línea de uso para cada una. Marcá las 10 que más me convienen para monetizar.
```

- Para activarlas, desactivarlas, compartirlas o subir nuevas, entrá a la página **Plugins** (menú lateral o claude.ai/plugins). Ahí conviven skills, conectores y plugins, con filtros para ver cada tipo. Los plugins públicos vienen marcados como *Verified* o *Community*.
- Desde diciembre de 2026, las skills que trae un conector (servidor MCP) vienen **activadas por defecto** en los planes Pro, Max y Ultra. Si un conector suma skills que no usás, las apagás desde la misma página.

## Cómo invocarlas

| Forma | Ejemplo | Cuándo |
| --- | --- | --- |
| Barra | `/tiktok-script` + tu pedido | Cuando sabés exactamente cuál |
| Por nombre | "Usá la skill competitor-analysis para…" | La forma más segura |
| Encadenadas | "Usá audience-research, después content-pillars, después content-calendar" | Procesos completos |
| Por intención | "Haceme un guion de TikTok" | Claude elige la skill sola (menos control) |

> [!TIP]
> Nombrar la skill garantiza que se use. Encadenar 2 o 3 skills en un mismo pedido produce trabajos de nivel agencia.

## Combos recomendados

| Combo | Para qué |
| --- | --- |
| brand-profile → voice-builder → audience-research | Dejar la marca guardada (una vez) |
| content-pillars → content-calendar → batch-content-plan | El mes de contenido completo |
| viral-reverse-engineering → hook-writer → tiktok-script | Videos con patrón probado |
| competitor-analysis → content-audit → social-strategy | Plan para superar a la competencia |
| creator-monetization → lead-magnets-and-funnels → email-and-newsletter | Embudo de ingresos |
| educational-content-and-how-to → carousel-writer → canva | Lección de la Escuela + carrusel |
| product-management:write-spec → frontend-design → engineering:code-review | Nueva función del simulador |
| seo-ai-visibility → ai-search-optimization | Que Google y las IA recomienden tu web |

## Catálogo por objetivo

### Base de la marca
brand-profile, voice-builder, audience-research, content-pillars, social-strategy, goals-and-kpis, writing-style-and-tone, design-and-templates, design:design-system.

### Videos cortos y guiones
tiktok-script, reels-script, youtube-shorts, short-form-video-script, hook-writer, scripting-and-storyboarding, storytelling-and-narrative, talking-head-and-piece-to-camera, captions-and-clipping, before-after-and-transformation.

### Plataformas
tiktok-growth, tiktok-photo-mode, tiktok-video-publishing, instagram-growth, instagram-seo, instagram-reels-publishing, story-writer, youtube-long-form, youtube-shorts, youtube-publishing-and-metadata, thumbnail-design, facebook-strategy, facebook-groups, linkedin-growth, linkedin-post-writer, linkedin-company-pages, x-growth, thread-writer, threads-growth, threads-post, pinterest-growth, reddit-marketing.

### Formatos de contenido
carousel-writer, caption-writer, text-post-and-microblog, educational-content-and-how-to, listicle-and-roundup, contrarian-and-opinion, behind-the-scenes-and-founder, interactive-content, meme-and-culture, quote-cards-and-text-graphics, infographic-and-data-viz, data-and-original-research, social-proof-and-testimonials, livestream-and-realtime, podcast-and-audiograms.

### Ideas, tendencias y planificación
idea-generation-and-ideation, trend-jacking, viral-reverse-engineering, seasonal-and-moment-marketing, content-calendar, batch-content-plan, campaign-and-launch-planning, content-recycling, cross-platform-repurposing, content-research-and-sourcing.

### Crecimiento, análisis y competencia
competitor-analysis, content-audit, analytics-and-reporting, experimentation-and-ab-testing, social-seo, hashtag-strategy, profile-optimization, ai-search-optimization, engagement-routine, community-management, reply-and-comment-writer, crisis-and-moderation.

### Monetización y ventas
creator-monetization, lead-magnets-and-funnels, link-in-bio-and-traffic, email-and-newsletter, social-selling-and-dm, collabs-and-cross-promotion, ugc-and-influencer. Del paquete de pequeña empresa: lead-finder, outreach-composer, proposal-builder, grow-pipeline, speed-to-lead, crm-autopilot, seo-ai-visibility, growth-pulse, business-pulse, reactivate, review-reputation, grant-rfp-writer.

### Imágenes, video y audio con IA
image-prompt, nano-banana, flux, ideogram, ai-image-editing, ai-video, veo-3, kling, runway, luma, heygen, synthesia, ai-voiceover, ai-music-and-sound, suno, canva, capcut, descript, opus-clip.

### Producto, web y código
product-management: write-spec, roadmap-update, sprint-planning, competitive-brief, metrics-review, product-brainstorming. Design: design-critique, ux-copy, accessibility-review, user-research, design-handoff. Engineering: code-review, debug, testing-strategy, tech-debt, system-design, architecture, documentation, deploy-checklist. Más frontend-design.

### Escritura y documentos
docs, xlsx, pptx, pdf, docx, deep-research, plain-language, business-writing, de-ai (que el texto no suene a IA), brevity-briefing, prfaq-amazon.

### Sistema
skill-creator (crear skills), task-observer (guardar preferencias de trabajo), explain-usage (en qué se fue el uso), headroom (archivos gigantes), setup-claude.

## Crear tus propias skills

Si repetís un proceso (por ejemplo, "video de vista explosionada con voz de Francisco"), convertilo en skill: queda la receta exacta y la llamás con una palabra.

```prompt
Convertí en una skill propia el proceso que usamos para hacer un video de vista explosionada para vacamuertaen3d: investigación del equipo, guion con hook viral, voz en off de Francisco en vidIQ, animación, caption, hashtags y CTA a la Escuela. Nombrala vista-explosionada.
```

```prompt
Revisá mis últimos 20 chats del Proyecto y decime qué 3 procesos repito y conviene convertir en skills. Proponelas.
```

> [!INFO]
> Claude te muestra la skill en una tarjeta para revisarla y guardarla. Podés pedir cambios cuando quieras: "mejorá la skill vista-explosionada para que también genere el carrusel".
