# Auditoría del proyecto y necesidades

Diagnóstico de todo el ecosistema vacamuertaen3d a partir de los repos de GitHub (diciembre 2026), con las necesidades ordenadas por impacto en ventas y el prompt listo para cada una. El detalle técnico de seguridad está en un documento privado, no en esta guía pública.

## Foto general

| Pieza | Estado | Lo más fuerte | Lo que más falta |
| --- | --- | --- | --- |
| **Web vacamuertaen3d.com** | Madura | SEO muy trabajado (datos estructurados, sitemap), notas, Escuela, Biblioteca, herramientas | Analítica y embudo de email |
| **PETROK4** | Madura | Motor de simulación grande, cientos de pruebas automáticas, Aula docente con certificados y exportación para Moodle | Plan anual, upsell del pase, app Android |
| **OILK4** | Madura | Salas en vivo, ranking, planes institucionales | Que se pueda instalar como app (PWA) |
| **MAQUIN4** | En crecimiento | Contenido experto, 5 modos, cobro integrado | Corregir 3 datos técnicos, PWA, cobro más robusto. Ver [MAQUIN4 a fondo](#/maquin4) |
| **Laburito** | Automatizado | Se actualiza solo cada semana | Alertas por mail y un informe mensual de empleo |
| **Panel de datos** | Online | Datos propios | Sumarlo al sitemap y aligerarlo |
| **Sinestesia** (otro proyecto) | Muy madura | Motor de video vertical, retos por enlace, CI ejemplar | Reutilizar su motor de video y sus retos en los simuladores |
| **Simulador de ducto y constructor** (repos aparte) | Beta avanzada | Licencias, Aula y certificado | Unificar en un repo y revisar qué datos son públicos |

> [!TIP]
> El proyecto ya tiene más producto que marketing. La plata que falta no está en programar más simuladores: está en **medir, capturar emails, ofrecer planes anuales y paquetes y llegar a Play Store**.

## Las 10 necesidades que más plata mueven

### 1. Medir: analítica y eventos de conversión
Hoy no se mide qué páginas venden ni dónde se cae la gente.

```prompt
Usá product-management:write-spec y después implementá: agregá Cloudflare Web Analytics y eventos propios (vista de planes, clic en checkout, pago aprobado, canje de licencia) en la web y en los simuladores, sin cookies de terceros. Actualizá la política de privacidad. El embudo a medir es: [pasos]. Rama y PR, sin publicar sin mi OK.
```

### 2. Embudo de email
La Biblioteca, el Reto y el Aula ya juntan mails, pero nadie les escribe después.

```prompt
Diseñá con product-management:write-spec y email-and-newsletter un embudo de email: captura en Biblioteca, Reto y Aula con consentimiento explícito, y una secuencia de bienvenida de [5] correos que lleve al pase de USD 5 y después a la suscripción. Compará proveedores con plan gratis ([opciones]) y recomendá uno. Implementalo en un Worker nuevo con PR.
```

### 3. Plan anual y paquete de los 3 simuladores
Hoy hay mensual y pase, pero no anual ni combo.

```prompt
Agregá a PETROK4 un plan anual individual y un paquete PETROK4 + OILK4 + MAQUIN4 con Mercado Pago, a [precios]. Mostralos en /simuladores/ y en el paywall, con pruebas automáticas como las del pase. Rama y PR.
```

### 4. Pasar del pase a la suscripción
```prompt
Cuando a un pase de 30 días le falten [5] días, mostrá en la app y mandá por mail una oferta para pasar a Pro con [descuento]. Primero la especificación con product-management:write-spec, después el código con PR.
```

### 5. PETROK4 en Google Play
Ya hay una plantilla de app Android a medio armar. Ver [Play Console](#/play-console).

```prompt
Usá deploy-checklist: completá la app Android (TWA) de PETROK4, generá assetlinks.json con [huella SHA-256], sumá capturas y atajos al manifest, actualizá la declaración de seguridad de datos (ahora hay servidor y mails) y armá el plan de 12 testers por 14 días.
```

### 6. Retos mensuales
El reto de diciembre está escrito a mano en el código. Convertido en algo recurrente, es tráfico todos los meses.

```prompt
Convertí el reto de PETROK4 en retos mensuales configurables desde el panel de administración (fechas, premio, simulador), con página pública de ranking y botones para compartir en redes. Spec con product-management:write-spec y después PR.
```

### 7. Certificado para LinkedIn
```prompt
Con frontend-design, agregá a la página de verificación de certificados del Aula un botón "Agregar a LinkedIn" y una imagen para compartir por certificado, con el link de verificación. PR.
```

### 8. Escuela paga
```prompt
Diseñá con product-management:write-spec una versión paga de la Escuela: rutas con progreso, examen con el banco de preguntas existente y certificado, a $[precio], usando el Aula y Mercado Pago.
```

### 9. OILK4 y MAQUIN4 instalables
```prompt
Hacé PWA instalables a OILK4 y a MAQUIN4 (manifest, íconos, service worker) siguiendo el mismo patrón que la PWA de PETROK4. Rama y PR.
```

### 10. Auspicios con media kit y pago
```prompt
Con frontend-design, sumá a /auspicios/ un media kit con métricas reales (de la analítica nueva y de vidIQ) y pago con Mercado Pago para el paquete [nombre].
```

## Seguridad y prolijidad (sin detalles públicos)

La revisión encontró varios puntos para reforzar en los Workers: límites contra abuso en formularios, licencias más atadas al comprador, el manejo de la clave de administración y la verificación de los avisos de pago. El detalle está en el documento privado. No hay claves reales subidas al código.

```prompt
Leé la auditoría privada de seguridad de vacamuertaen3d que te paso [pegar o adjuntar] y arreglá los puntos de prioridad alta en una rama por tema, con pruebas, usando engineering:code-review. No publiques sin mi OK.
```

```prompt
Reemplazá el mail personal y el teléfono que aparecen en el código público por un contacto de marca configurable, y protegé el mail contra robots. PR.
```

## Deuda técnica

```prompt
Usá engineering:tech-debt sobre el repo de la web: unificá las copias repetidas de la librería 3D, eliminá páginas viejas que ya no se sirven, reemplazá el staging copiado por un entorno de staging del mismo código, centralizá precios y tipo de cambio en un solo lugar y arreglá la prueba que hoy falla. Una rama por tema.
```

```prompt
Con engineering:testing-strategy, hacé que todas las pruebas del repo corran en GitHub Actions antes de cada publicación, igual que en sinestesia.
```

## Crecimiento orgánico

```prompt
Usá seo-ai-visibility y ai-search-optimization: auditá la web y el panel de datos, sumá el panel al sitemap, completá canonical y datos estructurados donde falten y creá un llms.txt. Priorizá [temas].
```

```prompt
Agregá a Laburito alertas semanales por mail por rubro (con consentimiento) y un "informe mensual de empleo en Vaca Muerta" generado con los datos que ya junta, para publicar como nota y en redes.
```

```prompt
Medí la velocidad de la web con Lighthouse en [páginas], agregá carga diferida a las imágenes que no la tienen, convertí imágenes a WebP o AVIF y comprimí los videos pesados. Mostrá el antes y el después.
```

## Sinergias entre tus proyectos

| Idea | De dónde sale | Para qué |
| --- | --- | --- |
| Botón "Grabar 15 s para TikTok" dentro de los simuladores | Motor de video vertical de sinestesia | Contenido diario y usuarios que comparten |
| Retos por enlace (`?reto=...`) y reto del día | Retos de sinestesia | Links para la bio y los comentarios |
| Un solo Worker de cobros y licencias para todos | Licencias de PETROK4 y del simulador de ducto | Mantener un sistema en vez de tres |
| "La música del pozo" | Sonificación de sinestesia | Formato viral diferente a toda la competencia |
| Libro con códigos QR a retos y un pase incluido | Libro + simuladores | Que cada libro venda simuladores |

```prompt
Usando el grabador de video vertical de sinestesia, creá en PETROK4 un botón "Grabar 15 s para TikTok" que capture la vista 3D con marca de agua de vacamuertaen3d y una pantalla final con el link al simulador. Rama y PR.
```

## Lo que tenés y todavía no usás

| Herramienta | Para qué te serviría ya |
| --- | --- |
| **ECC en Claude Code** | Planificar y revisar cada mejora de esta lista (`plan`, `code-review`, `tdd`) |
| **claude-automation-recommender** | Elegir hooks y comandos para el repo |
| **Plugin de pequeña empresa** | Prospección del plan Institucional (`lead-finder`, `outreach-composer`, `proposal-builder`) |
| **Conector AutoDM** (falta conectarlo) | Comentario a DM automático en Instagram |
| **Google Calendar** | Bloques de producción y llamadas con clientes |
| **Canva** | Fichas de Play Store, media kit, carruseles de la Escuela |
| **Tareas programadas** | Reporte de los lunes y benchmark de los viernes |
| **Claude Docs y Sheets** | Seguimiento de ventas y de esta auditoría |

```prompt
Creá en el repo de la web un CLAUDE.md (reglas: rioplatense, no nombrar operadoras ni equipos comerciales, sin secretos en el código, cómo correr las pruebas y cómo se publica) y comandos en .claude/commands para /deploy-check y /nuevo-reto. Usá claude-automation-recommender para sugerir el resto. PR.
```
