# Conectores y apps

Los conectores le dan a Claude acceso a tus apps. En vez de abrir 10 pestañas, le pedís a Claude que traiga, cree o deje en borrador. Estos son los que tenés conectados y cómo sacarles jugo.

## Tus conectores

| Conector | Qué puede hacer Claude | Uso estrella |
| --- | --- | --- |
| **vidIQ** | Métricas de YouTube, TikTok, IG y otras; investigación de palabras clave; competidores; tendencias; generar videos, voces, miniaturas, títulos; programar publicaciones | Producción y análisis de los 5 videos semanales |
| **Canva** | Crear diseños, carruseles, editarlos, exportar, usar tu kit de marca | Carruseles de la Escuela y miniaturas |
| **GitHub** | Clonar tus repos, cambiar código en una rama, abrir PR | Mejoras de los simuladores y la web |
| **Cloudflare** | Ver Workers, bases D1, KV, buckets R2 y la documentación | Revisar la infraestructura de vacamuertaen3d.com |
| **Gmail** | Buscar y leer correos, crear borradores, etiquetar | Prospección del plan Institucional en borrador |
| **Google Calendar** | Ver y crear eventos, buscar horarios | Agendar grabaciones y llamadas con clientes |
| **Google Drive / Docs / Sheets / Slides** | Buscar, leer, crear y editar archivos | Leer tus planillas de ventas o métricas |
| **Navegador integrado** (app de escritorio) | Navegar y hacer clics en sitios con tu sesión | Configurar Meta Business Suite o revisar tu web |
| **Claude en Chrome** | Igual, en tu Chrome | Sitios donde ya estás logueado en Chrome |
| **Uso de la computadora** | Ver tu pantalla y usar apps de escritorio | Programas sin conector |

> [!INFO]
> **Novedades de diciembre 2026:** Claude ya puede **mandar archivos** a tus apps conectadas y **guardar archivos** que trae de ellas (por ejemplo, dejar el PDF del kit de medios en Drive); desde el 18/12 ya no es beta. Podés conectar **más de una cuenta** de Gmail, Calendar o Drive (beta), útil si separás la cuenta personal de la de la marca. Algunos plugins se pueden iniciar con tu cuenta de Claude (beta). Y el navegador en la nube de Claude puede guardar un inicio de sesión para reusarlo (beta) y pedirte PIN o claves de API en un formulario seguro en vez de en el chat.

> [!WARN]
> Claude siempre te pide confirmación antes de enviar un correo, publicar, comprar o cambiar una configuración. Para pagos, contraseñas y datos bancarios no actúa: esos pasos los hacés vos.

## vidIQ a fondo

vidIQ cobra créditos propios por generar videos, voces e imágenes. Pedí el costo antes.

```prompt
Con vidIQ traeme las métricas de los últimos 30 días de mis cuentas (YouTube, TikTok, Instagram): top 5 y peores 5 videos, retención, seguidores ganados. Compará con el mes anterior y decime qué repetir y qué dejar de hacer.
```

```prompt
Con vidIQ hacé investigación de palabras clave en español sobre Vaca Muerta, fractura, perforación y trabajo petrolero. Dame 20 títulos con alto potencial y poca competencia, y 10 ideas de Shorts.
```

```prompt
Generá con vidIQ el video de [tema] en 9:16, con voz en off de Francisco y el guion que armamos. Antes de generarlo, decime cuántos créditos cuesta.
```

```prompt
Buscá con vidIQ canales y cuentas parecidas a la mía (outliers y similares) y decime qué videos de ellos explotaron este mes y por qué.
```

## Canva

```prompt
Usá la skill carousel-writer y después Canva: armá un carrusel de 8 placas sobre [tema de la Escuela] con mi kit de marca (colores de la vaca fósil). Última placa con CTA a vacamuertaen3d.com/escuela. Exportalo en PNG.
```

```prompt
Hacé en Canva 3 versiones de miniatura para el video [título], probá cuál tiene más contraste y legibilidad en celular, y recomendame una.
```

## Gmail y Calendar

```prompt
Buscá en mi Gmail los correos de las últimas 2 semanas que tengan que ver con vacamuertaen3d (ventas, consultas, sponsors). Resumí qué está pendiente y dejá borradores de respuesta. No envíes nada.
```

```prompt
Agendá en mi Calendar bloques de 2 horas los martes para producción de videos y 1 hora los jueves para ventas, durante enero.
```

## GitHub y Cloudflare

```prompt
Clona el repo de la web, revisá la configuración de Cloudflare (Workers, D1, KV, R2) y decime si hay algo que haga lenta la página o ponga en riesgo los pagos. Proponé arreglos en una rama con PR.
```

## Drive y Sheets

```prompt
Buscá en Drive mi planilla de ventas de pases y calculá con código (no a ojo): ventas por mes, ticket promedio, producto y red de origen, y qué porcentaje del ingreso viene de cada canal. Señalá el canal con mejor ingreso por hora que le dedico ([horas por red]) y el que conviene cortar. Entregá el resultado como planilla de Claude con gráfico y guardá una copia en la misma carpeta de Drive.
```

```prompt
Kit de medios para sponsors, de punta a punta: traé de vidIQ mis métricas de los últimos 90 días (alcance, retención, seguidores por red, países y edades), armá el kit como doc de 4 páginas (quién soy, audiencia, casos, formatos y precios sugeridos con su justificación) y exportalo en PDF. Guardá el PDF en Drive, en la carpeta [carpeta], y dejá en Gmail 5 borradores a [tipo de empresa: herramientas, formación, seguridad industrial] con el PDF adjunto y un asunto distinto para cada uno. No envíes nada ni nombres operadoras.
```

## Conectores que podrías sumar

Los conectores se agregan y se quitan desde la página **Plugins** (claude.ai/plugins), junto con skills y plugins. Ojo: quitar un plugin no desconecta su conector; eso se hace aparte.

Preguntá: "¿Qué conectores existen para [Instagram / TikTok / WhatsApp / Mercado Pago / Stripe / Notion / Hotmart]?". Claude busca en el catálogo y te muestra los que se conectan con un clic.

```prompt
Buscá en el catálogo de conectores los que me sirvan para vender y medir vacamuertaen3d (pagos, CRM, email marketing, redes, analítica) y decime cuáles conectar primero.
```
