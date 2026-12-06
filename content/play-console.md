# Google Play Console: tus simuladores como apps

Tenés cuenta en Play Console, así que podés publicar PetroK4, OILK4, MAQUIN4 o los otros simuladores como apps de Android. Es otro canal de ventas y de descubrimiento: la gente busca "simulador" en Play Store. Claude te ayuda a preparar la app, la ficha y los textos; la subida final y los pagos los confirmás vos.

## El camino más rápido: tu web como app (TWA)

Si el simulador funciona en el navegador, no hace falta reprogramarlo. Se "envuelve" la web en una app de Android con una herramienta oficial de Google llamada **Bubblewrap**, que arma una app que abre tu sitio como una *Trusted Web Activity*. Para eso la web tiene que ser una **PWA** (con `manifest` e íconos).

1. Que el simulador sea PWA: manifest, íconos, service worker.
2. Generar el proyecto Android con Bubblewrap a partir del manifest.
3. Crear la llave de firma y guardarla en un lugar seguro.
4. Construir el paquete (AAB).
5. Vincular la app con tu dominio (Digital Asset Links, un archivo `assetlinks.json` en la web).
6. Crear la app en Play Console, completar la ficha y subir el AAB a prueba.

```prompt
Revisá el repo de la web y decime qué le falta a [PetroK4 / OILK4 / MAQUIN4] para ser una PWA instalable (manifest, íconos, service worker, funcionamiento offline). Hacé los cambios en una rama con PR. Después preparame paso a paso cómo generar la app con Bubblewrap y el archivo assetlinks.json.
```

> [!WARN]
> **Cuentas personales nuevas:** si tu cuenta personal de Play Console se creó después del 13 de noviembre de 2023, Google exige una **prueba cerrada con al menos 12 testers durante 14 días seguidos** antes de poder publicar en producción. Las cuentas de organización (con número D-U-N-S) no tienen ese requisito. Conviene arrancar a juntar testers ya.

## Los 12 testers: usá tu comunidad

Tu audiencia es la solución: 12 testers salen de tu canal de WhatsApp o de tus seguidores.

```prompt
Armá una campaña para conseguir 20 testers de la app de [simulador] entre mis seguidores y el canal de WhatsApp: post para Instagram, mensaje para WhatsApp, formulario para pedir el Gmail, instrucciones claras de cómo unirse a la prueba cerrada y quedarse 14 días, y un premio (pase Pro gratis) para los que completen. Dejalo como borradores.
```

## La ficha de Play Store

```prompt
Escribí la ficha de Play Store de [simulador]: título (30 caracteres), descripción corta (80), descripción completa con palabras clave de búsqueda en español, categoría sugerida, y el texto de las 8 capturas de pantalla. Que destaque la física real y no nombre operadoras ni marcas de equipos.
```

```prompt
Diseñá en Canva el ícono, el gráfico destacado (1024x500) y 8 capturas con texto para la ficha de Play Store de [simulador], con mi estilo y el logo de la vaca fósil.
```

## Cobros dentro de la app

Si cobrás el pase dentro de la app de Android, Google puede exigir su sistema de facturación según el tipo de producto y la región. Revisá las reglas vigentes antes de decidir.

```prompt
Investigá en la documentación oficial de Google Play las reglas vigentes de facturación para una app que vende un pase mensual de un simulador educativo, en Argentina. Compará: cobrar con Google Play Billing, cobrar en la web y que la app solo abra la cuenta, o hacer la app gratis con funciones Pro. Recomendá una opción con números.
```

## Política, privacidad y contenido

```prompt
Preparame todo lo que pide Play Console para publicar [simulador]: política de privacidad (para publicar en vacamuertaen3d.com), formulario de seguridad de datos, clasificación de contenido, público objetivo y declaración de anuncios. Basate en lo que la app realmente hace con los datos según el código.
```

## Después de publicar

```prompt
Armá el plan de lanzamiento de la app de [simulador] en Play Store: reels de anuncio, pedido de reseñas a los testers, respuesta a reseñas, y métricas a mirar en Play Console las primeras 4 semanas.
```

> [!TIP]
> El navegador integrado puede abrir Play Console y leerte el estado de la app, los testers y las reseñas. Para subir archivos, aceptar políticas o pagar, te pide confirmación o lo hacés vos.
