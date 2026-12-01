# ADR 005: Visor de presentaciones (M3)

- Estado: aceptada (M3 aprobado)
- Fecha: 2026-11-30. Corregida el 2026-12-01 la zona de toque de los términos.

## Contexto

El subtema se lee con un visor de una diapositiva por vez, maximizable, con la explicación ampliada debajo y las definiciones de los términos a mano (ESPECIFICACION 4, 5.6, 6 y C5). reveal.js se usa **solo para mostrar** (D3).

## reveal.js

**Versión: `6.0.2`, fijada sin `^`.** Es la última estable publicada en npm al escribir esto (10 de septiembre de 2026), con licencia MIT y sin dependencias. Va fijada porque el visor depende de comportamientos internos (los de la tabla de abajo): antes de actualizarla hay que volver a probar el visor. Se instala como dependencia local y viaja en el mismo paquete de la página: no se carga nada de internet.

**Qué hace en el portal:** lleva cuál diapositiva está a la vista (clases `present`, atributos `hidden`, `aria-hidden` e `inert`). Nada más. Controles, teclado, pantalla completa, explicación, definiciones y progreso son propios.

**No se carga ninguna hoja de estilos de reveal.js.** Se usa con `disableLayout: true`, así no escala el texto ni activa su "vista de desplazamiento" en pantallas angostas.

| Comportamiento de reveal.js 6.0.2 | Cómo se resolvió |
|---|---|
| Se declara `role="application"`, que cambia cómo lo recorre un lector de pantalla | Se quita al terminar de iniciar |
| Anuncia el texto completo de cada diapositiva | Se apaga su región y se anuncia "Diapositiva n de N: título" |
| Toma un `<section>` interno (notas al pie) por una diapositiva anidada | Al compilar se convierte en `<div>` |
| Cada segundo vuelve a cero el desplazamiento de `.reveal` | Lo que se desplaza es un contenedor de afuera |
| Teclado, deslizamiento, cambios en la dirección, mensajes de otras ventanas, ocultar el cursor, quitar el foco al volver a la pestaña | Desactivados por configuración |
| Lee opciones de la dirección (`?view=scroll`, `?print-pdf`...) | **Sin resolver**: no hay forma de impedirlo por configuración. El portal no genera esas direcciones |

**Peso:** el paquete del visor (reveal.js más el código propio) mide unos 125 KB, 33 KB comprimido, y solo lo cargan las páginas de subtema.

**Encaje.** Cumple la sintaxis propia y los criterios de M3 con la configuración anterior, así que no se reemplazó. Observación para el usuario: su aporte es chico, y un cambio de diapositiva propio en TypeScript ocuparía pocas líneas y evitaría esta tabla. Cambiarlo requiere su decisión (D3).

## Procesamiento al compilar

- `presentacion.md` se convierte en una lista `{ html, nota }` con el mismo analizador que usa el validador y el mismo conversor de Markdown del resto del sitio. No se agregó ninguna librería.
- `{{t:id}}` es un botón con el nombre del término. Dentro de un enlace queda como texto; dentro de código, literal.
- `{{ref:id}}` es un enlace a `/bibliografia?recurso=<recurso>` con el **título y la parte** citada. En textos sin enlaces (detalle de unidad) se ve el mismo texto.
- Si una marca no se puede resolver, la compilación **falla** y dice el subtema y la diapositiva. La regla sigue siendo la del validador (que corre antes de cada `npm run build`); la comprobación al convertir evita además que se publique un id suelto si se compila sin validar o en `dev`.
- **Bloques de código**, según el idioma declarado, con un rótulo escrito:

| Idioma | Rótulo |
|---|---|
| `bash`, `sh`, `shell` | Comandos |
| `powershell`, `pwsh`, `ps1` | Comandos de PowerShell |
| `salida`, `output` | Salida |
| `consola`, `console` | Terminal: comandos y salida (se destacan las líneas que empiezan con `$`, `usuario@equipo:ruta$` o `PS ruta>`) |
| otro o ninguno | sin rótulo |

Las líneas no se cortan; el bloque se desplaza en horizontal y recibe el foco.

## El visor

- **Sin JavaScript** la página es la lista completa de diapositivas, cada una con su explicación, más un aviso. El script la convierte en visor. Si el script falla, se vuelve a mostrar la lista con otro aviso.
- **Controles:** Anterior, contador y barra, Maximizar y Siguiente. En los extremos el botón se marca con `aria-disabled` y conserva el foco. El contador va en los controles (no dentro de la diapositiva).
- **Altura:** fuera de pantalla completa la diapositiva crece según su contenido (mínimo 20 rem), así que los controles bajan en las diapositivas largas.
- **Teclado:** ← → N y Esc, en toda la página. No actúan en campos ni opciones, ni con Ctrl, Alt o la tecla del sistema. Las flechas tampoco actúan sobre un bloque o tabla que se desplaza, ni con Shift. Con una definición abierta no actúa ninguno (Esc la cierra).
- **Explicación ampliada:** cerrada al principio; la elección se recuerda en la pestaña (`sessionStorage`). En pantalla completa empieza cerrada cada vez (especificación 4) y no cambia la elección de afuera.
- **Pantalla completa:** Fullscreen API; si no existe o el navegador la rechaza, una capa propia como diálogo modal, con el resto de la página inerte. Al salir, el foco vuelve a "Maximizar".
- **Definiciones:** `popover` del navegador, así funcionan sin script y el navegador resuelve Esc y la vuelta del foco. Con script se ubican junto al término sin tapar los controles.
- **44 px:** los botones lo miden. Los términos, que van dentro del texto, se ven chicos pero responden al toque en 44 px (una zona invisible). En líneas seguidas esa zona puede ocupar el espacio entre líneas, pero la palabra visible de cada término va por encima: tocarla abre ese término. Con el primer contenido real, a 390 px, la zona de «ruta absoluta» tapaba el centro de «shell» y abría la definición equivocada.
- **Sin animaciones**, con o sin `prefers-reduced-motion`.
- **Sin deslizamiento táctil:** no se pidió y no se puede probar en una pantalla real.
- **Última diapositiva:** ver ADR 002.

## Requisitos del navegador

Usa `popover`, `inert` y la Fullscreen API (opcional). Probado solamente en Microsoft Edge 158 sin ventana.

## Pendiente

- Pantalla Glosario completa (M5). Por ahora lista los términos y sus definiciones para que funcione `/glosario#id`.
- Imágenes dentro de presentaciones: sin soporte.
- En el cuerpo de las etapas y en la descripción de las unidades las marcas no son interactivas.
