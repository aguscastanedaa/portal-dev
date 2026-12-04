# ADR 011: Cantidad de preguntas por unidad y cuestionario por subtema (C4, parte A)

- Estado: propuesta (falta la revisión del usuario)
- Fecha: 2026-12-04
- Cambia: la regla C4 de `docs/referencia/ESPECIFICACION_v1.1.md` (sección 7). La especificación no se tocó: queda para el usuario actualizarla.

## Contexto

La regla C4 pedía de 8 a 12 preguntas por unidad `escrita` y al menos 1 por subtema. Con 9 subtemas en E0 (y unidades de 5) 12 preguntas no alcanzan para tres de razonamiento por subtema, y una sola pregunta por subtema no permite repasar un subtema aislado.

## Decisión 1: cantidad de preguntas (A3)

- Unidad `escrita`: **mínimo 8** y **máximo `max(12, 3 × subtemas escritos de la unidad)`**. Con 1 a 4 subtemas el máximo sigue siendo 12; con 5, 15.
- **Cada subtema escrito tiene al menos 3 preguntas asociadas.** Es un error en unidades `escrita` y también en `parcial` (como las demás reglas de C4, salvo la del 40 %). La regla R4 («al menos 1 pregunta») sigue vigente; la de 3 la incluye.
- La regla del 40 % de la correcta más larga no cambia: error en `escrita`, aviso en `parcial`.
- Implementación: `maximoDePreguntas()` y `PREGUNTAS_POR_SUBTEMA` en `scripts/validador/reglas.ts` (regla R11). El mensaje de error dice el máximo y de dónde sale.
- «Subtemas escritos de la unidad» son los que existen en su carpeta (los opcionales también cuentan: tienen sus preguntas).

## Decisión 2: elegir el alcance del cuestionario (A4)

- Al abrir el cuestionario de una unidad, antes de la primera pregunta, la persona elige **«Toda la unidad»** (marcada de entrada) o **«Solo un subtema»**, con la lista de los subtemas que tienen preguntas y la cantidad de cada uno. Con un solo subtema con preguntas, «Solo un subtema» aparece deshabilitada y lo dice.
- Las preguntas ya tenían el campo `subtema` en los datos: no hubo migración de contenido.
- **Historial:** cada intento guarda `alcance`: `unidad` o `subtema:<id>`. Es **opcional** en el documento de progreso: los intentos anteriores no lo tienen, siguen siendo válidos y se leen como «toda la unidad» sin cambiar su texto. `total` es la cantidad de preguntas de ese alcance. Un `alcance` mal formado descarta ese intento (como cualquier otro campo inválido) y se cuenta como descartado. La importación y exportación lo reconocen y no lo informan como campo de más. La versión del documento (`formacion.progreso.v1`) no cambia.
- **Resumen:** la pantalla de resultado dice «Alcance: toda la unidad» o «Alcance: solo <título>»; el historial de la unidad agrega «· Toda la unidad» o «· Solo: <título>» a los intentos que lo tienen (con el id si el subtema ya no existe). «Último» puede ser de cualquier alcance y por eso lo dice. «Mejor resultado» se muestra por separado para cada alcance (ver la Decisión 3).
- **Botones:** «Repetir» repite con el mismo alcance; «Cambiar el alcance» vuelve a la elección.
- **Sin JavaScript** se sigue viendo la lista completa de preguntas (la elección solo existe con el script). Si el script falla al empezar, vuelve a la lista con el aviso de siempre.
- **Accesibilidad:** grupos de opciones con `fieldset`/`legend`, se manejan con Tab y flechas, el foco pasa a la posición de la pregunta al empezar y al título de la elección al cambiar el alcance, y se anuncia («Cuestionario de … : N preguntas») en la región `aria-live`. Controles de al menos 44 px a 390, 768 y 1280 px.

## Decisión 3: mejor resultado por alcance (C5, parte A)

- Un 3 de 3 de un subtema suelto superaba al mejor de toda la unidad y lo tapaba. Ahora el «mejor resultado» se calcula **por alcance**: se muestra «Mejor resultado, por alcance» con un renglón para «Toda la unidad» (siempre primero) y uno por cada subtema que tenga intentos, en el orden de los subtemas de la unidad. Cada renglón dice su alcance: «Toda la unidad — 12 de 15 aciertos (80 %) · 03/12/2026» o «Solo: <título> — 3 de 3 aciertos (100 %) · 02/12/2026». Un alcance sin intentos no aparece.
- El criterio de «mejor» no cambia (mayor proporción de aciertos; si empatan, el más nuevo) y se aplica dentro de cada alcance.
- **Migración:** ninguna. No cambia el documento ni la versión (`formacion.progreso.v1`): el alcance ya estaba en cada intento y es opcional. Los intentos guardados sin `alcance` (versiones anteriores, o importados de un archivo anterior) cuentan como «toda la unidad» al calcular el mejor, y su texto en el historial sigue sin cambiar. Un subtema que ya no existe en la unidad se muestra al final con su id.
- Implementación: `alcanceDeIntento` y `mejoresPorAlcance` en `src/lib/progreso/derivar.ts`; `textoDeMejor` en `src/lib/progreso/textos.ts`; la tarjeta de la unidad (`[data-mejores]`) y `src/scripts/progreso.ts`. Pruebas: `tests/cuestionario-alcance.test.ts`, `scripts/navegador/probar-c4.mjs`, `probar-m4b.mjs` y `probar-m4c.mjs`.

## Consecuencias

- El cuestionario ya no arranca directamente en la primera pregunta: las pruebas de navegador usan `empezar()` (en `scripts/navegador/cdp.mjs`).
- El «mejor resultado» ya no mezcla alcances: se calcula y se muestra aparte para toda la unidad y para cada subtema (Decisión 3, C5).
- Pruebas: `tests/cuestionario-alcance.test.ts`, `tests/reglas-11-y-12.test.ts` y `scripts/navegador/probar-c4.mjs`.
