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
5. Se **reemplaza** todo; no se combina. No se hace copia de un progreso anterior legible (el diálogo sugiere exportarlo antes). Si no se puede escribir, no cambia nada.

Con esto queda resuelto el pendiente del ADR 002: un archivo de otra versión se rechaza.

## Dónde están los botones

Al pie de la barra lateral, debajo del avance global (especificación 4 y 5.9). En pantallas angostas la barra todavía es un bloque arriba de la página y los botones van ahí; el menú desplegable es de M5. Sin JavaScript no se muestran.

## Limitaciones

- Probado solamente en Microsoft Edge 158 sin ventana.
- Si el contenido cambia, un intento viejo puede referirse a preguntas que ya no existen o a otro orden.
