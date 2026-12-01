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
