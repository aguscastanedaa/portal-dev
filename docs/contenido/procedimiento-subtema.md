# Procedimiento para escribir un subtema

Es el procedimiento que se siguió en los subtemas 1 a 3 de E0 (`e0-terminal-*`) y en los subtemas 6 y 7 (`e0-git-*`). Sirve para repetirlo con un pedido corto: «escribí el subtema `<id>` siguiendo `docs/contenido/procedimiento-subtema.md`».

No reemplaza a `docs/referencia/ESPECIFICACION_v1.1.md` ni a `esquema-de-contenido.md`: si hay diferencia, mandan ellos.

## 0. Antes de empezar

1. Leer, en este orden: la especificación (secciones 7, 8 y 9), `docs/referencia/e0-subtemas.md` (la fila del subtema: título, unidad, «Requiere», alcance y fuentes propuestas), `CONTEXTO.md`, los ADR 004, 005, 008, 009 y 010, el catálogo `content/datos/recursos.yaml` y los esquemas y el contenido de los subtemas ya escritos (son el molde).
2. Comprobar el entorno: Ubuntu en WSL2 responde (`wsl.exe -d Ubuntu --cd '~' -- bash -c '...'`) y tiene lo que el subtema usa (por ejemplo, `git --version`). **Si falta una herramienta, parar y avisar: no se instala nada.**
3. Anotar el estado inicial de `~/.bash_history` (tamaño, fecha y suma) para comprobar al final que quedó igual.
4. Listar en el reporte, antes de escribir, el título, la unidad, el «Requiere» y el alcance del subtema tal como están en `e0-subtemas.md`.

## 1. Esquema primero, texto después

Se escribe `docs/contenido/<id>-esquema.md` y recién entonces `content/`. El esquema tiene estas secciones (se pueden ver completas en los esquemas de los subtemas 1 a 3):

- **B1. Lector, alcance y entorno.** Quién lee, qué se da por sabido (lo de los subtemas del «Requiere»), una tabla «Entra / No entra» sacada del alcance de `e0-subtemas.md` y las reglas de seguridad del entorno.
- **B2. Esquema diapositiva por diapositiva.** Tabla con número, título, conceptos nuevos y palabras (visibles + nota); cálculo de duración; y una tabla «término → diapositiva donde se define → diapositiva donde aparece marcado → ¿antes de definirse?».
- **B3. Glosario borrador.** Término, definición y ejemplo de cada término nuevo.
- **B4. Referencias.** Cada una con el recurso del catálogo, la parte exacta y **cómo se verificó abriendo la fuente** (fecha y qué se vio).
- **B5. Consignas.** Texto completo y qué entrega prueba que se resolvió.
- **B6. Preguntas del cuestionario.** Tres de razonamiento, con las opciones y el `error` de cada incorrecta.
- **B7. Verificación de comandos.** Cómo se hizo y la transcripción real.
- **B8. Decisiones y dudas.** Lo decidido por cuenta propia y lo que queda para el usuario.

## 2. Reglas fijas del texto

- **Alcance estricto.** Solo lo que dice `e0-subtemas.md` para ese subtema. Nada de lo que la fila deja fuera ni de los subtemas siguientes. Lo definido en los subtemas del «Requiere» se puede usar y se declara en `requiere`.
- **Un término no se usa antes de definirlo**, ni en las diapositivas ni en las notas (`Note:`). Se comprueba con un programa (ver 5). Lo mismo vale para una sintaxis o un comando nuevo.
- **Máximo 2 conceptos nuevos por diapositiva.** De lo concreto a lo abstracto: situación, «mirá qué hace» (cada comando con su traducción línea por línea), definición, modelo mental, error típico.
- **Introducción primero** (diapositiva 1: qué vas a poder hacer al terminar, por qué importa, qué necesitás saber, tiempo previsto).
- **Plantilla** (C11): portada, motivación y conceptos, el recorrido completo, ejemplo guiado, lectura, cuándo sí y cuándo no, errores frecuentes, consignas y cierre. Mínimo 8 diapositivas; la cantidad sale de los conceptos.
- **Cada diapositiva de contenido tiene su `Note:`** (explicación ampliada, con el porqué, errores típicos, relación con lo anterior y «Probalo vos»).
- **Cuadros destacados** (`> [!MODELO]`, `> [!ERROR]`, `> [!EJEMPLO]`, `> [!OJO]`) solo cuando ayudan, con la etiqueta en mayúsculas y sin texto de relleno. Valen el código y las listas dentro del cuadro.
- **Voseo rioplatense**, instrucciones en imperativo, sin jerga innecesaria. Usuario `estudiante` y equipo `equipo` en todos los prompts y ejemplos. Hashes, fechas y nombres que dependan de la máquina se muestran tal cual salieron y el texto avisa que en cada máquina serán distintos.
- **Marcas:** `{{t:id}}` para un término del glosario y `{{ref:id}}` para una referencia del subtema. Un símbolo suelto se escribe en código.
- **Duración:** la presentación debe dar **entre 38 y 50 minutos** con la fórmula del validador (`estimarMinutos`: 0,5 minutos por diapositiva más 1 minuto cada 130 palabras, contando también las notas y el código). `minutosEstimados` del subtema (presentación, lectura y consignas) sale del contenido real y apunta a 90–100 si el alcance da.

## 3. Reglas de los comandos (todo se ejecuta de verdad)

Ningún comando ni salida que aparezca en el texto, en bloques o en una frase, se escribe de memoria: **se ejecuta en Ubuntu y se pega la salida real.**

- **Dónde.** Una carpeta temporal creada con `mktemp -d` dentro de Linux. `HOME` apunta a una subcarpeta de esa carpeta temporal, así que `cd`, `~` y `cd` sin argumentos no tocan el directorio personal real. Nada se escribe en Windows, ni en `/mnt/c`, ni en el repositorio del portal. No se instala nada.
- **Cómo.** Un guion con una línea por comando, ejecutado por un programa temporal (`sesion.sh`) que imprime el prompt `estudiante@equipo:~/practica$`, ejecuta la línea y deja la salida (error incluido). Sin archivos de inicio ni historial (`HISTFILE=/dev/null`).
- **Git.** El repositorio de práctica es **siempre uno creado dentro de la carpeta temporal** (en el contenido, dentro de la carpeta de práctica del alumno), nunca el del portal ni uno en carpetas de Windows. La identidad se pone con `git -c user.name=... -c user.email=...` o con configuración local del repositorio de práctica, **nunca con `--global`** (se ejecuta con `GIT_CONFIG_GLOBAL=/dev/null` para que Git no lea ni escriba la configuración real). Un «remoto» es un repositorio vacío local creado con `git init --bare` en la carpeta temporal.
- **Lo que depende de un servicio externo** (cuentas de GitHub, autenticación, claves, interfaz web) **no se ejecuta**: se cita de la documentación oficial con la fuente abierta, el texto lo trata como lo que dice la fuente, sin inventar pasos, y el reporte lo lista como «no probado».
- **Al final de cada sesión:** comprobar que la carpeta temporal ya no existe y que `~/.bash_history` quedó igual (tamaño, fecha y suma).
- La transcripción se limpia solo de códigos de color; no se recorta ninguna salida (salvo líneas que listan carpetas de Windows, que se marcan con `[...]`).

## 4. Referencias, consignas y preguntas

- **Referencias.** Se usan los recursos del catálogo (`content/datos/recursos.yaml`). Cada una se verifica **abriendo la fuente**: se anota la parte exacta (capítulo, sección, páginas) y `parteVerificada: true` solo si se vio. **Una lectura obligatoria solo puede ser de un recurso con `acceso: gratuito`** (regla C15); las de pago o sin verificar, solo opcionales. No se agrega un recurso al catálogo sin avisar.
- **Consignas (4 o 5 por subtema).** Al menos una de predecir, una de romper y diagnosticar, una de explicar y una de implementar. Ninguna es «copiá y pegá» ni regala la respuesta. Se hacen en Ubuntu, desde cero, en una carpeta propia dentro de la carpeta de práctica. Los errores que piden provocar son seguros: nada que pierda trabajo que el alumno no haya creado en la misma consigna. Cada una dice qué entrega prueba que se resolvió.
- **Preguntas (3 de razonamiento por subtema)**, agregadas al `cuestionario.yaml` de la unidad. 4 opciones, una correcta, `error` en cada incorrecta (qué creencia equivocada revela), explicación. **Sin pistas por longitud ni por posición:** la correcta no es la más larga en las tres preguntas (se comprueba) y se reparte entre a, b, c y d. Las preguntas se prueban con la situación real ejecutada en Ubuntu.
- **Glosario.** Un término nuevo por concepto definido, con `definicion` y `ejemplo`, sin duplicar los existentes. La definición usa solo términos ya definidos.

## 5. Programa temporal de verificación

Se escribe fuera del repositorio (carpeta temporal de la sesión), uno por subtema, y se pega su salida en el reporte. Comprueba:

1. **Orden de términos y sintaxis:** para cada término nuevo, en qué diapositiva se define y que haya **0 usos antes**, en diapositivas y en notas; lo mismo para cada comando o símbolo nuevo.
2. **Alcance:** 0 apariciones de lo que el alcance excluye (lista de palabras y comandos).
3. **Comandos contra la transcripción:** cada comando y cada línea de salida de los bloques del texto debe estar en la transcripción real.
4. **Duración** con la fórmula del validador, **importando `estimarMinutos` y `analizarPresentacion` de `src/lib/contenido/presentacion.ts`** (no con un contador propio: un contador que parte las palabras con guion o cuenta símbolos da cifras distintas): de 38 a 50 minutos.
5. **Preguntas:** 4 opciones, `error` en cada incorrecta, la correcta más larga en 0 de 3.
6. **Conceptos por diapositiva:** ninguna diapositiva define más de 2 términos nuevos.

## 6. Cierre

1. `contenido: parcial` en la unidad si todavía faltan subtemas (con descripción); se actualiza el plan (`subtemasPlan`) con el título real del subtema. No se tocan otras unidades ni las horas de la etapa.
2. Correr `typecheck`, `validate` (cada aviso explicado), `test`, `build`, `check:site`, `check:contrast` y `check:links`.
3. Agregar una prueba de navegador por subtema (`scripts/navegador/`): recorre todas las diapositivas a 1280 y 390 px, cuadros, términos, referencias con sus enlaces e insignias y el cuestionario respondible; y correr **toda** la batería con `npm run test:navegador`.
4. Actualizar `CONTEXTO.md` (estado de E0 y qué falta) y la sección «Decisiones y dudas» del esquema.
5. **Un commit por parte y uno por subtema, sin push.**
6. **Parada obligatoria.** Responder con: (1) lo hecho y la evidencia, (2) lo que quedó sin probar y qué debe correr el usuario, (3) lo decidido por cuenta propia, (4) dudas, (5) cómo verlo (URL con `npm run dev`), (6) por subtema: títulos de diapositivas, tabla de términos con su diapositiva de definición, consignas (tipo y qué pide), las 3 preguntas con sus opciones y el texto completo de la diapositiva 1 y de la más densa con su nota.
