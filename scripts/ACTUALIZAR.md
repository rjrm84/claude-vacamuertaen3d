# Cómo actualizar el tablero (una vez por día)

1. Reels y seguidores de Instagram: leer `/mnt/project-files/plan-ataque/medicion/vistas.csv` (se suma cada noche). Copiar a `data/reels.csv` todas las filas que no sean `perfil`. Las filas `perfil` dan `seguidores.instagram` y `seguidores.induscoreig` de esa fecha en `data/tablero.json`.
2. Si falta el dato de hoy de Instagram nuestro: `vidiq_instagram_my_account_analytics` sin rango (5 créditos).
3. Solo los lunes: `vidiq_channel_stats` (YouTube, canal UC1fGR058ED-gXzdjsdFNlGA, trae el detalle por día) y `vidiq_tiktok_profile` (vacamuertaen3d). 10 créditos.
4. Ventas: buscar en Gmail los avisos `from:avisos@vacamuertaen3d.com subject:Venta newer_than:3d`. Anotar fecha (hora argentina), producto y monto, sin repetir. Poner `"curso": true` si es un curso. **Nunca** copiar el comprador, su mail ni números de pago. Los días 1, sumar las ventas que estén en el mail mensual de ingresos y falten.
5. Solo los lunes: visitas. En Gmail, el mail «Tu semana» (`subject:"Tu semana" newer_than:3d`), leído con FULL_CONTENT, tabla «Por dónde pasó la gente». Sumar a `web.semanas` la fecha de cierre (el domingo) y las visitas por página. El contador arrancó el 29/12 a la tarde: la semana que cierra el 3/1 es parcial y va con `"etiqueta": "29/12 al 3/1 (parcial)"`, reemplazando la del 29/12. Desde la que cierra el 10/1 no lleva etiqueta. Ese mail trae nombres, mails y un link privado: **nada de eso** se copia.
6. Actualizar `actualizado` y `ventas_controladas_hasta`. Correr `python3 scripts/tablero.py`, poner `updated` en `docs.json`, commit y push a `main`.

Un dato que no se pueda leer queda como está, con su fecha. No se estima nada.
El repo es público: solo totales y datos de cuentas públicas. Nada de claves, mails ni datos de personas.
