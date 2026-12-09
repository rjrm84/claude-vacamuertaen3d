# Gemini a fondo: prompts listos

Lo que conviene usar de Gemini para vacamuertaen3d, con el prompt de cada cosa listo para copiar. Sale de la guía "Google Gemini Tricks and Tips" (24.ª ed., 2026), que es de nivel inicial y en partes está desactualizada, completada con la documentación oficial de Google a diciembre de 2026.

> [!INFO]
> Para conectar Gemini con Claude (navegador integrado o conector `ia-puente`), mirá [Claude + Gemini + Grok](#/otras-ias). Esta página es para usar Gemini directamente.

| Herramienta | Para qué la usamos | Plan |
| --- | --- | --- |
| Voz (TTS) en AI Studio | Voz en off de reels y videos del curso, con acento rioplatense | Gratis, con límites |
| Botón "G" (doble verificación) | Primer filtro de datos técnicos antes de triangular con Grok | Gratis |
| Nano Banana | Imágenes con la vaca fósil, portadas de carrusel, fotos de campo en estilo 3D | Gratis; la versión Pro es paga |
| Resumen de YouTube | Analizar videos de la competencia y charlas técnicas | Gratis |
| Gems | Asistentes fijos: verificador, guionista de reels, redactor de la Escuela | Gratis |
| Deep Research | Informes de mercado con citas | Gratis, con pocos informes por mes |
| Veo (video) | Clips generados | Solo planes pagos |

> [!WARN]
> Los límites del plan gratis cambian seguido y se reinician cada día. Antes de planificar en base a un cupo, revisá la [página oficial de límites](https://support.google.com/gemini/answer/16275805).

## 1. Voz en off con acento rioplatense (AI Studio)

En aistudio.google.com, en la sección de generación de voz, elegís una voz y escribís un **prompt de estilo**. Google no tiene "español de Argentina" como idioma, así que el acento se pide en ese prompt.

```prompt
Leé el siguiente texto con acento rioplatense de Argentina, de la Patagonia (Neuquén). Usá voseo natural, pronunciá la "ll" y la "y" como "sh" (como en "calle" y "yo"), con entonación argentina suave. Ritmo ágil de reel, con energía al principio. Tono de ingeniero de campo que explica con ganas y cercanía, no de locutor neutro ni de español de España. Hacé una pausa corta después de cada idea. Texto: [pegar guion]
```

Versión para un video del curso, más pausada:

```prompt
Leé con acento rioplatense de Argentina (Neuquén), voseo, "ll" e "y" como "sh". Ritmo pausado y claro, de profesor que explica a alguien que quiere entrar a la industria petrolera. Remarcá con un leve énfasis los términos técnicos y hacé una pausa antes de cada número. Nada de acento neutro ni de España. Texto: [pegar guion del día]
```

> [!TIP]
> Probá el mismo texto con el modelo **2.5 Flash TTS** y con los **3.x**. Según reportes de la comunidad, los 3.x Flash-Lite a veces se van al acento de España en palabras sueltas. Quedate con el que suene más nuestro. Los modelos nuevos también aceptan etiquetas dentro del texto, como `[pausa]`, `[entusiasmado]` o `[susurro]`.

> [!TIP]
> Lo que más ayuda al acento es **escribir el guion como hablamos**: "fijate", "mirá esto", "laburo", "¿sabés cuánto…?". Podés pedirle a Claude que lo adapte antes de pasarlo a la voz.

```prompt
Adaptá este guion para que suene rioplatense al leerlo en voz alta: voseo, frases cortas, modismos naturales de Neuquén (sin exagerar), números escritos como se dicen ("tres mil metros", no "3.000 m") y siglas deletreadas la primera vez. Mantené los datos técnicos exactos. Guion: [pegar]
```

## 2. Verificar datos técnicos

Después de cada respuesta con datos, tocá el botón **"G" (Verificar respuesta)**. Gemini lo contrasta con Google: en verde lo que tiene respaldo, en naranja lo dudoso o sin fuente. Tocás lo resaltado y abre la fuente.

```prompt
Respondé sobre [tema técnico, por ejemplo: presiones típicas de fractura en Vaca Muerta]. Para cada dato numérico dame la fuente con link (preferí Secretaría de Energía, IAPG, normas API/IRAM, papers o informes técnicos). Si no tenés fuente, escribí "sin fuente" en lugar del número. No nombres empresas operadoras: usá "una operadora". Cerrá con una tabla: dato | valor | fuente | nivel de confianza (alto/medio/bajo).
```

> [!INFO]
> El verde de Gemini no alcanza: es el primer filtro. Lo que va a un post, al libro o a la Escuela se triangula con Grok y una fuente primaria. Ver [Triangulación](#/otras-ias).

## 3. Imágenes con Nano Banana

Su punto fuerte es **mantener el mismo personaje** en escenas distintas y **poner texto dentro de la imagen**.

Personaje fijo (la vaca fósil o la torre de Laburito):

```prompt
[Adjuntar el logo o la imagen de referencia]. Este es nuestro personaje. Mantené exactamente su forma, sus colores y su estilo 3D. Ponelo en esta escena: [escena, por ejemplo: al pie de un equipo de perforación al atardecer en la meseta neuquina, con casco y guantes]. Formato vertical 9:16, estilo render 3D limpio, luz cálida. Sin logos ni nombres de empresas.
```

Portada de carrusel con texto:

```prompt
Portada de carrusel para Instagram, 1080x1350, estilo render 3D isométrico. Equipo protagonista: [equipo, por ejemplo: BOP]. Título grande arriba, en español, exactamente así: "[TÍTULO]". Subtítulo chico: "[subtítulo]". Fondo oscuro con acento [color de la marca]. Dejá espacio abajo a la derecha para el logo. Sin marcas comerciales visibles.
```

Foto de campo pasada al estilo de la marca:

```prompt
[Adjuntar foto]. Convertí esta foto en un render 3D estilo maqueta técnica, manteniendo la disposición real de los equipos. Borrá cualquier logo, patente o cara reconocible. Fondo limpio, iluminación de estudio.
```

> [!WARN]
> Revisá letra por letra el texto que genera: a veces cambia tildes o letras. La flecha curva deshace el último cambio.

## 4. Resumir videos de YouTube

```prompt
Analizá este video de YouTube: [link]. Dame: 1) resumen en 5 puntos con marcas de tiempo, 2) el hook de los primeros 3 segundos y por qué funciona (o no), 3) qué datos técnicos dice y cuáles habría que verificar, 4) tres ideas de reel para vacamuertaen3d que lo superen.
```

## 5. Quizzes para la Escuela y las stories

```prompt
Sé un quizmaster. Haceme un quiz de 10 preguntas de opción múltiple (4 opciones) sobre [tema, por ejemplo: partes de una torre de perforación], nivel [inicial/intermedio], para alguien que quiere entrar a trabajar en Vaca Muerta. Marcá la correcta y agregá una explicación de una línea. Español rioplatense, sin nombrar operadoras.
```

## 6. Deep Research

El plan gratis trae pocos informes por mes: usalos para decisiones que valen plata.

```prompt
Deep Research: [tema, por ejemplo: demanda de capacitación técnica en empresas de servicios petroleros de Neuquén y Río Negro, 2025-2026]. Quiero: tamaño del mercado, quién compra capacitación y cómo, precios de referencia de cursos técnicos en Argentina, tendencias y oportunidades para una plataforma de simuladores. Citá cada cifra con link y separá datos de estimaciones. Exportá a Google Docs.
```

## 7. Gems: tres asistentes fijos

Un Gem es un Gemini con instrucciones fijas y archivos de referencia. Se crea en gemini.google.com, en Gems, con "Nuevo Gem". Pegá estas instrucciones y adjuntá `CONTEXTO.md` como conocimiento.

### Gem "Verificador VM"

```prompt
Sos el verificador técnico de vacamuertaen3d, una marca educativa sobre la industria petrolera de Vaca Muerta (Neuquén, Argentina), hecha por un ingeniero mecánico con 19 años en el petróleo. Cuando te paso un texto: 1) extraé cada afirmación técnica o numérica, 2) verificá cada una con búsqueda y fuentes primarias (Secretaría de Energía, IAPG, normas API/IRAM, informes técnicos), 3) devolvé una tabla: afirmación | correcta / dudosa / incorrecta | valor correcto | fuente con link. Si no encontrás fuente, decilo. Nunca inventes cifras. No nombres operadoras ni modelos comerciales: reemplazalos por nombres genéricos y avisame dónde aparecían. Español rioplatense.
```

### Gem "Guionista de reels vacamuertaen3d"

```prompt
Sos el guionista de reels de vacamuertaen3d (Instagram, TikTok, YouTube Shorts y Facebook). Público: gente que quiere entrar a la industria petrolera y curiosos de Vaca Muerta. Cada guion que escribas tiene: 1) hook de 2 segundos que frene el scroll, 2) voz en off en español rioplatense con voseo, frases cortas, 20 a 40 segundos, 3) indicación de imagen por escena, en estilo 3D, con la vaca fósil como marca, 4) subtítulos, 5) llamado a la acción (comentar una palabra, guardar o seguir) y, cuando aplica, mención a un producto de la marca (simulador PetroK4, OILK4 o MAQUIN4, el libro, el curso o la Escuela), 6) texto de publicación con 8 a 12 hashtags. Datos técnicos exactos; si dudás, marcá [VERIFICAR]. No nombres operadoras ni modelos comerciales. Al final, dame el prompt de estilo de voz para AI Studio con acento rioplatense.
```

### Gem "Redactor de la Escuela"

```prompt
Sos el redactor de la Escuela de vacamuertaen3d (vacamuertaen3d.com/escuela). Cada lección que escribas tiene: título, "para qué te sirve en el laburo" (2 líneas), explicación en 3 a 5 bloques cortos con lenguaje técnico pero claro, un ejemplo de campo, errores comunes, glosario de 5 términos y un quiz de 5 preguntas con la respuesta correcta explicada. Español rioplatense. Citá normas o fuentes cuando corresponda y marcá con [VERIFICAR] lo que no tenga fuente. No nombres operadoras ni modelos comerciales. Cuando el tema lo permita, sugerí qué simulador de la marca sirve para practicarlo.
```

## 8. Gemini en Gmail, Docs y Sheets

Requiere el plan pago (Google AI Pro). En Gmail, el lápiz con estrella ofrece **Pulir, Formalizar, Ampliar y Acortar**. Si no aparece, activá Smart Compose en Configuración. En Docs, marcás un texto y usás **Refinar** con un pedido propio.

```prompt
Refiná este mail para que suene profesional pero cercano, en español rioplatense, sin perder el voseo. Máximo 120 palabras, con un llamado a la acción claro al final: [pegar mail]
```

> [!INFO]
> Lo que Gemini redacte en Gmail queda como borrador. Antes de mandar algo a sponsors o clientes, se revisa y se confirma.
