# ADR 001: Herramientas del portal

- Estado: aceptada (hito M0)
- Fecha de verificación: 2026-11-30

## Contexto

El portal es un sitio estático, personal, que se desarrolla en Windows (D4) con Astro, TypeScript, Markdown/YAML y CSS propio (D3).

## Versiones verificadas

| Herramienta | Versión usada | Cómo se verificó |
|---|---|---|
| Node.js | 24.13.0 | `node --version` en la máquina de desarrollo |
| npm | 11.6.2 | `npm --version` |
| Astro | 7.4.13 | Registro de npm (`npm view astro`) e instalación |
| Zod (incluido en Astro) | 4.6.7 | `node_modules/zod/package.json` |
| TypeScript | 6.0.3 | Instalación |
| @astrojs/check | 0.9.12 | Instalación |
| yaml | 2.9.1 | Instalación; es la misma librería con la que Astro lee YAML |
| @types/node | 24.19.4 | Instalación |

Documentación consultada:

- <https://docs.astro.build/en/install-and-setup/>: "Node.js - v22.23.4 or higher. Odd-numbered versions like v23 are not supported."
- <https://docs.astro.build/en/guides/content-collections/>: las colecciones se declaran en `src/content.config.ts`, con `defineCollection` de `astro:content` y los cargadores `glob` y `file` de `astro/loaders`.
- <https://docs.astro.build/en/reference/modules/astro-zod/>: Zod se importa de `astro/zod` (Zod 4).
- <https://nodejs.org/docs/latest-v24.x/api/typescript.html> (página de la 24.22.3): Node ejecuta TypeScript quitando los tipos, y desde la 24.12.0 "Type stripping is now stable".
- Opciones del asistente: `npm create astro@latest -- --help` (create-astro 5.3.2). El README en GitHub respondió 503.

El proyecto se creó, en una carpeta temporal porque la raíz no estaba vacía, con:

```powershell
npm create astro@latest --yes -- portal-dev --template minimal --no-install --no-git --no-ai --skip-houston --yes
```

La plantilla ya trae `tsconfig.json` con `astro/tsconfigs/strict`.

## Decisiones

### Node 24 fijado

`engines` es `>=24.13.0 <25` y `.nvmrc` dice `24.13.0`: es la línea LTS instalada y la única probada. Astro admite desde la 22.23.4, pero no se probó. `engines` solo produce una advertencia al instalar; no bloquea.

### TypeScript 6, no 7

La última publicada es la 7.0.2, pero `@astrojs/check` 0.9.12 declara `typescript: ^5.0.0 || ^6.0.0`. Se usa `~6.0.3` hasta que la herramienta admita la 7.

### Scripts en TypeScript ejecutados por Node

No hace falta `tsx` ni compilar. Condiciones: los `import` llevan la extensión `.ts` y solo se usa sintaxis que se puede borrar (`erasableSyntaxOnly`).

### Pruebas: `node:test`

Viene con Node: cero dependencias, ejecuta los `.ts` directamente y alcanza para funciones puras (validador ahora, progreso en M4). Se instaló Vitest 5.1.2 como candidato y se quitó antes de escribir pruebas: sumaba dependencias sin una necesidad actual. Si más adelante hay que probar componentes en un navegador, se vuelve a evaluar.

### Validador propio, antes del build

- Los esquemas Zod están en `src/lib/contenido/esquemas.ts` y los usan Astro y el validador: una sola definición.
- Las reglas que cruzan archivos son funciones puras en `scripts/validador/`.
- `npm run build` lo ejecuta con el script `prebuild` de npm, sin encadenar comandos del intérprete.
- Las referencias entre colecciones son ids en texto; no se usa `reference()` de Astro porque la comprobación la hace el validador.
- Hace falta aunque Astro valide esquemas: en el código de Astro 7.4.13, el cargador `file()` solo registra un error si no puede leer el archivo.

### Sin framework de interfaz ni de estilos

El portal es casi todo contenido estático; la interactividad prevista (visor, cuestionario, progreso) es acotada y se resuelve con TypeScript en los componentes de Astro. React o Tailwind agregarían dependencias y conceptos sin un problema que los pida (D3). No se instaló ninguna integración.

### Librerías para M3

- Conversión de Markdown a HTML: **pendiente para M3**. Solo se observó que Astro 7.4.13 depende de `@astrojs/markdown-satteri`; no se evaluó.
- reveal.js: **pendiente para M3**. El registro de npm muestra `reveal.js` 6.0.2; no se instaló ni se comprobó su comportamiento.

## Consecuencias

- Mientras no haya subtemas ni cuestionarios, Astro advierte `No files found matching ...`. Es esperado.
- Astro recolecta datos de uso anónimos por defecto; se desactiva con `npx astro telemetry disable`.
