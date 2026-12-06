# Memoria

Claude guarda entre chats lo importante sobre vos y tu marca: quién sos, tus productos, decisiones y preferencias. La manejás hablando o desde Configuración > Your Claude.

## Comandos de memoria

| Querés… | Escribí |
| --- | --- |
| Ver qué sabe | "¿Qué recordás de mí y de vacamuertaen3d?" |
| Guardar algo | "Recordá que el pase Pro de OILK4 ahora cuesta USD [precio]" |
| Corregir | "Corregí en memoria: el precio del pase de MAQUIN4 es USD [precio]" |
| Borrar un dato | "Olvidá lo de [tema]" |
| Borrar un tema entero | "Borrá de tu memoria todo lo de [tema]" |
| Que no lo saque | "No menciones [tema] salvo que yo lo traiga" |
| Fijar una forma de trabajar | "De ahora en más, en todo lo de la marca, [regla]" |

> [!INFO]
> Lo que guardás a pedido se guarda en el momento. Además, Claude va archivando solo lo importante de cada charla. No hace falta que repitas datos que ya sabe.

## Ver y editar a mano

Configuración > **Your Claude** > **Manage** al lado de *Your memory*. La memoria se ordena por **temas**: abrís uno, lo editás con el lápiz o lo borrás. En Pro, Max y Ultra, Claude además repasa la memoria en segundo plano: une notas repetidas y pasa lo viejo a un apartado de historial (no inventa datos nuevos).

## Apagar, pausar o separar

- **Apagar la memoria del todo:** Claude no puede hacerlo solo. Se hace en Configuración > Your Claude, con *Generar memoria a partir de los chats*. También están **Pausar** y **Reiniciar** (reiniciar borra todo, incluida la memoria de los Proyectos).
- **Un chat sin memoria:** en el menú **+**, apagá *Memoria* antes del primer mensaje. El chat queda en tu historial.
- **Chat incógnito** (ícono del fantasma): no usa ni guarda memoria ni queda en el historial. Ideal para pruebas.
- **Memoria por Proyecto:** cada Proyecto tiene memoria propia y además usa la de tu cuenta. Para que quede totalmente separado, apagá *Usar memoria de la cuenta* en la página del Proyecto. Separalo si no querés que la marca se mezcle con tu trabajo en la empresa.
- **Temas sensibles** (salud, religión, política, etc.): no se guardan salvo que actives *Incluir temas sensibles en la memoria*.
- **Importar y exportar:** podés traer memorias de otras IA o exportar la de Claude (función experimental).

## Qué conviene guardar

- Precios y planes vigentes
- Nombres oficiales de productos (OILK4, no Flujo)
- Reglas de marca (no nombrar operadoras)
- Metas del trimestre
- Estilo de los videos que funcionan
- Decisiones tomadas ("usamos el perfil personal de Facebook para monetizar")

## Qué no guardar

Contraseñas, números de tarjeta, documentos de identidad o datos bancarios: Claude no los guarda y no deberías pegarlos en el chat.

## Higiene mensual

```prompt
Mostrame todo lo que tenés guardado sobre vacamuertaen3d y marcame lo que parezca viejo o contradictorio. Proponé la versión correcta y, cuando te diga OK, actualizalo.
```

```prompt
Recordá estas decisiones del mes: [lista]. Y olvidá: [lista].
```
