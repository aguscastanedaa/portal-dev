# ADR 003: Interfaz del portal (M1)

- Estado: propuesta; la revisa el usuario con M1
- Fecha: 2026-11-30

## Contexto

M1 fija el aspecto y la estructura que usarán todas las pantallas. Restricciones: maqueta, ESPECIFICACION secciones 5 y 6, sin framework de interfaz ni de estilos y nada cargado de internet.

## Decisiones

### Estilos

- Una hoja común, `src/styles/global.css`, con los colores de la sección 6 como variables; lo propio de cada pantalla va en el `<style>` del componente.
- Medidas en `rem` y disposición con flex: nada fija el ancho de la ventana. Por debajo de 48 rem la barra lateral pasa arriba. El pulido para celular es de M5.
- `compressHTML: true`: el valor por defecto de Astro 7 (`'jsx'`) quita espacios entre elementos.

### HTML estático que un script completa

- El build genera cada pantalla con los valores iniciales (No iniciada, 0).
- Un script en TypeScript, sin librerías, lee el progreso del navegador y reemplaza esos valores a través de atributos `data-*`.
- Cada página lleva en un `<script type="application/json">` un catálogo mínimo (ids, horas, requisitos, subtemas) para calcular estados.
- Los botones que necesitan el script se generan ocultos: si el script falla, la página se lee igual.

### Markdown de campos sueltos

El cuerpo de cada archivo se muestra con `render()` de Astro. El texto de `pruebaDeEtapa`, que está en los metadatos, se convierte con `satteri()` de `@astrojs/markdown-satteri`, el procesador que Astro 7 usa por defecto (<https://docs.astro.build/en/guides/markdown-content/>). Ya se instalaba como dependencia de Astro; se declara en `package.json` porque ahora se importa directamente. Alternativa descartada: agregar otra librería (por ejemplo, marked), que daría un resultado distinto al del resto del contenido.

`createRenderer` está en los tipos públicos del paquete, pero la documentación no muestra este uso. Si una versión futura lo cambia, el build falla y se ajusta en un solo archivo (`src/lib/sitio/markdown.ts`).

La conversión de las presentaciones se decide en M3.

### Colores

`npm run check:contrast` calcula los contrastes. Todos los pares de texto cumplen AA. El borde `#DAD8D2` contra fondos claros no llega a 3 : 1; se conserva el color de la especificación. Ningún dato depende solo de ese borde: las barras de avance van acompañadas de texto y los botones tienen rótulo.
