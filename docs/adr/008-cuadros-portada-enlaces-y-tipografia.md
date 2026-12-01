# ADR 008: Enlaces a las fuentes, cuadros destacados, portada y tipografía (M5.1, M5.2 y paso 3)

- Estado: propuesta (falta la revisión del usuario)
- Fecha: 2026-12-01

## Contexto

Tras leer el subtema real en el visor, el usuario pidió (especificación v1.1.4): que las referencias lleven al sitio original de la fuente, un aspecto menos minimalista sin cambiar la paleta ni la estructura de las pantallas, y más profundidad en cada diapositiva. Lo que la especificación no define se resolvió con la opción más simple y se anota acá.

## Enlaces a las fuentes originales (parte A)

**La `url` de cada recurso** es un campo obligatorio de `recursos.yaml` (`z.url`, solo `http` o `https`): los 12 recursos la tienen, no falta ninguna. Hasta M5 solo la mostraba la ficha de Bibliografía, así que desde la lista, las referencias del visor y la lista de lectura no se llegaba al sitio original.

**Idioma.** Se agregó el campo opcional `idioma` (`es` o `en`) a los recursos. Se completó con lo que se comprobó el 2026-12-01: el atributo `lang` de la página (10 recursos; Udemy y Cloudflare respondieron 403 al pedido automático pero su HTML trae `lang="en-US"`) y, en `hpbn.co`, que no declara `lang`, el título y el texto de la página en inglés. Los 12 son `en`. Sin el campo no se muestra aviso de idioma.

**Un solo componente de enlace** (`src/lib/sitio/fuentes.ts`, usado por los componentes y por las marcas `{{ref:id}}`):

- Se abre en una pestaña nueva con `rel="noopener noreferrer"`.
- Texto visible «Abrir la fuente» (con «(en inglés)» si corresponde), subrayado y con un ícono SVG propio de cuadrado con flecha (`aria-hidden`): no se distingue solo por color.
- Nombre accesible completo, con texto solo para lectores de pantalla: «Abrir la fuente (en inglés) de «Título». Se abre en una pestaña nueva.»
- Funciona sin JavaScript (es HTML generado al compilar).
- Un enlace no es una carga: `check:site` sigue en 0 cargas desde internet.

**Dónde aparece:**

| Lugar | Qué hay |
|---|---|
| Fila de `/bibliografia` | El enlace de la fila abre la ficha del portal (como antes) y, aparte, «Abrir la fuente» al sitio original. Son dos enlaces hermanos, no anidados (una fila es un `li` con ambos). |
| Ficha del recurso | Arriba, un botón «Abrir la fuente original» de al menos 44 px, antes de los datos. La dirección se muestra como texto, más el idioma del sitio, el estado de verificación y «Partes citadas por los subtemas» (cada subtema que lo cita, con la parte exacta). Si se llega con `?recurso=id` y la ficha queda debajo de la lista (pantallas angostas), se lleva a la vista. |
| `{{ref:id}}` en diapositivas, notas y consignas | Se mantiene el enlace al detalle del portal y, al lado, «Abrir la fuente». Dentro de un enlace o de un botón de término no se anida otro. |
| Lista de lectura del subtema (columna lateral) y referencias del detalle de unidad | Enlace al detalle y «Abrir la fuente». |
| Glosario | Cada fuente de un término tiene su enlace a la ficha y «Abrir la fuente». |

**Revisión automática.** `check:site` exige ahora que todo enlace con `target="_blank"` tenga `rel="noopener noreferrer"` y un nombre que avise de la pestaña nueva. `check:links` ya comprueba las `url` del catálogo (son las mismas direcciones de estos enlaces).

## Cuadros destacados (B1)

Se escriben dentro de una diapositiva, de una `Note:` o de una consigna como una **cita de Markdown** cuya primera línea es solo la marca del tipo. La sintaxis se eligió porque se lee bien sin CSS: en cualquier visor de Markdown se ve como una cita con su rótulo entre corchetes.

````markdown
> [!MODELO]
> La terminal es como un explorador de archivos que se maneja con palabras:
> siempre estás parado en una carpeta.

> [!ERROR]
> Escribir `Ls` con mayúscula: el shell distingue mayúsculas de minúsculas.

> [!EJEMPLO]
> Si estás en `/usr` y escribís `cd lib`, quedás en `/usr/lib`.

> [!OJO]
> Un comando no te pregunta si estás seguro: hace lo que pediste.
````

| Marca | Rótulo que se ve | Color (de la paleta) | Ícono |
|---|---|---|---|
| `[!MODELO]` | Modelo mental | Acento suave y borde de acento | Lamparita |
| `[!ERROR]` | Error típico | Fondo de la etiqueta F (ámbar) y borde de advertencia | Círculo con una X |
| `[!EJEMPLO]` | Ejemplo | Fondo de la etiqueta C (violeta) y su texto como borde | Ventana de terminal |
| `[!OJO]` | Ojo | Fondo de página y borde grueso de advertencia | Triángulo de aviso |

- **Reglas:** la marca va sola en la primera línea de la cita (`[!TIPO]` en mayúsculas, uno de los cuatro tipos); el texto empieza en la línea siguiente y también lleva `>`; el cuadro no puede estar vacío ni tener otra cita adentro. Adentro valen párrafos, listas, código, términos `{{t:id}}` y referencias `{{ref:id}}`. Una cita común (sin `[!`) sigue siendo una cita. Dentro de un bloque de código nada de esto se interpreta.
- **Marca mal formada:** `npm run validate` da un error con el número de línea («Línea 14: Tipo de cuadro desconocido "[!NOTA]". Los tipos son MODELO, ERROR, EJEMPLO, OJO, en mayúsculas…») y la compilación se detiene con el origen («Subtema "…", diapositiva 7: cuadro destacado mal formado. línea 3 de ese texto: …»). Una marca mal escrita nunca queda a la vista como texto suelto.
- **HTML:** `<div class="cuadro cuadro-modelo">` con un rótulo (`<p class="cuadro-rotulo">`) que lleva el ícono SVG (`aria-hidden`, dibujado a mano, no es una imagen externa) y el texto del rótulo, y un cuerpo. No es un punto de referencia (no es `aside`): en una presentación con muchos cuadros llenaría de regiones. El significado está siempre en el rótulo escrito; color e ícono lo refuerzan.
- **Contraste:** texto del cuadro, rótulo, enlaces y bordes están en `check:contrast` (todos ≥ 4,5 : 1 el texto y ≥ 3 : 1 los bordes; el menor del texto es 6,22 : 1).
- Implementación: `src/lib/contenido/cuadros.ts` (revisión y conversión, con pruebas) y los estilos `.cuadro` de `global.css`.
