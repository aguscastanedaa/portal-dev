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
