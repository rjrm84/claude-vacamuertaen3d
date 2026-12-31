# Cosas nuevas que podés hacer

Ideas que salen de la auditoría y de lo que ya tenés construido. Están ordenadas de más rápidas a más ambiciosas, cada una con su prompt para arrancar. La mayoría reutiliza piezas que ya existen en tus repos.

> [!INFO]
> Los temas de investigación están en [Papers 2027: uno por mes](#/papers).

## Esta semana (rápidas)

| Idea | Por qué | Esfuerzo |
| --- | --- | --- |
| Conectar AutoDM para Instagram | Comentario → DM con la guía, automático | 15 minutos |
| Cloudflare Web Analytics | Saber qué vende | 1 hora con Claude |
| Botón "Agregar a LinkedIn" en certificados | Cada alumno te hace publicidad | 1 PR |
| Informe mensual de empleo con los datos de Laburito | Nota, carrusel y prensa gratis cada mes | 1 prompt al mes |
| Reto del día por enlace | Link nuevo para la bio todos los días | 1 PR |

```prompt
Con los datos que junta Laburito, armá el "Informe de empleo en Vaca Muerta – [mes]": cantidad de avisos, rubros que más buscan, tendencia contra el mes anterior. Entregalo como nota para la web, carrusel de 8 placas en Canva y guion de reel de 30 s.
```

## Este mes (medianas)

### Tutor con IA dentro de los simuladores
Un botón "Preguntale al ingeniero" que explique lo que está pasando en la simulación. Sinestesia ya tiene el patrón: un Worker que guarda la clave de IA y da una cuota gratis por día. Es un diferencial enorme y una razón más para pagar Pro.

```prompt
Diseñá con product-management:write-spec un tutor con IA dentro de PETROK4: botón "Preguntale al ingeniero" que recibe el estado de la simulación y explica qué pasa y qué hacer, con [3] preguntas gratis por día y más con Pro. Reutilizá el enfoque del Worker de IA de sinestesia (clave en el servidor, cuota diaria, tope global de gasto). Después implementalo con PR.
```

### Grabar clips desde el simulador
```prompt
Usando el grabador vertical de sinestesia, agregá a los tres simuladores un botón "Grabar 15 s" con marca de agua de vacamuertaen3d y pantalla final con link. Cada jugador que comparta es publicidad gratis.
```

### Newsletter "Vaca Muerta en 5 minutos"
```prompt
Diseñá una newsletter semanal "Vaca Muerta en 5 minutos": noticias (con Grok para lo de X), un dato del panel, un aviso destacado de Laburito y una oferta de los simuladores. Plantilla, proveedor recomendado y la primera edición escrita.
```

### Paquete institucional completo
```prompt
Armá con proposal-builder la oferta "Aula completa" para institutos técnicos: los 3 simuladores, Aula docente, exámenes, certificados y exportación para Moodle, por [precio] al año. Presentación de 10 slides, propuesta en doc y lista de 30 institutos de Neuquén, Río Negro y Mendoza con correos en borrador.
```

## Este trimestre (grandes)

### Apps en Google Play
PETROK4 primero (ya hay plantilla), después OILK4 y MAQUIN4. Ver [Play Console](#/play-console).

### Escuela paga con certificado
Las rutas de la Escuela, el banco de preguntas y el Aula ya existen: falta empaquetarlas como curso.

### Llegar a Brasil y al resto de Latinoamérica
La web y los simuladores están solo en español. El shale y la capacitación petrolera tienen mercado en Brasil y en otros países de la región.

```prompt
Evaluá si conviene traducir vacamuertaen3d y PETROK4 al portugués y al inglés: tamaño de mercado, competencia, costo de traducir (con Claude) y de mantener. Si conviene, proponé cómo agregar idiomas al sitio sin duplicar páginas y empezá por la home y el paywall.
```

### Escenarios a pedido para empresas
El constructor de ductos muestra el camino: que una empresa arme su propio escenario y lo use para capacitar.

```prompt
Diseñá un producto B2B "escenario a medida": una empresa de servicios pide un escenario de PETROK4 u OILK4 con sus condiciones (sin datos confidenciales) y lo usa en su Aula. Precio, proceso de venta, contrato modelo y la función del simulador que hace falta.
```

### API de datos de Vaca Muerta
```prompt
Evaluá ofrecer una API paga con los datos del panel de Vaca Muerta (producción, pozos, empleo) para consultoras y medios. Qué datos son propios y cuáles públicos, precio, y cómo hacerla en un Worker con claves y límites.
```

## Formatos de contenido que nadie hace

| Formato | Idea |
| --- | --- |
| "La música del pozo" | Sonificar presión y caudal del simulador con el motor de sinestesia |
| Reto en vivo | Live mensual jugando el reto con los seguidores |
| "Simulá mi pregunta" | El seguidor pide un escenario y lo resolvés en el simulador |
| Antes y después | Un error de operación y cómo se corrige, en el simulador |
| Documental corto | Del pozo al puerto en 10 capítulos (del libro) |

```prompt
De estos formatos [lista], elegí los 2 con más potencial viral para mi cuenta, escribí 3 guiones de cada uno y decime cómo grabarlos con el simulador y la voz de Francisco.
```

## Cómo elegir

```prompt
De la página "Cosas nuevas" de mi guía, ordená las ideas por plata esperada en 90 días contra esfuerzo, con mis números actuales. Recomendá las 3 primeras y armá el plan semana por semana.
```
