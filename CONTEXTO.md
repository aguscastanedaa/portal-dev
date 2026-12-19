# Contexto del proyecto

Última actualización: 2026-12-19 (C7: verificación completa y registro de la prueba del usuario con GitHub).

## Qué es

Portal personal de estudio de ingeniería de software: roadmap por etapas con dependencias, unidades con subtemas, presentaciones, bibliografía verificada, glosario, consignas y cuestionarios de repaso. El valor está en el contenido; la app es el contenedor. Todo en español (Argentina).

Fuera de alcance: laboratorios o ejecución de código en la app, multiusuario, backend o base de datos, pantalla de progreso aparte, repaso espaciado, notas dentro de la app y corrección de consignas.

**Fuente de verdad:** [docs/referencia/ESPECIFICACION_v1.1.md](docs/referencia/ESPECIFICACION_v1.1.md) (versión 1.1.3; el nombre del archivo no cambió). `docs/referencia/` y `docs/maqueta/` son de solo lectura. Meta de la primera entrega: 2026-12-11.

## Decisiones vigentes (ESPECIFICACION, sección 2)

| # | Decisión |
|---|---|
| D1 | Repositorio nuevo, con Git desde el primer commit |
| D2 | Se desarrolla en VS Code con la extensión de Claude Code; el chat de Claude asesora y revisa |
| D3 | Astro, TypeScript, Markdown/YAML y reveal.js (solo para mostrar). CSS propio con variables |
| D4 | El portal se desarrolla en Windows. Ubuntu en WSL2 es el entorno de aprendizaje (los archivos de práctica van dentro de Linux, no en `/mnt/c`; el contenido se escribe para Debian y Ubuntu) |
| D5 | Este repositorio no es el de práctica de Git. Los scripts funcionan en Windows y los archivos usan LF |
| D6 | Ejemplos en TypeScript, Node y React (posible excepción en E5) |
| D7 | Prueba final: gestor de ventas, al terminar E0 a E9. Requisitos congelados |
| D8 | No se avanza de etapa sin aprobar su prueba sin IA. La app avisa, no bloquea |
| D9 | Sin laboratorio: consignas fuera de la app y pruebas de etapa |
| D10 | Solo local (`npm run dev`) en esta fase |
| D11 | Primera entrega: E0 completa con la app funcionando. E1 se escribe después |
| D12 | Todo el contenido nace `borrador`. Solo el usuario lo pasa a revisado |

Reglas permanentes: nada se inventa; nada se declara hecho sin evidencia; la respuesta correcta no se delata por posición ni longitud; primero contexto y después sintaxis; un paso por vez; se pregunta antes de decidir lo que cambia el rumbo.

## Decisiones tomadas en M0

Respondidas por el usuario:

- Se cargan las **24** unidades de la maqueta (el pedido decía 23).
- La columna "Contenido" del roadmap usa el texto de la maqueta; la lista completa del documento de diseño está en el objetivo de cada etapa.
- E5 tiene profundidad **P** (el documento de diseño dice "P/F").

Técnicas, ver [ADR 001](docs/adr/001-herramientas.md), [ADR 002](docs/adr/002-estados-y-progreso.md), [ADR 003](docs/adr/003-interfaz-m1.md) (aspecto y estructura), [ADR 004](docs/adr/004-unidades-y-subtema.md) (unidades y subtema), [ADR 005](docs/adr/005-visor.md) (visor) y [ADR 006](docs/adr/006-cuestionario-y-progreso-portatil.md) (cuestionario y progreso portátil) [ADR 007](docs/adr/007-glosario-menu-copia-y-accesibilidad.md) (glosario, menú del celular, copia antes de importar y accesibilidad) [ADR 008](docs/adr/008-cuadros-portada-enlaces-y-tipografia.md) (enlaces a fuentes, cuadros destacados, portada y tipografía) [ADR 009](docs/adr/009-acceso-gratuito-o-de-pago-y-fuentes.md) (acceso gratuito o de pago, lecturas obligatorias gratuitas y criterios para sumar fuentes), [ADR 010](docs/adr/010-plan-de-subtemas-por-unidad.md) (plan de subtemas) [ADR 011](docs/adr/011-preguntas-por-unidad-y-cuestionario-por-subtema.md) (cantidad de preguntas por unidad y cuestionario por subtema), [ADR 012](docs/adr/012-prueba-de-etapa-y-requisito-previo.md) (prueba de etapa con requisito previo) y [ADR 013](docs/adr/013-horas-de-e0-y-corredor-determinista.md) (horas de E0 y corredor de navegador determinista). M0 fue aprobado, incluidos los campos agregados y los ids de las unidades; M1, M2, la parte A de M2.1 y M3 también.

Aprobadas tras M0 (ya en la especificación v1.1.1): unidad `parcial` (C1), `subtemasPlanificados` y `opcional` (C12), build que falla ante recursos `no-verificado` (C13), `id` de referencia (C14), prueba de E0 sin IA, Ubuntu en WSL2, y los tipos `rfc` y `repositorio` en el filtro "Documentación".

Aprobadas tras M1 (v1.1.2): aprobar una prueba no cambia el avance global; el estado de unidad ignora los opcionales; `parcial` exige descripción y avisa con la regla del 40 %; C13 avisa solo sin parte verificada; la seguridad sale de "No cubre" en el libro de redes; el curso de Nasser queda `no-verificado`; el primer subtema real se escribe después de M2.

Aprobadas tras M2:

- Unidad `parcial`: "En construcción" más el estado de lo escrito ("No iniciada", "En estudio" o "Escritos completados"; nunca "Completada").
- El selector de estado se repite debajo de las consignas.
- **`{{ref:id}}` mostrará título y parte en M3.**
- **Lectura confirmada de C4:** en una unidad `parcial` solo la regla del 40 % es aviso; las demás (4 opciones, una sola correcta, explicación, `error` en cada incorrecta, ninguna opción de más del doble y al menos 1 pregunta por subtema) siguen siendo error.
- Orden: ajustes y esquema del primer subtema (paso 1), después M3 y después el texto completo del subtema (paso 2), que se revisa en el visor.

Aprobadas tras el paso 1 (v1.1.3 y paso 1.1):

- En Ubuntu se puede **leer** fuera de la carpeta temporal solo directorios del sistema (`/`, `/usr`, `/etc`), nunca el directorio personal ni `/mnt/c`; solo se escribe dentro de la carpeta temporal.
- Las salidas publicadas usan `estudiante` y `equipo`, avisando que los nombres reales serán otros.
- Del esquema: 5 consignas (se mide la primera pasada), sin consigna de dibujar, la licencia de TLCL se actualiza en el paso 2 tras verificarla en el PDF, y las instrucciones sobre `--help` mandan a mirar la ayuda del sistema propio.

## Estructura de carpetas

```
content/                 contenido (lo único que se edita para estudiar)
  etapas/e0.md ...
  unidades/<id-unidad>/
    unidad.md
    cuestionario.yaml
    subtemas/<id-subtema>/
      subtema.md
      presentacion.md
  datos/recursos.yaml
  datos/glosario.yaml
src/
  content.config.ts      colecciones de Astro
  layouts/Base.astro     barra lateral, avisos y datos para el progreso
  components/            piezas de interfaz
  pages/                 roadmap, etapas/[id], bibliografia, unidades/…, glosario
  scripts/               TypeScript que corre en el navegador
  styles/global.css      variables de color y estilos comunes
  lib/contenido/         esquemas, cuadros destacados y lógica pura del contenido
  lib/progreso/          documento, guardado, estados, avance, exportar e importar
  lib/cuestionario/      mezcla, corrección y resultado
  lib/glosario/          búsqueda del glosario
  lib/menu/              foco atrapado del menú del celular
  lib/sitio/             ayudas de las páginas (incluye los enlaces a las fuentes)
scripts/
  validar.ts             npm run validate
  validador/             lectura, reglas e informe
  comprobar-enlaces.ts   npm run check:links
  comprobar-sitio.ts     npm run check:site
  comprobar-contraste.ts npm run check:contrast
  demo.ts                npm run demo y demo:borrar
  enlaces/  sitio/  contraste/
tests/                   pruebas; tests/html/ compila la copia ficticia; tests/datos/ son datos inventados
docs/                    referencia, maqueta, ADR y esquemas de contenido en revisión
public/                  archivos estáticos
capturas/                capturas de verificación (git la ignora)
```

## Formato del contenido

Los campos están definidos en [esquemas.ts](src/lib/contenido/esquemas.ts), según el esquema v0.2 con C1 a C14. Un campo mal escrito es un error.

- **Unidad:** `contenido` es `planificada`, `parcial` (descripción y cada subtema escrito completo; la regla del 40 % solo avisa) o `escrita` (además, las reglas del conjunto).
- **Etapa:** `subtemasPlanificados` (número o `null`; obligatorio).
- **Subtema:** `opcional` (`false` si se omite).
- **Referencia:** `id` opcional; obligatorio si un subtema cita el mismo recurso más de una vez.
- **Acceso (R1):** todo recurso declara `acceso` (`gratuito`, `pago`, `no-verificado`) y puede llevar `accesoNota`. Una referencia **obligatoria** a un recurso `pago` o `no-verificado` es error (regla C15); una opcional de pago es válida y sale marcada con «De pago». El campo `costo` se eliminó (lo reemplaza `acceso`).
- **Plan de subtemas (M6, ADR 010):** `subtemasPlan` en `unidad.md` (id, titulo, alcance, nivel, minutos, requiere) lista todos los subtemas, escritos o no; regla C16 lo cruza con lo escrito y con `subtemasPlanificados`.
- **Recursos:** un subtema no puede citar uno `no-verificado` (error). Citar uno `parcial` avisa solo si la referencia no tiene la parte verificada (`parteVerificada: false` o `completo`).

- **Ids:** minúsculas, sin tildes ni espacios. Carpeta o archivo se llama igual que el id. **No cambian una vez usados.**
- **Referencias entre archivos:** por id.
- **Presentaciones:** sin metadatos; `---` separa diapositivas, `Note:` (al comienzo de línea) abre la explicación ampliada, `{{t:id}}` es un término (abre su definición) y `{{ref:id}}` una referencia: su `id` o, si no tiene, el del recurso (se ve el título y la parte). Dentro de bloques o fragmentos de código todo es literal. La primera diapositiva es la portada y la última el cierre.
- **Bloques de código:** `bash` para comandos, `salida` para lo que responden y `consola` para una sesión con ambas cosas (tabla completa en el ADR 005).
- **Tiempo estimado de una presentación (hipótesis):** 0,5 min por diapositiva más 1 min cada 130 palabras, contando las `Note:`.

Agregados a los documentos de referencia:

| Campo | Dónde | Para qué |
|---|---|---|
| `contenidoBreve` (obligatorio) | etapa | Columna "Contenido" del roadmap |
| `resumen` (obligatorio) | subtema | Tarjeta del subtema (especificación 5.5) |
| `tipo: razonamiento` o `recuerdo` (opcional) | pregunta | Aviso de C4 por exceso de recuerdo |
| `parte` opcional si `parteTipo: completo` | referencia | "Sin parte" (especificación 8) |
| `requisitoPrevioDePrueba` (opcional, Markdown) | etapa | Lo que hay que tener antes de empezar el reloj de la prueba; la página lo muestra antes del texto de la prueba (ADR 012) |

La profundidad de una unidad no se guarda: es la de su etapa. El listado de unidades es **orientativo**.

## Cómo correr los scripts (PowerShell)

```powershell
npm install
npm run dev            # http://localhost:4321 ; se detiene con Ctrl+C
npm run validate
npm run validate -- --raiz tests/datos/contenido-valido   # validar otra carpeta
npm test
npm run typecheck
npm run build          # valida primero (prebuild)
npm run preview
npm run check:links    # manual, usa internet, no falla por enlaces caídos
npm run check:site     # después de build: páginas, enlaces internos, nada de internet, estructura accesible
npm run check:contrast # contraste de los colores
npm run demo           # copia temporal con datos ficticios en http://localhost:4330
npm run demo:borrar    # borra esa copia
```

## Revisar las pantallas con datos ficticios

El contenido real tiene un solo subtema, así que la copia ficticia sigue sirviendo para ver los demás casos. `npm run demo` arma una copia en `%TEMP%\portal-demo` con los datos de `tests/datos/portal-ficticio/`, la compila y la sirve; `Ctrl+C` la detiene. No lee ni modifica `content/`. La muestra del visor está en <http://localhost:4330/unidades/e0-alfa/e0-alfa-visor> y un cuestionario de 11 preguntas en <http://localhost:4330/unidades/e0-beta/cuestionario>. Para borrarla usá siempre `npm run demo:borrar`: la carpeta tiene un enlace a `node_modules` del repositorio y no conviene borrarla a mano.

Para pasar comillas dentro de un mensaje de `git commit` desde PowerShell 5.1, usá un archivo (`git commit -F mensaje.txt`).

## Pantallas disponibles

| Ruta | Estado |
|---|---|
| `/` | Redirige a `/roadmap` |
| `/roadmap`, `/etapas/<id>`, `/bibliografia` | Funcionan (M1) |
| `/unidades`, `/unidades/<unidad>`, `/unidades/<unidad>/<subtema>` | Funcionan (M2). Visor de presentaciones (M3) |
| `/unidades/<unidad>/cuestionario` | Funciona (M4), para las unidades con preguntas |
| `/glosario` | Funciona (M5): alfabético, con buscador y `#id` que resalta el término |
| Índice de subtemas (M6) | En `/etapas/<id>` (cada unidad con su índice), `/unidades/<unidad>` (índice de la unidad, `#indice`), `/unidades` y `/roadmap` (resumen «N subtemas: x escritos, y por escribir», calculado de los datos), en el subtema (lugar, Anterior/Siguiente), en la barra lateral (índice de etapas) y la caja «Cómo está organizado» (`/roadmap#como-se-organiza`). Una unidad `planificada` con plan se ve solo en su etapa: no tiene página propia hasta que pasa a `parcial` |

El progreso se guarda en el navegador (clave `formacion.progreso.v1`) por dirección: `localhost:4321` (`dev`) y otro puerto no comparten datos. Se exporta e importa desde el pie de la barra lateral (en el celular, dentro del menú). Al importar se guarda una copia del progreso anterior (`formacion.progreso.v1.copia`) y "Restaurar copia anterior" vuelve a ella.

`npm run validate` termina con código 1 si hay errores y 0 si solo hay avisos (`$LASTEXITCODE`).

## Estado de los hitos

| Hito | Entrega | Estado |
|---|---|---|
| M0 | Esqueleto, esquemas, validador con pruebas, datos semilla | Aprobado |
| M0.1 | Ajustes de la especificación v1.1.1 | Hecho |
| M1 | Roadmap, Etapa y Bibliografía | Aprobado |
| M1.1 | Ajustes de la especificación v1.1.2 | Hecho |
| M2 | Unidades, detalle de unidad y subtema | Aprobado |
| M2.1 | Estado de las unidades `parcial` y segundo selector de estado | Aprobado |
| C1, paso 1 | [Esquema del subtema `e0-terminal-shell-basico`](docs/contenido/e0-terminal-shell-basico-esquema.md) | Aprobado, con las correcciones del paso 1.1 hechas |
| M3 | Visor, maximizar, términos en el texto | Aprobado |
| C1, paso 2 | Texto del subtema `e0-terminal-shell-basico` | Aprobado; el usuario lo está leyendo y las correcciones van en otro paso |
| M4 | Cuestionario, historial, exportar e importar | Hecho; falta la revisión del usuario |
| M5 | Glosario, menú del celular, copia antes de importar y revisión de accesibilidad | Hecho; falta la revisión del usuario. La propuesta de contraste de los botones secundarios se resolvió con `--borde-control` (M5.2) |
| M5.1 | Enlaces a las fuentes originales | Hecho; falta la revisión del usuario |
| M5.2 | Cuadros destacados, portada, tipografía de diapositivas, bloques de código, `--borde-control` y pulido | Hecho; falta la revisión del usuario |
| C1, paso 3 | Correcciones y profundidad del subtema `e0-terminal-shell-basico` (100 min) | Hecho; falta la lectura del usuario |
| M6 | Índice de subtemas como índice de libro (plan en los datos, regla C16, pantallas, `npm run test:navegador`) | Hecho; falta la revisión del usuario |
| C2 | Subtemas 2 y 3 de E0 (`e0-terminal-archivos-comandos` y `e0-terminal-redireccion-pipes`), con su esquema y texto en el mismo paso, y ajustes chicos | Hecho; falta la lectura del usuario |
| C3 | Parte A: [procedimiento para escribir un subtema](docs/contenido/procedimiento-subtema.md) y ajustes al subtema 3. Parte B: subtemas 6 y 7 de E0 (`e0-git-concepto-config` y `e0-git-commits-historial`), con comandos ejecutados en Ubuntu y prueba de navegador `probar-c3.mjs` | Hecho; falta la lectura del usuario |
| C4 | Parte A: regla de preguntas por unidad (mínimo 8, máximo el mayor entre 12 y 3 por subtema escrito; cada subtema escrito con al menos 3), duración unificada y cuestionario por subtema ([ADR 011](docs/adr/011-preguntas-por-unidad-y-cuestionario-por-subtema.md)). Parte B: subtemas 4 y 5 de E0 (`e0-terminal-permisos-procesos` y `e0-terminal-entorno-scripts`), con sesiones reales en pseudo-terminal en Ubuntu. `e0-terminal` pasa a `escrita`. Prueba de navegador `probar-c4.mjs` (elección del alcance) y `probar-c4t.mjs` (subtemas 4 y 5 y cuestionarios por subtema) | Hecho; falta la lectura del usuario |
| C5 | Parte A: ajustes de C4 (diapositiva `&&` y `||` en el subtema 5, opciones de las preguntas de `e0-terminal` rebalanceadas, `TTY` y `TIME` explicadas, «Mejor resultado» por alcance, ADR 011). Parte B: subtemas 8 y 9 de E0 (`e0-git-ramas-merge` y `e0-git-remotos`, con SSH mínimo), con sesiones reales en pseudo-terminal en Ubuntu. `e0-git` pasa a `escrita`. Prueba de navegador `probar-c5.mjs` | Hecho; falta la lectura del usuario y probar lo marcado «no probado» (cuenta de GitHub) |
| C6 | Parte A: diapositiva «Conectar un repositorio que ya existe» (`git remote add`, `git push -u`) en el subtema 9 (26 diapositivas, 49,9 min), nota de `--global`, referencias reabiertas y corredor de navegador determinista (A4, ADR 013). Parte B: prueba de etapa de E0 («Mini proyecto de E0: inventario, permisos y Git», texto del mentor) y campo `requisitoPrevioDePrueba` (ADR 012). Parte C: horas de E0 a 17,7 h, prueba de navegador `probar-c6.mjs` (recorrido completo de E0), README y cierre | Hecho; falta la lectura del usuario y probar lo marcado «no probado» (cuenta de GitHub) |
| C7 | Parte A: verificación completa sin cambios de código. Parte B: la diapositiva «Usar la clave en GitHub» pasa a «probado por el usuario» (2026-12-19; huella ED25519 comparada con la documentación de GitHub; USUARIO sin nombre real), 26 diapositivas y 49,98 min | Hecho; quedan sin probar clonar por SSH, `git remote add` con GitHub y enviar |

## Qué sigue

1. Lectura de los nueve subtemas escritos de E0 en el visor, de la prueba de etapa de E0 en `/etapas/e0` y de la propuesta de contraste ya aplicada (`--borde-control`). Si hace falta, reiniciar `npm run dev` para ver el contenido nuevo (un servidor ya iniciado puede seguir mostrando datos viejos de las etapas).
2. Probar lo que sigue «no probado»: clonar por SSH, `git remote add` con una dirección de GitHub y enviar a GitHub (queda para la prueba de E0). Ya probado por el usuario el 2026-12-19: generar el par con `ssh-keygen -t ed25519 -C`, cargar la pública y `ssh -T git@github.com`.
3. Actualizar la especificación (`docs/referencia/`, solo el usuario): horas de E0 (17,7 h, ver ADR 013), regla de preguntas, D13 y el campo `requisitoPrevioDePrueba` (ADR 012).
4. Siguientes etapas: sin escribir (D11: E1 después de la primera entrega).

## Pruebas

`npm test` (unitarias y de HTML), `npm run check:site` (después de `build`) y `npm run test:navegador` (Edge sin ventana; ver [scripts/navegador/README.md](scripts/navegador/README.md)). La batería de navegador vive en el repositorio desde M6; con C6 suma 1783 comprobaciones en 21 scripts y cada ejecución usa puertos libres y perfiles propios (ADR 013). `probar-c6.mjs` es el recorrido completo de E0 con los datos reales.

## Estado del contenido

| Qué | Estado |
|---|---|
| `e0-terminal` (unidad) | `escrita`, en `borrador`; sus 5 subtemas escritos y 49 términos en `terminos` |
| `e0-terminal-shell-basico` | `borrador`: «La terminal y el shell: navegar y pedir ayuda», 100 minutos, 25 diapositivas (4360 palabras, 46,0 min con la fórmula del validador), 20 términos, 5 consignas, 3 preguntas y 3 referencias |
| `e0-terminal-archivos-comandos` | `borrador`: «Archivos y comandos: explorar, crear, mover, borrar y encontrar programas», 100 minutos, 26 diapositivas (42,9 min con la fórmula del validador), 4 términos nuevos, 5 consignas, 3 preguntas y 5 referencias. [Esquema](docs/contenido/e0-terminal-archivos-comandos-esquema.md) |
| `e0-terminal-redireccion-pipes` | `borrador`: «Redirección y tuberías: guardar y combinar la salida de los comandos», 100 minutos, 27 diapositivas (43,6 min), 7 términos nuevos, 5 consignas, 3 preguntas y 3 referencias. [Esquema](docs/contenido/e0-terminal-redireccion-pipes-esquema.md) |
| `e0-terminal-permisos-procesos` | `borrador`: «Permisos y procesos: quién puede hacer qué y cómo controlar lo que está corriendo», 100 minutos, 26 diapositivas (49,8 min con la fórmula del validador), 10 términos nuevos, 5 consignas, 3 preguntas y 4 referencias gratuitas (2 obligatorias de TLCL y 2 opcionales de Missing Semester). Todo comando se ejecutó en Ubuntu en una sesión con pseudo-terminal, salvo `sudo`, que solo se explica. [Esquema](docs/contenido/e0-terminal-permisos-procesos-esquema.md) |
| `e0-terminal-entorno-scripts` | `borrador`: «Variables de entorno y scripts: guardar valores y automatizar comandos», 90 minutos, 25 diapositivas (41,9 min; con la diapositiva de `&&` y `||` agregada en C5), 6 términos nuevos, 5 consignas, 3 preguntas y 6 referencias gratuitas. Todo comando se ejecutó en Ubuntu. [Esquema](docs/contenido/e0-terminal-entorno-scripts-esquema.md) |
| Cuestionario de `e0-terminal` | 15 preguntas: 3 de cada uno de los 5 subtemas (el máximo de la regla C4 con 5 subtemas). Se puede responder toda la unidad o un solo subtema |
| `e0-git` (unidad) | `escrita`, en `borrador`; sus 4 subtemas escritos (6 a 9 de E0) y 33 términos en `terminos` |
| `e0-git-concepto-config` | `borrador`: «Control de versiones, Git y configuración inicial», 90 minutos, 27 diapositivas (44,1 min), 8 términos nuevos, 5 consignas, 3 preguntas y 3 referencias gratuitas. Todo comando del texto se ejecutó en Ubuntu salvo `sudo apt install git-all` y `git config --global ...` (no probados). [Esquema](docs/contenido/e0-git-concepto-config-esquema.md) |
| `e0-git-commits-historial` | `borrador`: «Repositorio, cambios, historia y cómo deshacer», 100 minutos, 26 diapositivas (cerca del tope de 50 min con el contador propio; el validador no avisa), 4 términos nuevos, 5 consignas, 3 preguntas, 5 referencias obligatorias gratuitas y 1 práctica opcional. Todo comando se ejecutó en Ubuntu. [Esquema](docs/contenido/e0-git-commits-historial-esquema.md) |
| `e0-git-ramas-merge` | `borrador`: «Ramas y fusión», 100 minutos, 25 diapositivas (48,4 min con la fórmula del validador), 7 términos nuevos, 5 consignas, 3 preguntas y 3 referencias gratuitas de Pro Git. Todo comando se ejecutó en Ubuntu; los conflictos se resuelven sin editor, con `echo` y `>`. [Esquema](docs/contenido/e0-git-ramas-merge-esquema.md) |
| `e0-git-remotos` | `borrador`: «Repositorios remotos», 100 minutos, 26 diapositivas (49,9 min; en C6 se agregó «Conectar un repositorio que ya existe»), 10 términos nuevos, 5 consignas, 3 preguntas, 4 referencias obligatorias gratuitas (3 de Pro Git y 1 de GitHub Docs) y 2 opcionales. El «remoto» es un repositorio desnudo creado por el estudiante. SSH mínimo: `ssh -V` y `ssh-keygen` con `-f` dentro de la carpeta de práctica. **Probado por el usuario el 2026-12-19** (Ubuntu en WSL2, cuenta real de GitHub): par ed25519 con frase de contraseña, clave pública cargada y `ssh -T git@github.com` correcto, con la huella `SHA256:+DiY3wvvV6TuJJhbpZisF/zLDA0zPMSvHdkr4UvCOqU` confirmada contra la documentación de GitHub. **No probado**: clonar por SSH, `git remote add origin git@github.com:USUARIO/REPOSITORIO.git` y enviar a GitHub. [Esquema](docs/contenido/e0-git-remotos-esquema.md) |
| Cuestionario de `e0-git` | 12 preguntas: 3 de cada uno de los 4 subtemas (el máximo de la regla C4 con 4 subtemas). Se puede responder toda la unidad o un solo subtema |
| Etapa E0 | 17,7 h estimadas (14,7 h de núcleo = 880 minutos de los 9 subtemas, 2 h de prueba y 1 h de repaso; hipótesis). Prueba de etapa cargada («Mini proyecto de E0: inventario, permisos y Git», texto del mentor) con su requisito previo; se hace fuera de la app y las preguntas de la defensa no están en el repositorio |
| Demás subtemas y unidades | Los 9 subtemas núcleo de E0 están escritos; sin escribir, las etapas siguientes |

Los cambios respecto del esquema aprobado están al final del [esquema](docs/contenido/e0-terminal-shell-basico-esquema.md). El glosario tiene 79 términos: 29 de `e0-git` (8 del subtema 6, 4 del 7, 7 del 8 y 10 del 9) y, de la terminal, 50: 20 del primer subtema, 4 del segundo, 7 del tercero, 10 del cuarto y 6 del quinto, más `archivo`, `programa` (que desde el segundo subtema se usan de verdad) y `editor de texto` (todavía sin usar).

Pendientes de contenido: ver ESPECIFICACION, sección 11.

## Entorno de aprendizaje

Comprobado el 2026-11-30: desde Windows se pueden ejecutar comandos en Ubuntu 26.04.1 LTS (WSL2, bash 5.3.9) con `wsl -d Ubuntu --cd '~' -- bash -c '...'`, trabajando en una carpeta temporal dentro de Linux que se elimina al terminar.
