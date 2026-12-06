# CLAUDE.md · claude-vacamuertaen3d

Este repo es la guía de uso de Claude para vacamuertaen3d, publicada en GitHub Pages: https://rjrm84.github.io/claude-vacamuertaen3d/

## Estructura

- `index.html`: app estática (menú, buscador, temas, biblioteca de prompts, armador, banco de ideas). Carga `docs.json` y `content/*.md` con fetch y los renderiza con marked.
- `docs.json`: secciones, páginas (id, file, title, icon, desc, tags), búsquedas rápidas y opciones del armador.
- `content/*.md`: una página por archivo. Los prompts van en bloques de código con lenguaje `prompt` (se muestran como tarjetas con botón Copiar y entran a la biblioteca). Callouts: `> [!TIP]`, `> [!INFO]`, `> [!WARN]`. Tareas: `- [ ]`.
- `CONTEXTO.md`: contexto de la marca para otras IA.

## Reglas

- Español rioplatense, claro y concreto. Prompts listos para copiar, con [corchetes] para lo que completa el usuario.
- No nombrar operadoras ni modelos comerciales de equipos.
- Repo público: no incluir datos personales, precios internos, correos ni estrategia sensible.
- Al agregar una página: crear `content/<id>.md`, sumarla a `docs.json` y registrar el cambio en `content/novedades.md`.
- Actualizar `updated` en `docs.json` en cada revisión.
- Push directo a `main` está permitido en este repo (es la guía, no la web de producción).

## Revisión de los domingos

1. Verificar vigencia de skills, conectores, modelos y funciones de Claude (búsqueda en la documentación oficial de Anthropic) y actualizar las páginas afectadas.
2. Si existe `ideas.md`, incorporar ideas útiles a las páginas correspondientes.
3. Mejorar prompts que hayan quedado flojos y sumar los nuevos que hagan falta (incluido trabajo con otras IA).
4. Revisar enlaces internos y que `docs.json` sea JSON válido.
5. Registrar el cambio con fecha en `content/novedades.md` y actualizar `updated`.
6. Commit y push a `main`.
