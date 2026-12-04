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
- **Resumen:** la pantalla de resultado dice «Alcance: toda la unidad» o «Alcance: solo <título>»; el historial de la unidad agrega «· Toda la unidad» o «· Solo: <título>» a los intentos que lo tienen (con el id si el subtema ya no existe). «Mejor resultado» y «Último» mezclan alcances y por eso lo dicen.
- **Botones:** «Repetir» repite con el mismo alcance; «Cambiar el alcance» vuelve a la elección.
- **Sin JavaScript** se sigue viendo la lista completa de preguntas (la elección solo existe con el script). Si el script falla al empezar, vuelve a la lista con el aviso de siempre.
- **Accesibilidad:** grupos de opciones con `fieldset`/`legend`, se manejan con Tab y flechas, el foco pasa a la posición de la pregunta al empezar y al título de la elección al cambiar el alcance, y se anuncia («Cuestionario de … : N preguntas») en la región `aria-live`. Controles de al menos 44 px a 390, 768 y 1280 px.

## Consecuencias

- El cuestionario ya no arranca directamente en la primera pregunta: las pruebas de navegador usan `empezar()` (en `scripts/navegador/cdp.mjs`).
- «Mejor resultado» de un subtema suelto (3 de 3) puede superar al de toda la unidad. Se aceptó mostrarlos juntos con su alcance; separarlos queda como mejora.
- Pruebas: `tests/cuestionario-alcance.test.ts`, `tests/reglas-11-y-12.test.ts` y `scripts/navegador/probar-c4.mjs`.
