# GitHub y repos

El código de vacamuertaen3d vive en GitHub y Cloudflare publica desde ahí. Claude puede clonar el repo, trabajar en una rama, probar y abrirte un PR. Vos aprobás y recién ahí va a producción.

## Tus repos

| Repo | Para qué |
| --- | --- |
| Repo de la web (privado) | La web y los simuladores |
| claude-vacamuertaen3d (público) | Esta guía, publicada en GitHub Pages |

## El flujo seguro

1. Rama nueva para cada cambio.
2. Cambios + pruebas.
3. PR con descripción y capturas.
4. Vista previa (Cloudflare genera una para cada rama, si está configurado).
5. Tu OK.
6. Merge a main.
7. Cloudflare publica a producción.

> [!WARN]
> Pedí siempre "no hagas merge sin mi OK". Main es producción: lo que entra ahí lo ven tus clientes.

## CLAUDE.md: el contexto del repo

Un archivo `CLAUDE.md` en la raíz del repo le explica a Claude la marca, la estructura de carpetas, cómo se publica y las reglas. Claude lo lee solo cada vez que trabaja en ese repo.

```prompt
Cloná el repo de la web. Si no tiene CLAUDE.md, crealo con: resumen de vacamuertaen3d, estructura de carpetas, cómo se publica en Cloudflare, cómo correr las pruebas y las reglas (nunca tocar main sin OK, no nombrar operadoras, mantener la física real). Abrí un PR.
```

## Issues como lista de pendientes

```prompt
Creá un issue en el repo de la web por cada mejora del último benchmark, con etiqueta de prioridad y estimación de esfuerzo.
```

```prompt
Resolvé los issues con etiqueta prioridad-alta, uno por rama, con PR cada uno. Al final dame la lista de PR para revisar.
```

## Revisión y calidad

```prompt
Revisá el código con engineering:code-review y engineering:tech-debt, listame los 10 problemas que más afectan ventas o velocidad y arreglalos en una rama con PR. No hagas merge.
```

```prompt
Revisá mis repos y decime si hay claves, tokens o contraseñas subidas por error, y cómo sacarlas de forma segura.
```

## Este repo (la guía)

- El contenido está en la carpeta `content/`, un archivo `.md` por página.
- El menú está en `docs.json`.
- `CONTEXTO.md` resume la marca para pasarle a cualquier IA.
- Cada domingo Claude lo revisa, actualiza y registra el cambio en `content/novedades.md`.

```prompt
Agregá a la guía (repo claude-vacamuertaen3d) una página nueva sobre [tema], con prompts listos, sumala al menú en docs.json y registrá el cambio en novedades.
```
