# ADR 010: Plan de subtemas por unidad e índice tipo libro (M6)

- Estado: propuesta (falta la revisión del usuario)
- Fecha: 2026-12-03

## Contexto

Hasta M5 el portal solo conocía los subtemas **escritos**. Una persona que entra a una etapa no podía ver qué se va a estudiar ni en qué orden: faltaba un índice como el de un libro, con lo escrito y lo que viene.

## Decisión

Cada unidad declara en su `unidad.md` un `subtemasPlan`: la lista ordenada de **todos** sus subtemas, escritos o no. Cada elemento lleva `id`, `titulo`, `alcance` (una o dos frases), `nivel` (P, F o C), `minutos` (estimación hasta que se escribe) y `requiere` (ids de otros subtemas). El orden de la lista es el orden del índice. Es opcional: sin plan, la unidad muestra «Subtemas por definir».

Las cantidades («3 escritos de 9») **se calculan** de los datos; no se escriben a mano.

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

## Pantallas (partes B)

- **Unidad**: «Índice de la unidad» (lista ordenada) antes de las tarjetas de los subtemas escritos.
- **Etapa**: «Índice de la etapa»: cada unidad con su resumen y su índice.
- **/unidades y /roadmap**: resumen calculado «N subtemas: x escritos, y por escribir»; «Subtemas por definir» si no hay plan.
- **Subtema**: migas con la etapa, «Subtema n de N», requisitos con número y, al pie, Anterior y Siguiente (los por escribir se nombran sin enlace).
- **Barra lateral y menú del celular**: «Índice de etapas» plegable (`details`, funciona sin JavaScript) y el enlace «¿Cómo se organiza?».
- **Caja «Cómo está organizado»** en el roadmap: tres niveles con cajas HTML/CSS y flechas SVG decorativas.
- Cada estado se dice con texto («Escrito», «Por escribir»), nunca solo con símbolo o color; los por escribir llevan además borde punteado.

## Decisiones

- Una unidad `planificada` con plan se muestra solo en la página de su etapa; no tiene página propia hasta pasar a `parcial`.
- `check:site` exige que cada subtema del plan figure en el índice de su etapa y de su unidad, y que cada escrito tenga su enlace.

## Ajustes tras la revisión de M6

- **Numeración.** Los subtemas se numeran **de corrido en toda la etapa** (en E0, del 1 al 9: Terminal 1 a 5, Git 6 a 9), igual que `docs/referencia/e0-subtemas.md`. El orden lo da `orden` de cada unidad y el de su plan. El índice de la etapa y los «Requiere» usan siempre ese número (si el requisito es de otra etapa, lo precede el código de la etapa). La página de la unidad y el subtema agregan «n de N en esta unidad» (por ejemplo, «Subtema 7 de la etapa · 2 de 4 en esta unidad»); las migas del subtema llevan el número de la etapa. El número nunca se guarda: se calcula.
- **Textos provisorios.** Los subtemas por escribir llevan un título corto armado solo con palabras de la tabla de `e0-subtemas.md`, un `alcance` de una o dos frases tomado de esa tabla (sin repetir el título) y, aparte, `lectura` (campo opcional del plan, solo se muestra mientras el subtema no está escrito, como línea «Lectura prevista»). Se muestran marcados «Título y alcance provisorios.». No se agrega contenido que no esté en la tabla.
