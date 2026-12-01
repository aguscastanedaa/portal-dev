# ADR 006: Cuestionario, historial e importación (M4)

- Estado: propuesta (falta la revisión del usuario)
- Fecha: 2026-12-01

## Contexto

La especificación fija la ruta del cuestionario, una pregunta por vez, la mezcla de opciones con una semilla guardada, la corrección sin vuelta atrás, la pantalla de resultado, el historial, y exportar e importar el progreso (secciones 4, 5.5, 5.7, 5.9 y C10). Lo que no define se resolvió con la opción más simple y se anota acá.

## Acceso

- Hay **un cuestionario por unidad** (`/unidades/<unidad>/cuestionario`). La especificación no define uno por subtema: desde la página de un subtema hay un enlace al de su unidad, que dice cuántas preguntas son de ese subtema. No filtra preguntas.
- La página existe para las unidades `parcial` y `escrita` con al menos una pregunta. `check:site` exige la página y los enlaces desde la unidad y sus subtemas.
- El enlace del subtema agrega `?desde=<subtema>`, que solo sirve para ofrecer "Volver al subtema" en el resultado. Un valor que no existe se ignora.

## El intento

- Empieza al abrir la página, sin pantalla de inicio. Las preguntas van **en el orden del archivo**; solo se mezclan las opciones.
- **Semilla:** entero de 32 bits al azar, uno por intento. El orden de cada pregunta sale de la semilla y su id (FNV-1a, mulberry32 y Fisher-Yates), así que se puede reproducir mientras la pregunta conserve las mismas opciones. Dos intentos pueden coincidir en el orden de alguna pregunta por azar.
- Se elige una opción y se confirma. Después las opciones quedan bloqueadas.
- La corrección muestra si acertó, la explicación y, si falló, el error de razonamiento **de la opción elegida**. También marca cuál era la correcta. Correcta e incorrecta se distinguen por texto, símbolo y borde, no solo por color.
- Se anuncia a lectores de pantalla, y el foco pasa al botón para seguir.
- Un intento a medias **no se guarda ni se retoma**: recargar o salir empieza otro. No se pide confirmación al salir.

## Resultado

Aciertos de total y, por cada falla: enunciado, respuesta dada, su error, la correcta, la explicación y un enlace al subtema. Botones "Repetir" y "Volver a la unidad" (y "Volver al subtema" si vino de uno).

## Sin JavaScript

Lista de preguntas con sus opciones en el orden del archivo. La respuesta correcta y la explicación están en un desplegable cerrado. No se muestran errores de opciones, porque no hay una elegida. Si el script falla, se vuelve a esta lista con un aviso.

Como el sitio es estático, las respuestas viajan en la página: quien mire el código fuente las ve. El cuestionario es solo repaso.

Los textos de las preguntas se muestran como texto plano (sin Markdown ni marcas `{{...}}`).

## Historial

- Cada intento terminado se agrega al historial de su unidad: `fecha`, `aciertos`, `total`, `semilla` y **`falladas`** (ids de las preguntas). `falladas` se agrega a lo que pide C10; ver ADR 002.
- Se ve en la tarjeta del cuestionario del detalle de unidad: mejor y último (5.5) y, en un desplegable, todos con fecha y resultado, del más nuevo al más viejo. Las falladas se guardan pero no se muestran en el historial.
- **Mejor:** mayor proporción de aciertos (la cantidad de preguntas puede cambiar); si empatan, el más nuevo. **Último:** el que se guardó último.
- Guardar no cambia el estado de ningún subtema. No hay límite de intentos.
- Si lo guardado está dañado, terminar un intento es un cambio hecho a propósito: se copia lo anterior y se escribe (ADR 002).

## Exportar

- Descarga `progreso-formacion-AAAA-MM-DD.json`: el documento completo, igual que se guarda.
- Si lo guardado no se puede leer, no se descarga nada (saldría vacío) y se explica. Si se lee en parte, se exporta lo legible y se avisa. Con el almacenamiento bloqueado se exporta lo hecho en esa página.

## Importar

1. Se valida **el archivo entero** antes de tocar nada. Se rechaza si: está vacío, no es JSON, no tiene `version`, es de otra versión, le falta `subtemas`, `cuestionarios` o `etapas`, algún grupo o registro no tiene la forma esperada, o pesa más de 5 MB. `diapositivas` puede faltar (archivos anteriores a M3).
2. Los registros con ids que no existen en el contenido se descartan y se cuentan (cada intento cuenta como un registro).
3. Los campos que el portal no usa se ignoran y se informan.
4. Un diálogo muestra cuántos registros de cada tipo hay ahora y cuántos trae el archivo, y pide confirmación. El foco empieza en "Cancelar".
5. Se **reemplaza** todo; no se combina. Antes se guarda una copia del progreso anterior (ver "Copia antes de importar"). Si no se puede escribir, no cambia nada.

Con esto queda resuelto el pendiente del ADR 002: un archivo de otra versión se rechaza.

## Copia antes de importar (M5)

Agregada en M5 (ADR 007); antes de eso la importación no guardaba copia de un progreso legible.

- **Una sola copia**, en otra clave de `localStorage`: `formacion.progreso.v1.copia`. Forma: `{ "version": 1, "fecha": "AAAA-MM-DD", "documento": { …progreso anterior… } }`. La `version` es la del progreso; la copia se lee con las mismas reglas que el progreso (`interpretarProgreso`), así que una copia dañada, de otra versión o con un registro mal formado se declara ilegible y no se usa.
- **Cuándo se copia:** al confirmar una importación, si lo guardado se lee entero (sin avisos) **y tiene al menos un registro**. Si no hay nada guardado o está vacío, la copia que ya existía no se toca (una copia vacía no pisa una útil). Si lo guardado está dañado o es parcial, sigue valiendo el respaldo de siempre (`formacion.progreso.v1.respaldo.<momento>`, ADR 002): no es una copia restaurable.
- **Orden de escritura:** primero la copia, después el progreso nuevo. Si falla la copia, no se escribe nada más. Si falla el progreso nuevo con la copia ya hecha, la copia es igual a lo que sigue guardado.
- **Sin lugar para la copia:** no cambia nada y el diálogo avisa, con la tabla de lo que se reemplaza, que seguir sin copia hace perder el progreso actual. Los botones son "Cancelar" (con el foco) y "Reemplazar sin copia"; solo ese último continúa. La copia que ya existía no se borra para hacer lugar. Si tampoco hay lugar para el progreso nuevo, "No se importó nada" y lo anterior queda intacto.
- **"Restaurar copia anterior":** botón junto a Exportar e Importar, visible solo si hay algo guardado en la clave de la copia (incluso si está dañada: así se puede explicar por qué no sirve). Muestra un diálogo con la fecha de la copia y la tabla "Ahora" contra "De la copia", con el foco en "Cancelar". Al confirmar reemplaza el progreso por la copia; si lo guardado estaba dañado, se respalda antes como siempre.
- **Restaurar no borra la copia:** se puede restaurar varias veces. Solo la reemplaza una nueva importación.
- **Decisión simple:** restaurar **no** guarda lo que había antes de restaurar (eso pisaría la copia y rompería "restaurar no la borra"). El diálogo lo dice y sugiere exportar antes. Una copia ilegible no se borra: queda hasta que una importación la reemplace.
- **Errores:** almacenamiento bloqueado → no se ve el botón y importar no puede escribir; lleno o con fallas → mensajes de arriba.

## Dónde están los botones

Al pie de la barra lateral, debajo del avance global (especificación 4 y 5.9). En pantallas angostas (hasta 768 px) están dentro del menú desplegable, que llegó en M5 (ADR 007). Sin JavaScript no se muestran.

## Limitaciones

- Probado solamente en Microsoft Edge 158 sin ventana.
- Si el contenido cambia, un intento viejo puede referirse a preguntas que ya no existen o a otro orden.
