# ADR 004: Unidades y subtema (M2)

- Estado: aceptada (M2 aprobado), con los ajustes de M2.1. La vista provisoria se reemplazó en M3 (ADR 005)
- Fecha: 2026-11-30

## Contexto

M2 fija cómo se recorre y se lee el contenido: listado de unidades, detalle de unidad y página de subtema (ESPECIFICACION 5.4 a 5.6). El visor de presentaciones es de M3 y el cuestionario de M4. Vale lo decidido en el ADR 003.

## Rutas

| Ruta | Se genera para |
|---|---|
| `/unidades` | Siempre |
| `/unidades/<unidad>` | Unidades `parcial` y `escrita` |
| `/unidades/<unidad>/<subtema>` | Sus subtemas (el segmento es el id completo) |

Una unidad `planificada` no tiene páginas ni enlaces, aunque tenga archivos de subtemas.

## Listado de unidades

Lista (no tabla) con el aspecto de la maqueta; toda la fila es el enlace. La flecha aparece solo en las filas que llevan a algún lado.

## Estado de las unidades `parcial` (M2.1)

En el listado, en la página de etapa y en el detalle se muestra "En construcción · <estado de lo escrito>" (reglas en el ADR 002). Es un solo texto, que arma `rotuloDeUnidad` tanto al compilar como en el navegador.

## Detalle de unidad

- Una tarjeta por subtema, según `orden`. Muestra además la marca "Opcional", que explica por qué un subtema no cuenta para el avance.
- Cada referencia: obligatoria u opcional, recurso (enlace a su ficha) y parte exacta. Con `parteTipo: completo` dice "Recurso completo".
- La tarjeta del cuestionario enlaza a su página y muestra el historial (M4, [ADR 006](006-cuestionario-y-progreso-portatil.md)). En M2 figuraba deshabilitada.

## Página de subtema

- Las pestañas son enlaces a otras páginas, dentro de un `nav`, con `aria-current`; no es un control `tablist`.
- "Requiere" lista los subtemas previos con su estado; si son de otra unidad, la nombra.
- Orden de lectura: pestañas, requisitos, presentación, consignas, estado y, en la columna derecha, bibliografía y estado. En pantallas angostas la columna derecha queda al final.
- El estado es un grupo de 3 botones de opción; se guarda al elegir. "No iniciado" borra el registro.
- (M2.1) El selector está dos veces: debajo de las consignas ("Estado del subtema") y en la columna lateral ("Estado"). Es el mismo componente (`SelectorDeEstado.astro`); cada copia tiene su propio grupo de opciones y ambas leen y escriben el mismo registro del progreso. Sin script, las dos se ocultan.
- El texto debajo de los metadatos de `subtema.md` no se muestra.

## Presentación

M2 la mostraba entera, en una vista provisoria. Desde M3 hay un visor: ver el [ADR 005](005-visor.md). Sigue valiendo:

- Usa el analizador del validador, así que lo que se ve coincide con lo que se valida.
- En el detalle de unidad, `{{t:id}}` y `{{ref:id}}` se ven como texto simple (sus símbolos no se interpretan como formato). Dentro de código quedan literales.
- Los títulos se bajan de nivel para que la página tenga un solo `h1`; los `id` llevan el número de diapositiva para no repetirse.
- Bloques de código y tablas se desplazan en horizontal y reciben el foco del teclado.

## Sin coloreado de código

El procesador colorea el código por defecto con un tema oscuro cuyo color de comentarios no llega a contraste AA. Se desactivó (`markdown.syntaxHighlight: false` y la misma opción al convertir fragmentos). M3 no lo volvió a activar.

## Datos ficticios

`tests/datos/portal-ficticio/` tiene contenido inventado. `npm run demo` lo copia junto con el código a una carpeta temporal, fuera del repositorio, lo compila y lo sirve en el puerto 4330 (otra dirección, así que su progreso no se mezcla con el real). La copia usa las dependencias del repositorio mediante un enlace `node_modules`; por eso se borra con `npm run demo:borrar`, que quita primero el enlace y se niega a borrar carpetas que no haya creado.

Las pruebas de `tests/html/` compilan esa copia y revisan el HTML.

## Limitaciones que siguen

- Las definiciones de enlaces de Markdown (`[texto][nombre]`) solo valen dentro de su diapositiva.
- Imágenes dentro de presentaciones: sin soporte (las rutas relativas no se procesan).
- En el cuerpo de las etapas las marcas todavía se muestran tal cual.
