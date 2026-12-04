# ADR 010: Plan de subtemas por unidad e índice tipo libro (M6)

- Estado: propuesta (falta la revisión del usuario)
- Fecha: 2026-12-03

## Contexto

Hasta M5 el portal solo conocía los subtemas **escritos**. Una persona que entra a una etapa no podía ver qué se va a estudiar ni en qué orden: faltaba un índice como el de un libro, con lo escrito y lo que viene.

## Decisión

Cada unidad declara en su `unidad.md` un `subtemasPlan`: la lista ordenada de **todos** sus subtemas, escritos o no. Cada elemento lleva `id`, `titulo`, `alcance` (una o dos frases), `nivel` (P, F o C), `minutos` (estimación hasta que se escribe) y `requiere` (ids de otros subtemas). El orden de la lista es el orden del índice. Es opcional: sin plan, la unidad muestra «Subtemas por definir».

Los cantidades («3 escritos de 9») **se calculan** de los datos; no se escriben a mano.

## Regla C16 (validador)

- (a) Todo subtema escrito figura en el plan de su unidad con el mismo id; una unidad con subtemas escritos y sin plan es error.
- (b) `requiere` apunta a ids de algún plan o de un subtema escrito, y nunca a sí mismo.
- (c) Si todas las unidades de una etapa tienen plan y `subtemasPlanificados` no es `null`, ese número es la suma de los planes.
- (d) Los ids del plan son `<unidad>-<nombre>` y no se repiten; el `orden` de un subtema escrito es su lugar en el plan (de 1 a N, sin saltos).
- (e) Si el título del plan no coincide con el del subtema escrito: aviso (el escrito es el real).

## Consecuencias

- Los títulos de subtemas aún no escritos son **provisionales** (salen de `docs/referencia/e0-subtemas.md`) y pueden cambiar al escribirlos.
- C12 sigue contando solo subtemas obligatorios; con plan completo, C16(c) es más estricta que «escritos ≤ planificados».
- El cálculo de avance (ADR 002) no cambia: los subtemas planificados no escritos no cuentan para el avance de la unidad hasta existir.
