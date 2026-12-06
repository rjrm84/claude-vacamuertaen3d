# Límites, seguridad y verificación

Claude es muy capaz, pero hay cosas que no hace, cosas que te confirma antes y datos que conviene verificar. Saberlo te ahorra frustración.

## Lo que Claude no hace

| No hace | Qué hacés vos |
| --- | --- |
| Escribir contraseñas, números de tarjeta o datos bancarios | Los cargás vos o tu gestor de contraseñas |
| Comprar, invertir o mover dinero sin que vos lo digas claramente | Confirmás monto y destinatario |
| Resolver captchas | Los resolvés vos |
| Aprobar permisos por vos | Tocás "Permitir" vos |
| Reproducir letras de canciones o copiar textos protegidos | Pedí un resumen o algo original |
| Dibujar personajes o logos de marcas ajenas | Pedí diseños originales |
| Hacer páginas que imiten a otra empresa | Usá tu propia marca |

## Lo que te confirma antes

- Enviar un correo o mensaje
- Publicar en redes o en la web
- Comprar algo
- Borrar archivos o datos
- Cambiar configuraciones de cuentas
- Hacer merge a producción (si se lo pediste así)

> [!TIP]
> En tus instrucciones del Proyecto ya está la regla "antes de publicar, enviar o cobrar, pedime confirmación". Mantenela.

## Verificar datos

Claude puede equivocarse, sobre todo con números, fechas y datos que cambian.

- Pedí **fuentes** para todo dato que vas a publicar: "citá la fuente oficial".
- Para producción de Vaca Muerta, RIGI y precios, pedí **búsqueda web actual**.
- Para física de los simuladores, pedí que **muestre el cálculo**.
- Usá la **segunda opinión** de otra IA para lo crítico ([Claude + Gemini + Grok](#/otras-ias)).

```prompt
Revisá este texto antes de publicarlo: verificá cada dato con fuentes actuales, marcá lo que no se pueda confirmar y chequeá que no nombre operadoras ni marcas comerciales. [pegar texto]
```

## Cuidar tu cuenta y tu código

- No subas claves, tokens ni contraseñas a GitHub.
- Revisá los PR antes de aprobar.
- Mantené el repo de la web privado.
- Esta guía está en un repo **público**: no pongas acá datos personales, precios internos ni estrategias que no quieras que vea la competencia.

```prompt
Revisá mis repos de GitHub y decime si hay claves, tokens o contraseñas subidas por error, y cómo sacarlas de forma segura.
```

## Regla de la marca

No nombrar operadoras ni modelos comerciales de equipos en el contenido. Usá nombres genéricos ("una operadora líder", "una bomba de fractura de alta potencia").
