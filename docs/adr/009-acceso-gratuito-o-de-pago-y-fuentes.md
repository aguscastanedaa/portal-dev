# ADR 009: Acceso gratuito o de pago y criterios para sumar fuentes (R1)

- Estado: propuesta (falta la revisión del usuario)
- Fecha: 2026-12-03

## Contexto

Algunas fuentes son cursos pagos (por ejemplo el de Hussein Nasser en Udemy). El usuario pidió ver claramente cuáles son de pago, que una lectura obligatoria nunca lo sea, y sumar fuentes gratuitas y de calidad (prioridad E0 y E1).

## Campo `acceso`

- `acceso` (obligatorio): `gratuito`, `pago` o `no-verificado`. Es lo que se **vio al abrir la fuente** el día de `verificadoEn`: sin pago ni tarjeta es `gratuito`; si exige pago es `pago`; si no se pudo abrir o la página no lo aclara, `no-verificado`.
- `accesoNota` (opcional): texto comprobado y con fecha («gratis con registro», «se lee sin pago ni registro»). Si el dato lo confirmó el usuario y no se pudo ver en la página, la nota lo dice.
- **`costo` se conserva** (viene del documento de origen y está en la especificación) pero ya **no se muestra**: la ficha muestra `acceso`. Para que no se contradigan, la regla C15 marca error si `costo: gratis` con `acceso: pago`, o `costo: pago` con `acceso: gratuito`. `mixto` y `acceso: no-verificado` no contradicen.
- Un acceso `gratuito` no se supone de memoria: se declara solo con la fuente abierta y leída ese día.

## Regla C15 (validador)

- Error: una referencia **obligatoria** a un recurso `pago` o `no-verificado` en cuanto a acceso.
- Válido: una referencia **opcional** a un recurso de pago (sale marcada) o con acceso sin verificar.
- Error: `costo` contradice a `acceso` (ver arriba).
- Falta de `acceso`: error de esquema («Falta el campo obligatorio "acceso"»).

## Insignias

«Gratis», «De pago» y «Acceso sin verificar»: ícono SVG propio (`aria-hidden`: candado abierto, moneda con $, círculo con ?) más texto; nunca solo color. Los colores son pares que ya existían en la paleta (la paleta no cambió) y quedaron en `check:contrast` (7,17 : 1; 6,49 : 1; 7,75 : 1). «Acceso sin verificar» lleva además borde punteado. Aparecen en las filas de /bibliografia, la ficha (con la nota), las referencias `{{ref}}` (entre el enlace a la ficha y «Abrir la fuente»), la lista de lectura del subtema, el detalle de unidad y las fuentes del glosario. Sin JavaScript se ven igual. Para lectores de pantalla el texto es «Acceso: Gratis» o «Acceso: De pago»; «Acceso sin verificar» no repite «Acceso:».

## Filtro «Solo gratuitos»

Botón con `aria-pressed` junto a los de tipo; se combina con ellos (los dos deben cumplirse). Deja solo `acceso: gratuito` (un recurso sin verificar **no** cuenta como gratuito). Anuncia la cantidad en una región `role="status"` («22 recursos, solo gratuitos»). Sin JavaScript el grupo de filtros sigue oculto y la lista completa se ve con sus insignias.

## Criterios para incluir una fuente nueva

1. Acceso gratuito verificado el día que se agrega, sin pago.
2. Autor o institución identificable.
3. Contenido relevante a una unidad planificada.
4. Calidad: precisión técnica, claridad y vigencia; se anota la fecha de actualización solo si la fuente la dice.

Se completan todos los campos con lo que se ve; lo que no se leyó no se declara como cubierto (`verificacion: parcial`); la licencia solo si la fuente la declara. Un video se cita por su título exacto, y los tramos con minutos solo si se vieron. Los videos de YouTube se midieron (título original, duración, fecha) con el reproductor; YouTube traduce los títulos al idioma del navegador, por lo que se usó el título original del canal.

## Cómo se comprueba una fuente

Descarga simple; si el sitio responde 403, Edge sin ventana. Udemy y Cloudflare mostraron la verificación contra bots de Cloudflare aun así; su acceso lo confirmó el usuario.

## Límites

La regla vale para los subtemas que se escriban desde ahora; los tres existentes ya cumplían (todas sus lecturas obligatorias son gratuitas). Los recursos nuevos quedan en el catálogo sin referencias hasta que el usuario decida cuáles se usan.
