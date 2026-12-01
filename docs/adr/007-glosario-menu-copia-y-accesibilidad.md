# ADR 007: Glosario, menú del celular, copia antes de importar y revisión de accesibilidad (M5)

- Estado: propuesta (falta la revisión del usuario)
- Fecha: 2026-12-01

## Contexto

M5 cierra la primera entrega de la interfaz: la pantalla de glosario, el menú de la versión de celular, la copia de seguridad al importar y la revisión de accesibilidad. Vale lo decidido en los ADR 003, 005 y 006. Lo que la especificación no define se resolvió con la opción más simple y se anota acá.

## Glosario (parte A)

Especificación 5.8: lista alfabética con buscador; de cada término, definición, ejemplo, "véase también" y fuentes; "Aparece en".

- **Orden:** alfabético por el nombre del término, sin distinguir tildes ni mayúsculas (`localeCompare` en español con `sensitivity: 'base'`). No hay índice por letras.
- **Una página, una lista** (`ul`; cada término es un `li` con su `id` y un `h2`). El encabezado es el nombre del término, así que los lectores de pantalla pueden saltar de término en término.
- **Contenido de cada término:** otros nombres (`alias`, si tiene), definición, ejemplo, "Véase también" (enlaces a otros términos de la misma página), "Fuentes" (enlaces a `/bibliografia?recurso=<id>`) y "Aparece en".
- **"Aparece en"** sale de lo que declaran las unidades y los subtemas en `terminos` (el validador exige, con la regla R8, que un subtema declare todo término que usa). Solo se listan unidades y subtemas con página: una unidad `planificada` no se muestra. Sin usos, dice "Todavía no se usa en ninguna unidad ni subtema".
- **`/glosario#id`:** el navegador lleva al término; el script lo enfoca y el CSS lo resalta con borde de 3 px, fondo y una marca "▶" (no solo color). Si hay un filtro que lo oculta, el filtro se quita. Las ventanas de término de M3 (`Ver en el glosario`) siguen apuntando a `/glosario#<id>` y los ids no cambiaron.
- **Buscador:** filtro en el navegador, sin pedir nada al servidor. Se busca en el nombre, los otros nombres, la definición y el ejemplo; todas las palabras de la consulta deben estar (en cualquier orden), sin distinguir tildes ni mayúsculas. Lo escrito se toma como texto, no como patrón. La lógica es pura y tiene pruebas (`src/lib/glosario/filtro.ts`).
- **Teclado:** el buscador es un `input type="search"` de 44 px; Esc vacía la búsqueda; el botón "Limpiar búsqueda" (visible solo con texto) la vacía y devuelve el foco al campo.
- **Lectores de pantalla:** la cantidad se muestra siempre ("1 término coincide, de 23.") y, además, se anuncia en una región `role="status"` oculta a la vista, 500 ms después de dejar de escribir para no leer cada letra. Sin coincidencias aparece un aviso visible.
- **Sin JavaScript:** el buscador nace oculto (`hidden`) y la lista completa se ve.
- Se quitó el componente provisorio `EnConstruccion.astro`, que dejó de usarse.
- Para probar el orden, las ñ y los términos con otros nombres y fuentes se agregaron tres términos a los datos ficticios (`tests/datos/portal-ficticio/datos/glosario.yaml`); `content/` no se tocó.

### Limitaciones

- La búsqueda no ordena por relevancia y no resalta lo encontrado.
- "Aparece en" se calcula con lo declarado, no revisa el texto de cada subtema (para eso está el validador).

## Menú del celular (parte B)

Especificación 4: "En celular la barra se vuelve un menú desplegable".

- **Punto de corte:** 768 px (`48rem`, el mismo que ya usaba la barra). Hasta ahí (inclusive) hay menú; desde 769 px, la barra lateral fija de siempre.
- **Con JavaScript** (la clase `js` en `<html>` la pone un script en línea en el `<head>`, antes de dibujar, para que no haya un salto de diseño): la barra de arriba es una franja angosta y pegajosa con el nombre del portal y el botón "Menú" (44 px como mínimo). El resto (los cuatro enlaces, el avance global y Exportar/Importar progreso) va en un cajón que entra desde la izquierda (`min(20rem, 85vw)`), con un fondo que oscurece la página. La copia de seguridad (parte C) vive en el mismo bloque de progreso, así que también queda adentro.
- **Abierto:** el panel tiene `role="dialog"`, `aria-modal="true"` y `aria-label="Menú"`; el contenido y el enlace "Saltar al contenido" quedan `inert` (no se pueden tocar ni enfocar); el fondo de la página no se desplaza. El foco pasa a "Cerrar menú". Tab y Mayús+Tab dan la vuelta dentro del panel (`src/lib/menu/foco.ts`, función pura con pruebas).
- **Se cierra** con Esc, con "Cerrar menú", con el botón "Menú", tocando el fondo y al elegir un enlace. En los tres primeros casos el foco vuelve al botón "Menú"; al elegir un enlace se carga otra página, que arranca con el menú cerrado. Si se ensancha la ventana con el menú abierto, se cierra y vuelve la barra fija.
- **Diálogo de importar:** si está abierto dentro del menú, Esc cierra solo el diálogo (nativo); otro Esc cierra el menú.
- **Sin JavaScript:** no hay botón; la navegación es una lista de enlaces antes del contenido, como hasta ahora. Exportar e Importar no se muestran (necesitan script).
- **Movimiento reducido:** el cajón entra con un desplazamiento corto de 0,15 s solo si el usuario no pidió reducir el movimiento (`prefers-reduced-motion`); si lo pidió, aparece sin animación.
- **Ya no agranda el bloque de arriba:** con JavaScript la franja mide unos 60 px; antes (M4) los botones de progreso se sumaban a la barra desplegada. Se quitó el estilo de M4 que los ponía en fila a ancho angosto.
- **Decisión simple:** el panel se oculta con `display: none` (no con transición de salida), así lo cerrado nunca queda en el orden de tabulación.

## Copia antes de importar (parte C)

El diseño completo (clave `formacion.progreso.v1.copia`, qué se copia y cuándo, almacenamiento lleno, restaurar sin borrar la copia) está en el [ADR 006](006-cuestionario-y-progreso-portatil.md), sección "Copia antes de importar". Decisiones propias de M5:

- Solo se copia un progreso **sano y con algo adentro**; así una copia vacía no reemplaza a una útil.
- Restaurar no guarda lo que había (no hay "copia de la copia"): lo avisa el diálogo.
- "Restaurar copia anterior" va junto a Exportar e Importar, también dentro del menú del celular.

## Revisión de accesibilidad y contraste (parte D)

### D1. Contraste de elementos que no son texto

`npm run check:contrast` informa tres pares por debajo de 3 : 1. Los tres son el mismo color, `--borde` (#dad8d2, de la sección 6 de la especificación). Se recorrieron ocho páginas, a 1280 y 390 px, buscando qué elementos lo usan de verdad (`getComputedStyle`) y cuáles son controles:

| Par | Relación | Quién lo usa | Clasificación |
|---|---|---|---|
| Borde contra tarjeta | 1,42 : 1 | Tarjetas, listas, tablas y bloques de código; las opciones del selector de estado; los botones secundarios | Tarjetas, listas, tablas y código: **decorativo** (separan, no identifican nada; el contenido tiene texto). Opciones del selector de estado: **redundante** (cada una lleva un botón de opción nativo visible, y la elegida se marca con borde de acento, fondo y negrita). **Botones secundarios** (Exportar, Importar, Restaurar, Menú, Cerrar menú, Limpiar, Repetir, Volver…; 36 en 16 vistas): **es lo que permite reconocerlos como botones**. |
| Borde contra página | 1,31 : 1 | Separadores (borde de la barra lateral, bordes de la tabla del Roadmap, bloques de código) | **Decorativo**. En esos lugares no hay controles; la fila del Roadmap se reconoce por su texto y su foco. |
| Fondo de barra contra tarjeta | 1,42 : 1 | Pista de la barra de avance | **Decorativo**: la barra es `aria-hidden` y el valor siempre está escrito al lado ("0 %", "N de M subtemas"). Además el relleno contra la pista sí cumple (5,45 : 1). |

No se cambió ningún color. Queda **pendiente de respuesta** una propuesta para los botones secundarios (ver el reporte de M5): un valor nuevo solo para el borde de los controles, sin tocar `--borde`.

### D2. Esc con una definición abierta y el visor maximizado

Se midió en Edge 158 sin ventana, registrando cada tecla y cada evento (`keydown`, `beforetoggle`/`toggle`, `fullscreenchange`):

- **Capa propia** (sin Fullscreen API) y **Fullscreen API**: el primer Esc cierra solo la definición (el navegador cierra los `popover` con Esc) y el foco vuelve al término; el segundo Esc sale de pantalla completa. En los dos casos `keydown` llega a la página.
- **Salida del navegador por su cuenta** (lo que haría el navegador si atiende Esc antes que la página, o si el usuario sale por otro camino): la definición quedaba **abierta** con el visor ya en su tamaño normal. Eso se corrigió: `salir()` cierra la definición antes de volver (`src/scripts/visor.ts`), sea cual sea el camino.

Lo que **no se puede controlar** desde la página: en Fullscreen API real, quién atiende primero el Esc (el navegador de escritorio suele salir de pantalla completa antes de entregar la tecla a la página). La prueba lo simuló con `document.exitFullscreen()`; en una ventana real con teclado no se probó (no probado). El API de bloqueo del teclado (`navigator.keyboard.lock`) existiría para forzar el orden, pero cambia el Esc a "mantener apretado" y solo está en navegadores basados en Chromium, así que no se usa.

### D3. Recorrido de teclado

Solo con Tab y Mayús+Tab en: inicio (`/`, que redirige al Roadmap), roadmap, etapa E0, listado de unidades, unidad, subtema real, cuestionario real, glosario y bibliografía, a 1280 y 390 px; además el cuestionario real contestado entero con teclado. En todas: sin trampas, el foco nunca queda en el cuerpo a mitad del recorrido, todo lo enfocado se ve (no está oculto ni inerte), tiene indicador de foco y el navegador lo trae a la pantalla. Observaciones:

- La fila del Roadmap muestra el foco en un pseudo-elemento que cubre la fila (ya estaba así desde M1); una primera revisión automática no lo detectó y se ajustó.
- En la etapa y el subtema el orden de tabulación sigue el del documento (columna principal y después la lateral), que es el orden de lectura decidido en el ADR 004; al pasar a la columna de la derecha el foco "sube" en pantalla. Se deja así a propósito.
- Con 7 paradas en la barra (4 enlaces y los botones de progreso) antes del contenido, "Saltar al contenido" es lo primero que se alcanza.
- Con el menú del celular abierto el foco queda atrapado y vuelve al botón "Menú" (parte B).

### D4. Estructura accesible

Se agregó a `npm run check:site` una revisión estática de cada página (`problemasDeAccesibilidad`, con pruebas): idioma (`lang`), `title`, una sola región `main`, un solo `h1`, encabezados sin saltos de nivel (sin contar lo que está en `<template>` ni en `<dialog>`), enlaces y botones con nombre accesible y nombres no vagos ("aquí", "más"), campos con etiqueta, imágenes con `alt`, `nav` con nombre y referencias `aria-labelledby`/`aria-controls`/`aria-describedby` a ids que existan. Encontró y se corrigió:

- La página de redirección (`/`) no tenía `h1` ni `main`.
- Los botones del diálogo de progreso y el de "Siguiente pregunta" del cuestionario nacían vacíos (el script les ponía el texto): ahora traen un texto por defecto. El campo de archivo oculto tiene `aria-label`.

En el navegador se comprobó además el estado dinámico: encabezados visibles (un `h1`, sin saltos) con la explicación ampliada abierta, el glosario filtrado, el historial desplegado, una ficha de bibliografía y el resultado del cuestionario; regiones con nombre en roadmap, subtema, glosario y cuestionario; el diálogo de progreso es modal con título y descripción. No hay imágenes en el sitio (si se agrega alguna, la revisión exige `alt`).

### D5. Movimiento reducido y zoom

- **Movimiento reducido:** no hay animaciones fuera del cajón del celular, que solo anima sin la preferencia; el visor usa `transition: 'none'` y no hay desplazamiento suave. Se agregó en `global.css` una regla de seguridad para `prefers-reduced-motion: reduce` (`animation: none`, `transition: none`, `scroll-behavior: auto`). En el navegador, con la preferencia emulada, ningún elemento de cinco páginas (con el menú abierto) anima ni hace transición; sin la preferencia el cajón sí anima (control).
- **Zoom:** a 200 % (ventana de 640 × 400 px CSS con escala 2) y a 400 % (320 × 256 px, reflujo): ninguna de las ocho páginas desplaza en horizontal ni recorta texto, el menú se abre y se alcanza "Importar progreso" (el panel se desplaza si no entra), el glosario filtra, el visor avanza, se maximiza y se sale. **Tamaño de letra del navegador al 200 %** (letra de 32 px en una instancia aparte; esto además mueve las consultas de ancho en `rem`): lo mismo, sin fallas. Un primer intento que solo cambiaba el `font-size` por CSS dio un falso desborde en `/unidades` porque no mueve las consultas de ancho; no se tomó como válido.

## Limitaciones de la verificación (M5)

Probado solamente en Microsoft Edge 158 sin ventana (control remoto por el protocolo de depuración). **No probado:** lector de pantalla real; Firefox, Safari y Chrome; pantalla táctil o celular real (el ancho de celular se emuló); el Esc de la Fullscreen API con una ventana real (se simuló la salida con `exitFullscreen()`); el selector de archivos y las descargas de un navegador visible; el almacenamiento lleno real (se simuló rechazando `setItem`); pasar un archivo exportado entre navegadores o equipos.
