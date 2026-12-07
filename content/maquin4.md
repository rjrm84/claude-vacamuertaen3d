# MAQUIN4 a fondo

Revisión completa de MAQUIN4 (diciembre 2026): qué es hoy, qué corregir y qué le falta para vender más. Se probó en navegador de escritorio y de celular, y se corrieron sus pruebas automáticas (14 de 14 OK).

> [!INFO]
> **En producción desde el 7 de diciembre de 2026:**
> - datos técnicos corregidos y quiz sin pistas (#104);
> - cobro reforzado (#106);
> - **bomba de fractura (FR-01)** y **árbol de producción (BP-02)** (#107);
> - **válvula esférica con trunnion (VA-02)** y **compresor reciprocante de gas (CO-01)** (#109);
> - **bomba triplex (BO-04)**, **boca de pozo con AIB (BP-03)**, **separador trifásico (SE-02)** y **tanque API 650 (TQ-01)** (#115).
>
> MAQUIN4 tiene **11 equipos jugables**. Las secciones de abajo quedan como referencia de lo que se hizo y de lo que falta (PWA, rendimiento, accesibilidad, SEO).

## Qué es hoy

MAQUIN4 es un simulador 3D de **mantenimiento mecánico preventivo** con el método 5-3-1 (5 minutos leer, 3 interactuar, 1 evaluar).

| Aspecto | Estado |
| --- | --- |
| Equipos jugables | 3: bomba centrífuga (9 piezas), válvula de compuerta (10) y motor de inducción (10) |
| Catálogo | 156 equipos en 13 familias, 153 "próximamente" |
| Modos por equipo | Explorar (despiece, rayos X, fichas), Armar, Preventivo (frecuencias, ronda con OT y escenario "¿y si lo salteás?"), Diagnóstico (bloqueo y etiquetado + causa raíz) y Quiz |
| Tecnología | three.js con modelos 100 % procedurales (sin archivos 3D), JS sin framework |
| Gratis | Explorar los 3 equipos + 1 partida de prueba en la bomba |
| Pro | Todo ilimitado + resumen con nombre y empresa, $ 6.000 por mes con Mercado Pago |
| Pruebas | 14, todas sobre cobro y licencias |

**Lo fuerte:** contenido experto, unidades coherentes, buen texto en rioplatense, avisos de "valores típicos" bien puestos, se ve bien en celular y tiene SEO de base (canonical, Open Graph, datos estructurados de aplicación con precios).

## Corregir ya: contenido técnico

La credibilidad técnica es tu diferencial: estos detalles los nota un mecánico con experiencia.

| Dónde | Qué pasa | Cómo queda bien |
| --- | --- | --- |
| Motor, ronda de corrientes | 41/42/48 A da un desbalance de ~9,9 % (desvío máximo sobre el promedio), no 13 %, y cae en el rango que el propio texto llama aceptable | Cambiar los valores (por ejemplo 40/41/50 A ≈ 14,5 %) o el porcentaje |
| Bomba, vibraciones | Cita la ISO 10816-3, reemplazada por la ISO 20816-3 | Mencionar la 20816-3 |
| Bomba, bloqueo | "Cerrar succión y descarga" sin orden | Cerrar primero la descarga y después la succión |
| Quiz (15 preguntas) | La correcta es siempre la opción más larga: se acierta sin saber | Distractores del mismo largo y nivel técnico |
| Motor, bloqueo | Una opción dice "Recién ahí…" y delata el último paso | Redactarla neutra |
| Gráfico del escenario | La vibración no tiene eje con valores | Doble eje y leyenda |

```prompt
En site/maquin4/js/equipos/ corregí: (a) motor.js, ronda de corrientes: el desbalance de 41/42/48 A da ~9,9 %, no 13 %; cambiá a [valores] para que quede claramente fuera de rango y ajustá el texto; (b) bomba.js: citá la ISO 20816-3 (reemplaza a la 10816-3); (c) bloqueo de la bomba: cerrar descarga y después succión. Revisá con engineering:code-review y mostrame el diff antes de commitear. No nombres marcas ni operadoras.
```

```prompt
Revisá los quiz, escenarios y causas raíz de los 3 equipos de MAQUIN4. Reescribí los distractores para que tengan largo y nivel técnico parecidos a la correcta (errores plausibles de campo) y sacá la pista "Recién ahí" del bloqueo del motor. Agregá test/maquin4-contenido.test.js que falle si la correcta es siempre la más larga y que verifique la integridad de los 3 equipos.
```

## Cobro y licencias

El cobro funciona, pero se puede reforzar en varios puntos: cómo se cuenta la prueba gratis, qué pasa si el servidor de precios no responde y cuántos dispositivos usan una misma licencia Pro. El detalle técnico está en el documento privado de auditoría.

```prompt
Leé la sección MAQUIN4 de mi auditoría privada [pegar] y reforzá el cobro: spec corta con product-management:write-spec y después el código en una rama, con pruebas en test/maquin4-licencias.test.js y en el Worker. Sin bloquear lo que no se puede pagar. PR sin merge.
```

## Que valga más el Pro

Hoy Pro suma 2 equipos y el catálogo muestra 153 "próximamente": se percibe poco valor.

```prompt
Con product-management:write-spec proponé para MAQUIN4: plan anual a $ [monto], paquete con PETROK4 y OILK4, una hoja de ruta visible ("próximo equipo: [equipo], [mes]") en lugar de 153 "próximamente", y un equipo nuevo gratis por mes como gancho. Editá plan.js y paywall.js con los textos nuevos.
```

```prompt
Agregá en #/resultados de MAQUIN4 un botón "Compartir" que genere una imagen vertical (1080×1920) con el puntaje y un link a /maquin4/, con Web Share API y descarga de respaldo. Proponé un "reto de la semana" (un diagnóstico) con ranking reutilizando el ranking del Worker de OILK4. Spec primero.
```

```prompt
Para Pro e Institucional, agregá a la constancia de MAQUIN4 un código y un QR verificables en el Worker, aclarando que es una constancia de práctica, no una certificación. Spec con product-management:write-spec antes de programar.
```

## Instalable y listo para Play Store

MAQUIN4 no tiene manifest ni service worker: no se puede instalar ni publicar como app todavía.

```prompt
Hacé MAQUIN4 instalable: site/maquin4/manifest.webmanifest (scope /maquin4/, íconos 192, 512 y maskable, color #07090d), un service worker que cachee three.js, JS, CSS y la shell (sin cachear las APIs de cobro), y la entrada en site/_headers. Tomá de base el service worker de PETROK4. Dejá documentado lo que falta para la app de Android (assetlinks.json con [huella SHA-256]).
```

## Rendimiento

La primera carga baja ~916 KB y 22 archivos: three.js (691 KB) se descarga aunque no se abra el 3D, y no tiene caché larga.

```prompt
En site/maquin4/js/app.js pasá el visor 3D y los equipos a import() dinámico para que la home no baje three.js. En site/_headers agregá caché larga e immutable para /maquin4/vendor/*, versionando por querystring. Liberá también los materiales clonados al cambiar de equipo. Medí antes y después y reportame los KB.
```

## Accesibilidad y experiencia

| Problema | Arreglo |
| --- | --- |
| Pestañas sin `tabpanel` ni flechas de teclado | Patrón de pestañas accesible |
| El modal de planes no atrapa el foco ni cierra con Esc | `aria-modal`, foco y Esc |
| El panel entero se relee en cada clic con lector de pantalla | `aria-live` solo en un mensaje corto |
| No respeta "reducir movimiento" | `prefers-reduced-motion` en el despiece |
| Sin WebGL, la app se rompe | Aviso y versión sin 3D |
| Etiquetas 3D que se pisan (motor) | Separarlas o agruparlas por cercanía |
| Sin ayuda de gestos la primera vez | Aviso "arrastrá para girar, pellizcá para acercar" |

```prompt
Usá design:accessibility-review sobre site/maquin4/ y corregí: pestañas con tabpanel y flechas, modal de planes con aria-modal, foco atrapado y Esc, aria-live solo en un mensaje corto, prefers-reduced-motion, un solo h1 y aviso si no hay WebGL. Con frontend-design, evitá que se pisen las etiquetas 3D y sumá un aviso de gestos la primera vez.
```

## SEO

```prompt
Creá páginas estáticas /maquin4/bomba/, /maquin4/valvula/ y /maquin4/motor/ con título, descripción, imagen para compartir, ficha de piezas en HTML y un botón que abra el modo Explorar. Sumalas al sitemap y agregá preguntas frecuentes (FAQPage) a /simuladores/maquin4/. No agregues calificaciones sin reseñas reales.
```

## Pruebas

```prompt
Con engineering:testing-strategy armá pruebas para MAQUIN4: permisos con cobro activo (gratis, prueba usada, Pro, vencida), integridad de los 3 equipos y una prueba de punta a punta que recorra Armar en la bomba y verifique el puntaje. Que corran con npm test y en CI.
```

## Orden recomendado

1. Errores de contenido y quiz (credibilidad).
2. Refuerzo del cobro (ingresos).
3. PWA y rendimiento (instalación y Play Store).
4. Valor del Pro: anual, paquete, hoja de ruta, compartir.
5. Accesibilidad, SEO y pruebas.

> [!TIP]
> En Claude Code con ECC: `plan` para cada punto, `tdd` para el cobro y `code-review` antes del PR. Con GateGuard activo, Claude lee los equipos antes de tocarlos.

## Caché: subir la versión en cada cambio

El navegador guarda los archivos JS hasta 4 horas. En cada cambio de MAQUIN4 hay que subir **un solo número** en `site/maquin4/index.html`: el `?v=` de `app.js` y el de todas las entradas del import map, que hoy están en `v=6` (el próximo cambio, `v=7`). El import map pone la versión a cada módulo (paywall, membresía, equipos, etc.) sin tocar el código.

> [!WARN]
> Si se sube solo `app.js?v=` y no el import map, quien tenga módulos viejos en caché ve la página rota. Eso pasó el 07/12/2026 con `paywall.js`.

```prompt
Agregá a MAQUIN4 dos equipos más del catálogo: [códigos, por ejemplo BO-04 y BP-03], con el mismo nivel que la bomba de fractura (11 piezas en 3D, plan, ronda, escenario, LOTO sin pistas, diagnóstico y quiz balanceado). Sumalos a test/maquin4-contenido.test.js, subí la versión de app.js, probalos en el navegador y abrime el PR.
```
