# Esquema del subtema `e0-terminal-entorno-scripts` (paso C4)

Escrito junto con el texto, sin parada intermedia, por el mismo flujo de C2 y C3. Lo que sigue describe el contenido real de `content/`. El subtema es el quinto y último de la unidad `e0-terminal`.

## B1. Lector, alcance y entorno

### Lector

Estudiante de primer año de Ingeniería en Informática. Ya hizo los subtemas 1 a 4: se mueve por los directorios, crea archivos con `echo`, usa `>`, `>>`, `|` y `echo $?`, da permisos con `chmod u+x` y ejecuta con `./`, y controla procesos con `jobs`, Ctrl-C y `kill`. Desarrolla en Windows y practica en Ubuntu (WSL2).

Se da por sabido: lo de los subtemas 1 a 4, incluidos `$PATH` (subtema 2), `$?` (subtema 3) y los permisos y procesos del subtema 4.

### Alcance

**En `docs/referencia/e0-subtemas.md`:** variables de entorno; primer script de shell, condicionales y bucles. Referencias propuestas: The Linux Command Line, cap. 11, 24, 27 y 33; Missing Semester, clase 1 (el lenguaje del shell) y clase 2. Requiere los subtemas 3 y 4. Nivel F, 90 minutos en la lista (90 en este texto).

| Entra | No entra |
|---|---|
| Variables: `nombre=valor`, `$nombre`, comillas simples y dobles, `$(...)` | Funciones, arreglos, `read`, `case`, `while` y `until` |
| Variables de entorno: `printenv`, `export`, `unset`, valor solo para un comando | Archivos de inicio (`.bashrc`, `.profile`), `source`, `alias`, cambiar `PATH` |
| Qué es un script, el shebang, los comentarios, `exit` y el código de salida | `~/bin`, instalar scripts, `set -euo pipefail`, `trap`, `shift`, `getopts` |
| Argumentos: `$1` y `$#` | `$@`, `$0`, `$!` y los demás parámetros especiales |
| `if`, `else`, `fi`; `true`, `false`; `&&` y `||` (C5); `[ ]` con `-f`, `-d`, `-s`, `=`, `!=`, `-eq`, `-gt` | `[[ ]]`, `(( ))`, expresiones combinadas dentro de `[ ]` (`-a`, `-o`) |
| `for` con listas, llaves (`{1..3}`) y comodines | `for` estilo C, `seq`, sustitución de comandos dentro de la lista |

### Entorno y reglas de seguridad

Ubuntu en WSL2. Todos los scripts se crean **dentro de la carpeta de práctica**, con `echo` y `>>` (no se pide un editor). No se edita ningún archivo de inicio del shell ni se cambia `PATH`. Toda repetición es un `for` sobre una lista finita: nunca un bucle sin fin. Ningún ejemplo ni consigna usa `rm`; los scripts de ejemplo solo leen o escriben dentro de la carpeta de práctica. `$PATH` y `$?` se recuerdan de los subtemas 2 y 3 sin volver a definirlos.

## B2. Esquema diapositiva por diapositiva

### Resumen

| N.º | Título | Conceptos nuevos | Palabras (visibles + nota) |
|---|---|---|---|
| 1 | Guardar valores, automatizar comandos y decidir con el shell | — | 119 + 89 |
| 2 | Guardar un valor con nombre | variable; `nombre=valor`, `$nombre` | 137 + 40 |
| 3 | Comillas simples y dobles | comillas simples y dobles | 81 + 32 |
| 4 | Guardar la salida de un comando | `$(...)` | 111 + 36 |
| 5 | Variables de entorno | variable de entorno; `printenv` | 123 + 44 |
| 6 | export: pasar una variable a otros programas | `export`; `bash -c` | 124 + 30 |
| 7 | Un valor solo para un comando, y borrar una variable | asignación delante de un comando; `unset` | 95 + 35 |
| 8 | Un script: comandos guardados en un archivo | script; `.sh` | 126 + 43 |
| 9 | La primera línea: #!/bin/bash y los comentarios | shebang; comentarios (`#`) | 114 + 50 |
| 10 | El script es un proceso aparte | `exit`; el script como proceso hijo | 123 + 43 |
| 11 | Pasarle datos a un script | `$1`, `$#` | 81 + 37 |
| 12 | Decidir: if usa códigos de salida | condicional; `if`, `then`, `fi`; `true`, `false` | 123 + 36 |
| 13 | Preguntar con [ ]: archivos y carpetas | `[ ]`; `-f`, `-d`, `-s` | 114 + 38 |
| 14 | Comparar textos y números | `=`, `!=`, `-eq`, `-gt` | 91 + 39 |
| 15 | if y else dentro de un script | `else` | 134 + 38 |
| 16 | Encadenar con && y \|\| | `&&`, `\|\|` | 137 + 55 |
| 17 | Repetir: for | bucle; `for`, `do`, `done`; `{1..3}` | 129 + 35 |
| 18 | for sobre archivos | `for` con comodines | 122 + 42 |
| 19 | Ejemplo guiado: revisar archivos | — (ejemplo guiado) | 125 + 46 |
| 20 | Lectura | — | 20 + 49 |
| 21 | Cuándo conviene un script y cuándo no | — | 132 + 40 |
| 22 | Errores frecuentes: variables | — | 72 + 49 |
| 23 | Errores frecuentes: scripts y corchetes | — | 99 + 45 |
| 24 | Consignas | — | 101 + 57 |
| 25 | Cierre | — | 101 + 37 |

### Duración

Fórmula del validador (`estimarMinutos`, importada de `src/lib/contenido/presentacion.ts`): diapositivas × 0,5 + palabras (visibles y de `Note:`, solo las que tienen letra o número) / 130.

| Cálculo | Diapositivas | Palabras | Minutos |
|---|---|---|---|
| **Texto escrito** | 25 | 3819 | **41,9** |
| Rango pedido | — | — | 38 a 50 |

### Término, dónde se define y dónde se usa por primera vez

Generada y verificada por un programa temporal fuera del repositorio. Busca cada término, y cada comando o símbolo nuevo, fuera de los bloques de consola y en las notas; el resultado fue «0 usos antes de la definición». «entorno» como nombre de la carpeta `mkdir entorno` de la diapositiva 2 es un nombre de carpeta, no el término.

| Término | Se define en | Aparece (marcado) en | ¿Antes de definirse? |
|---|---|---|---|
| variable | 2 | 2 | No |
| variable de entorno | 5 | 5 | No |
| script | 8 | 8 | No |
| shebang | 9 | 9 | No |
| condicional | 12 | 12 | No |
| bucle | 17 | 17 | No |

## B3. Glosario borrador

| Término | Definición | Ejemplo |
|---|---|---|
| **variable** | Un nombre al que el {{t:shell}} asocia un valor guardado, que se usa después escribiendo un `$` delante del nombre. | Después de `saludo=Hola`, `echo $saludo` muestra Hola. |
| **variable de entorno** | Una {{t:variable}} que el {{t:shell}} le pasa a cada {{t:programa}} que lanza. | `HOME` y `USER` son variables de entorno; `printenv USER` muestra el valor de la segunda. |
| **script** | Un {{t:archivo-de-texto}} con {{t:comando}}s, uno por línea, que el {{t:shell}} ejecuta en orden. | Un archivo `hola.sh` con la línea `echo Hola` es un script de una línea. |
| **shebang** | La primera línea de un {{t:script}}: `#!` seguido de la ruta del {{t:programa}} que debe ejecutarlo. | `#!/bin/bash` indica que el script se ejecuta con bash. |
| **condicional** | Una instrucción que hace que el {{t:shell}} ejecute ciertos {{t:comando}}s solo si se cumple una condición. | `if [ -f nota.txt ]; then echo existe; fi` muestra «existe» solo si `nota.txt` es un archivo. |
| **bucle** | Una instrucción que hace que el {{t:shell}} repita {{t:comando}}s, una vez por cada elemento de una lista. | `for n in 1 2 3; do echo $n; done` repite el `echo` tres veces. |

Reutilizados de los subtemas anteriores: shell, programa, comando y archivo de texto.

## B4. Referencias

| Id | Recurso y parte | Cómo se verificó (en la fuente) | Tipo |
|---|---|---|---|
| `tlcl-entorno` | The Linux Command Line 25.12A, capítulo 11 | Índice del PDF: «What is Stored in the Environment?» p. 134, «Examining The Environment» p. 134, «Some Interesting Variables» p. 136, «How Is the Environment Established?» p. 137, «Exploring How Child Processes Inherit Their Environments» p. 140, «Launching a Program with a Temporary Environment» p. 142, «Modifying the Environment» p. 143. Se cita de la p. 134 a la 137 y de la 140 a la 142. Se leyó que las variables comunes no pasan a los hijos y que un hijo no cambia el entorno de su padre. Se excluyen los archivos de inicio y los editores. | Obligatoria. Inglés. |
| `tlcl-scripts` | The Linux Command Line 25.12A, capítulo 24 | Índice: «What are Shell Scripts?» p. 382, «Script File Format» p. 383, «Executable Permissions» p. 384, «Script File Location» p. 384, «Good Locations for Scripts» p. 386. Se cita de la p. 382 a la 384. Se leyó la definición de shebang y el `chmod`. Se excluye `~/bin` y la edición de `.bashrc` (pp. 385 y 386). | Obligatoria. Inglés. |
| `tlcl-if` | The Linux Command Line 25.12A, capítulo 27 | Índice: «if» p. 412, «Exit Status» p. 413, «Using test» p. 415, «File Expressions» p. 415, «String Expressions» p. 418, «Integer Expressions» p. 419, «A More Modern Version of test» p. 421. Se cita de la p. 412 a la 420. Se leyó que `if` evalúa el código de salida y que `[` y `test` son comandos. | Obligatoria. Inglés. |
| `tlcl-for` | The Linux Command Line 25.12A, capítulo 33 | Índice: «for: Traditional Shell Form» p. 493, «Why i?» p. 496, «for: C Language Form» p. 496. Se cita la p. 493 y la 494: `for i in A B C D`, llaves y comodines, y la advertencia sobre un comodín que no coincide. | Obligatoria. Inglés. |
| `ms-shell` | Missing Semester 2026, clase 1: <https://missing.csail.mit.edu/2026/course-shell/> | Se abrió la página el 2026-12-04. Sección «The shell language (bash)»: párrafos sobre `if`, `test`, `[ ]`, `for` y shebang. El script de ejemplo del final usa `stress --cpu 8 &` y un `while` que corre hasta que algo falla: queda fuera por las reglas de seguridad. | Opcional. Inglés. |
| `ms-entorno` | Missing Semester 2026, clase 2: <https://missing.csail.mit.edu/2026/command-line-environment/> | Se abrió la página el 2026-12-04. Secciones «Arguments» (`$1`, `$#`), «Environment variables» (`foo=bar`, comillas, `$(...)`, `printenv`, `export`, `unset`) y «Return codes» (`exit`, `$?`). En esa última sección siguen `&&`, `\|\|` y un `while read`, que se excluyen. | Obligatoria. Inglés. |

Los recursos son los que ya existen en `content/datos/recursos.yaml` (los dos con `acceso: gratuito`: The Linux Command Line y Missing Semester): no se agregó ninguno. `parteVerificada` es `true` en las seis porque la parte se comprobó abriendo la fuente. Las páginas de Missing Semester y el PDF 25.12A se leyeron de copias guardadas en una carpeta temporal fuera del repositorio; no se instaló nada.

## B5. Consignas

### Consigna 1 (predecir)

**Predecir variables.** Sin ejecutar nada, anotá qué va a mostrar cada `echo` y cada `bash -c` de esta secuencia. Para ejecutarla después, creá una carpeta nueva dentro de `practica` (por ejemplo, `consigna1`) y trabajá ahí.

```bash
a=uno
b="$a dos"
echo "$b"
echo '$b'
bash -c 'echo "[$b]"'
export b
bash -c 'echo "[$b]"'
b=otro
bash -c 'echo "[$b]"'
```

Después ejecutala y explicá cada diferencia entre tu predicción y lo que apareció.

**Para darla por resuelta:** las predicciones escritas antes de ejecutar, las salidas reales y una explicación de cada diferencia, o de por qué no hubo ninguna.

### Consigna 2 (romper)

Provocá a propósito tres problemas distintos con comandos de este subtema: uno en el que el shell diga que no encuentra un comando por una asignación mal escrita, otro en el que un script tuyo exista y no se ejecute, y otro en el que un `if` con corchetes o una comparación termine con un error del shell. Copiá cada comando y lo que pasó, señalá la causa, corregí la línea y mostrá que funciona. Trabajá dentro de `practica`, con archivos que hayas creado en esta consigna.

**Para darla por resuelta:** tres pares «comando con el problema y lo que pasó» y «comando corregido y resultado», con una frase sobre la causa de cada uno.

### Consigna 3 (explicar)

**Explicar con ejemplos propios.** Para alguien que recién empieza, explicá con tus palabras dos diferencias: una variable común y una variable de entorno, y las comillas simples y las dobles. Apoyate en comandos tuyos, ejecutados en tu carpeta de práctica, y decí qué muestran. Para la primera diferencia, usá `printenv` y `bash -c`.

**Para darla por resuelta:** los comandos ejecutados con lo que mostraron, y una explicación propia de cada diferencia. No vale copiar una definición.

### Consigna 4 (implementar)

**Escribir un script que recibe una carpeta.** Dentro de `practica`, creá una carpeta `consigna4` y trabajá solo ahí. Creá una carpeta `datos` con dos archivos de texto y una subcarpeta. Escribí un script `contar.sh`, con shebang, que reciba el nombre de una carpeta como argumento y haga esto: si no recibe ningún argumento, muestra cómo se usa y termina con el código 2; si lo que recibe no es una carpeta, lo dice y termina con el código 1; si es una carpeta, muestra cuántas entradas tiene y, para cada una, una línea que diga si es un archivo o no. Probalo con `datos`, con un nombre que no existe y sin argumentos, y mirá el código de salida de cada vez. El script solo lee: no debe crear, mover ni borrar nada.

**Para darla por resuelta:** el contenido de `contar.sh`, los tres comandos de prueba con lo que mostraron y el valor de `echo $?` después de cada uno.

### Consigna 5 (predecir)

**Predecir un script.** Sin ejecutar nada, anotá qué va a mostrar este script y qué número va a mostrar `echo $?` después de ejecutarlo. Para probarlo, creá una carpeta `consigna5` dentro de `practica` y guardalo ahí como `letras.sh`, con permiso de ejecución.

```bash
#!/bin/bash
for letra in a b c; do
  if [ "$letra" = "b" ]; then
    echo "$letra: la del medio"
  else
    echo "$letra: no es la del medio"
  fi
done
echo "listo"
exit 4
```

Después cambiá el `=` por `!=`, volvé a predecir y comparalo con lo que muestra.

**Para darla por resuelta:** las dos predicciones por escrito antes de ejecutar, las salidas reales y una explicación de cada diferencia, o de por qué no hubo ninguna.

## B6. Preguntas del cuestionario

### Pregunta q13: Escribís nombre=Ana, sin export, y después bash -c 'echo "[$nombre]"'. ¿Qué muestra y por qué?

Correcta: **a**. Una variable común vive solo en tu shell. bash -c lanza un shell hijo que recibe únicamente las variables de entorno, así que $nombre queda vacía y se ve []. Con export nombre se vería [Ana].

- **a)** Muestra [], porque la variable no se exportó y el proceso hijo no la recibe — _correcta_
- **b)** Muestra [Ana], porque todas las variables pasan a los programas que lanzás — _Error: Cree que toda variable llega a los hijos; solo llegan las exportadas._
- **c)** Da un error de sintaxis, porque bash -c no acepta variables entre comillas — _Error: Cree que el problema es de sintaxis; no hay error, la variable llega vacía._
- **d)** Muestra [$nombre] tal cual, porque las comillas simples de afuera impiden cualquier reemplazo — _Error: Confunde quién reemplaza: las comillas simples evitan que lo haga tu shell, pero el shell hijo sí reemplaza $nombre, y como no la recibió queda vacía._

### Pregunta q14: Un script tiene if [ -f "$1" ]; then echo si; fi y lo ejecutás con ./chequeo.sh carpeta1, donde carpeta1 es una carpeta que existe. ¿Qué pasa con el if?

Correcta: **c**. -f pregunta si el nombre es un archivo común, y carpeta1 es una carpeta, así que [ ] termina con 1, la condición es falsa y no se ejecuta el echo. Para carpetas se usa -d.

- **a)** Se cumple, porque -f solo comprueba que exista algo con ese nombre — _Error: Cree que -f solo mira que el nombre exista; pregunta por un archivo común._
- **b)** Da un error de sintaxis, porque el argumento de -f tiene que terminar en .txt — _Error: Inventa una exigencia sobre el nombre; -f no mira la extensión._
- **c)** No se cumple: -f pregunta por un archivo común y carpeta1 es una carpeta — _correcta_
- **d)** Se cumple, porque en Linux las carpetas también son archivos y -f las acepta — _Error: Mezcla la idea general de que todo es un archivo con lo que comprueba -f, que es un archivo común._

### Pregunta q15: En una carpeta sin ningún archivo .log ejecutás for f in *.log; do echo "$f"; done. ¿Qué muestra?

Correcta: **b**. Cuando un comodín no coincide con nada, el shell deja el patrón escrito tal cual. La lista tiene un solo elemento, *.log, y el bucle da una vuelta con ese texto. Por eso conviene comprobar con [ -f "$f" ] antes de usarlo.

- **a)** No muestra nada, porque la lista queda vacía y el bucle no da ninguna vuelta — _Error: Supone que sin coincidencias la lista queda vacía; el shell deja el patrón tal cual._
- **b)** Muestra *.log una vez: sin coincidencias, el shell deja el patrón escrito — _correcta_
- **c)** Muestra un error «No such file or directory», porque el shell avisa cuando un patrón no coincide — _Error: Cree que el shell avisa; en este caso no hay mensaje de error._
- **d)** Se repite sin fin hasta que apretes Ctrl-C, porque la lista no tiene un final claro — _Error: Cree que sin coincidencias el bucle no termina; la lista tiene un elemento y da una sola vuelta._

## B7. Verificación de comandos

> **Nota:** el usuario y el equipo reales fueron reemplazados por `estudiante` y `equipo`. La carpeta temporal de la sesión hace de directorio personal (`/home/estudiante`). La longitud del prompt puede cambiar, pero las salidas son las reales. Las únicas diferencias con una terminal normal son estas: `PATH` valía `/usr/local/bin:/usr/bin:/bin` (para que `echo $PATH` no mostrara las carpetas de Windows) y `HOME`, `USER` y `LOGNAME` eran los de la sesión de prueba. Los mensajes de `bash` son los de Ubuntu 26.04.1 LTS; los de otras versiones pueden variar un poco.

### Cómo se hizo

- Sesiones interactivas reales en un pseudo-terminal (`pty`) dentro de Ubuntu 26.04.1 LTS sobre WSL2. Un programa temporal fuera del repositorio escribió cada comando y esperó el prompt.
- Cada sesión corrió en una carpeta temporal de Linux creada con `tempfile.mkdtemp`, con `HOME` apuntando adentro, sin archivos de inicio (`--norc --noprofile`) y sin historial (`HISTFILE=/dev/null`). La carpeta se borró al terminar («carpeta temporal borrada: True»).
- Todo se creó **dentro** de esa carpeta. No se ejecutó `sudo`, `rm`, `kill` ni ningún bucle sin fin; no se tocó `.bashrc` ni ningún archivo de inicio; no se instaló nada ni se tocó Windows ni el repositorio. El programa de verificación rechaza cualquier comando del guion con `rm`, `kill`, `sudo`, `while`, `until`, `sleep`, archivos de inicio o `~/bin`.
- Al final se comprobó que `~/.bash_history` quedó igual (mismo tamaño y fecha: `998 1796166860` antes y después), que no quedó ningún proceso `sleep` ni carpeta `sesion-*` en `/tmp`.
- Un verificador compara cada comando y cada `consola` del texto con la transcripción real: 125 comandos y 20 consolas, sin diferencias.

### Comandos

| Comando | Dónde se usa | Estado |
|---|---|---|
| `mkdir entorno` | 2 | Ejecutado |
| `cd entorno` | 2 | Ejecutado |
| `saludo=Hola` | 2 | Ejecutado |
| `echo $saludo` | 2 | Ejecutado |
| `echo "$saludo, mundo"` | 2 | Ejecutado |
| `saludo=Chau` | 2 | Ejecutado |
| `nombre="Ana Pérez"` | 3 | Ejecutado |
| `echo "Hola, $nombre"` | 3 | Ejecutado |
| `echo 'Hola, $nombre'` | 3 | Ejecutado |
| `cantidad=$(ls \| wc -l)` | 4 | Ejecutado |
| `echo "Hay $cantidad archivos"` | 4 | Ejecutado |
| `touch uno.txt dos.txt` | 4 | Ejecutado |
| `echo "Sigue valiendo $cantidad"` | 4 | Ejecutado |
| `echo "Ahora hay $cantidad archivos"` | 4 | Ejecutado |
| `echo $HOME` | 5 | Ejecutado |
| `echo $USER` | 5 | Ejecutado |
| `printenv USER` | 5 | Ejecutado |
| `printenv saludo` | 5 | Ejecutado |
| `echo $?` | 5 | Ejecutado |
| `echo $PATH` | 5 | Ejecutado |
| `color=azul` | 6 | Ejecutado |
| `bash -c 'echo "color: [$color]"'` | 6 | Ejecutado |
| `export color` | 6 | Ejecutado |
| `printenv color` | 6 | Ejecutado |
| `MENSAJE=hola bash -c 'echo "mensaje: $MENSAJE"'` | 7 | Ejecutado |
| `echo "afuera: [$MENSAJE]"` | 7 | Ejecutado |
| `unset color` | 7 | Ejecutado |
| `echo "color: [$color]"` | 7 | Ejecutado |
| `bash -c 'echo "color: [$color]"'` | 7 | Ejecutado |
| `echo 'echo Hola desde un script' > hola.sh` | 8 | Ejecutado |
| `echo 'ls /usr \| wc -l' >> hola.sh` | 8 | Ejecutado |
| `cat hola.sh` | 8 | Ejecutado |
| `./hola.sh` | 8 | Ejecutado |
| `chmod u+x hola.sh` | 8 | Ejecutado |
| `echo '#!/bin/bash' > saludo.sh` | 9 | Ejecutado |
| `echo '# Muestra un saludo' >> saludo.sh` | 9 | Ejecutado |
| `echo 'echo Hola, soy un script' >> saludo.sh` | 9 | Ejecutado |
| `cat saludo.sh` | 9 | Ejecutado |
| `chmod u+x saludo.sh` | 9 | Ejecutado |
| `./saludo.sh` | 9 | Ejecutado |
| `echo '#!/bin/bash' > cambia.sh` | 10 | Ejecutado |
| `echo 'nombre=Script' >> cambia.sh` | 10 | Ejecutado |
| `echo 'echo "adentro: $nombre"' >> cambia.sh` | 10 | Ejecutado |
| `echo 'exit 3' >> cambia.sh` | 10 | Ejecutado |
| `chmod u+x cambia.sh` | 10 | Ejecutado |
| `nombre=Terminal` | 10 | Ejecutado |
| `./cambia.sh` | 10 | Ejecutado |
| `echo $?` | 10 | Ejecutado |
| `echo "afuera: $nombre"` | 10 | Ejecutado |
| `echo '#!/bin/bash' > args.sh` | 11 | Ejecutado |
| `echo 'echo "Primero: [$1]"' >> args.sh` | 11 | Ejecutado |
| `echo 'echo "Cantidad: $#"' >> args.sh` | 11 | Ejecutado |
| `chmod u+x args.sh` | 11 | Ejecutado |
| `./args.sh uno dos tres` | 11 | Ejecutado |
| `./args.sh` | 11 | Ejecutado |
| `if true; then echo "se cumple"; fi` | 12 | Ejecutado |
| `if false; then echo "no se imprime"; fi` | 12 | Ejecutado |
| `if ls hola.sh > /dev/null; then echo "hola.sh existe"; fi` | 12 | Ejecutado |
| `[ -f hola.sh ]` | 13 | Ejecutado |
| `echo $?` | 13 | Ejecutado |
| `[ -f noexiste ]` | 13 | Ejecutado |
| `[ -d . ]` | 13 | Ejecutado |
| `[ -s uno.txt ]` | 13 | Ejecutado |
| `if [ -f hola.sh ]; then echo "hola.sh es un archivo"; fi` | 13 | Ejecutado |
| `a=5` | 14 | Ejecutado |
| `[ "$a" -gt 3 ]` | 14 | Ejecutado |
| `echo $?` | 14 | Ejecutado |
| `[ "$a" -eq 7 ]` | 14 | Ejecutado |
| `nombre=Ana` | 14 | Ejecutado |
| `[ "$nombre" = "Ana" ]` | 14 | Ejecutado |
| `[ "$nombre" != "Ana" ]` | 14 | Ejecutado |
| `echo '#!/bin/bash' > chequeo.sh` | 15 | Ejecutado |
| `echo 'if [ -f "$1" ]; then' >> chequeo.sh` | 15 | Ejecutado |
| `echo '  echo "$1 existe"' >> chequeo.sh` | 15 | Ejecutado |
| `echo 'else' >> chequeo.sh` | 15 | Ejecutado |
| `echo '  echo "$1 no existe"' >> chequeo.sh` | 15 | Ejecutado |
| `echo 'fi' >> chequeo.sh` | 15 | Ejecutado |
| `chmod u+x chequeo.sh` | 15 | Ejecutado |
| `cat chequeo.sh` | 15 | Ejecutado |
| `./chequeo.sh hola.sh` | 15 | Ejecutado |
| `./chequeo.sh nada.txt` | 15 | Ejecutado |
| `[ -f hola.sh ] && echo "hola.sh existe"` | 16 | Ejecutado |
| `[ -f nada.txt ] && echo "nada.txt existe"` | 16 | Ejecutado |
| `echo $?` | 16 | Ejecutado |
| `[ -f nada.txt ] \|\| echo "nada.txt no existe"` | 16 | Ejecutado |
| `[ -d datos ] \|\| mkdir datos` | 16 | Ejecutado |
| `[ -d datos ] && echo "datos existe"` | 16 | Ejecutado |
| `for n in 1 2 3; do echo "vuelta $n"; done` | 17 | Ejecutado |
| `for n in {1..3}; do echo "otra vuelta $n"; done` | 17 | Ejecutado |
| `for color in rojo verde azul; do echo "color: $color"; done` | 17 | Ejecutado |
| `echo hola > uno.txt` | 18 | Ejecutado |
| `for f in *.txt; do echo "$f"; done` | 18 | Ejecutado |
| `for f in *.zip; do echo "$f"; done` | 18 | Ejecutado |
| `for f in *.txt; do echo "$f: $(wc -l < "$f") líneas"; done` | 18 | Ejecutado |
| `echo '#!/bin/bash' > revisar.sh` | 19 | Ejecutado |
| `echo 'for f in *.txt; do' >> revisar.sh` | 19 | Ejecutado |
| `echo '  if [ -s "$f" ]; then' >> revisar.sh` | 19 | Ejecutado |
| `echo '    echo "$f tiene contenido"' >> revisar.sh` | 19 | Ejecutado |
| `echo '  else' >> revisar.sh` | 19 | Ejecutado |
| `echo '    echo "$f está vacío"' >> revisar.sh` | 19 | Ejecutado |
| `echo '  fi' >> revisar.sh` | 19 | Ejecutado |
| `echo 'done' >> revisar.sh` | 19 | Ejecutado |
| `chmod u+x revisar.sh` | 19 | Ejecutado |
| `./revisar.sh` | 19 | Ejecutado |
| `animal = gato` | 22 | Ejecutado |
| `nombre=Ana Pérez` | 22 | Ejecutado |
| `echo "[$noexiste]"` | 22 | Ejecutado |
| `echo $?` | 22 | Ejecutado |
| `echo 'echo hola' > nuevo.sh` | 23 | Ejecutado |
| `./nuevo.sh` | 23 | Ejecutado |
| `hola.sh` | 23 | Ejecutado |
| `[-f hola.sh]` | 23 | Ejecutado |
| `[ -f hola.sh` | 23 | Ejecutado |
| `vacia=` | 23 | Ejecutado |
| `[ $vacia = x ]` | 23 | Ejecutado |
| `.bashrc` y `~/bin` | 19 (nota de lectura) y 20 | **No ejecutado**: solo se nombran para decir que no se usan |
| `stress --cpu 8 &` y el `while` de la clase 1 | referencia `ms-shell` | **No ejecutado**: queda fuera del uso |

### Transcripción real de la presentación

Cada bloque `## diapositiva N` es lo que se escribió para esa diapositiva. Los números siguen el texto final.

```text
estudiante@equipo:~/practica$ 
## diapositiva 2
mkdir entorno
estudiante@equipo:~/practica$ cd entorno
estudiante@equipo:~/practica/entorno$ saludo=Hola
estudiante@equipo:~/practica/entorno$ echo $saludo
Hola
estudiante@equipo:~/practica/entorno$ echo "$saludo, mundo"
Hola, mundo
estudiante@equipo:~/practica/entorno$ saludo=Chau
estudiante@equipo:~/practica/entorno$ echo $saludo
Chau
estudiante@equipo:~/practica/entorno$ 
## diapositiva 3
nombre="Ana Pérez"
estudiante@equipo:~/practica/entorno$ echo "Hola, $nombre"
Hola, Ana Pérez
estudiante@equipo:~/practica/entorno$ echo 'Hola, $nombre'
Hola, $nombre
estudiante@equipo:~/practica/entorno$ 
## diapositiva 4
cantidad=$(ls | wc -l)
estudiante@equipo:~/practica/entorno$ echo "Hay $cantidad archivos"
Hay 0 archivos
estudiante@equipo:~/practica/entorno$ touch uno.txt dos.txt
estudiante@equipo:~/practica/entorno$ echo "Sigue valiendo $cantidad"
Sigue valiendo 0
estudiante@equipo:~/practica/entorno$ cantidad=$(ls | wc -l)
estudiante@equipo:~/practica/entorno$ echo "Ahora hay $cantidad archivos"
Ahora hay 2 archivos
estudiante@equipo:~/practica/entorno$ 
## diapositiva 5
echo $HOME
/home/estudiante
estudiante@equipo:~/practica/entorno$ echo $USER
estudiante
estudiante@equipo:~/practica/entorno$ printenv USER
estudiante
estudiante@equipo:~/practica/entorno$ printenv saludo
estudiante@equipo:~/practica/entorno$ echo $?
1
estudiante@equipo:~/practica/entorno$ echo $PATH
/usr/local/bin:/usr/bin:/bin
estudiante@equipo:~/practica/entorno$ 
## diapositiva 6
color=azul
estudiante@equipo:~/practica/entorno$ bash -c 'echo "color: [$color]"'
color: []
estudiante@equipo:~/practica/entorno$ export color
estudiante@equipo:~/practica/entorno$ bash -c 'echo "color: [$color]"'
color: [azul]
estudiante@equipo:~/practica/entorno$ printenv color
azul
estudiante@equipo:~/practica/entorno$ 
## diapositiva 7
MENSAJE=hola bash -c 'echo "mensaje: $MENSAJE"'
mensaje: hola
estudiante@equipo:~/practica/entorno$ echo "afuera: [$MENSAJE]"
afuera: []
estudiante@equipo:~/practica/entorno$ unset color
estudiante@equipo:~/practica/entorno$ echo "color: [$color]"
color: []
estudiante@equipo:~/practica/entorno$ bash -c 'echo "color: [$color]"'
color: []
estudiante@equipo:~/practica/entorno$ 
## diapositiva 8
echo 'echo Hola desde un script' > hola.sh
estudiante@equipo:~/practica/entorno$ echo 'ls /usr | wc -l' >> hola.sh
estudiante@equipo:~/practica/entorno$ cat hola.sh
echo Hola desde un script
ls /usr | wc -l
estudiante@equipo:~/practica/entorno$ ./hola.sh
bash: ./hola.sh: Permission denied
estudiante@equipo:~/practica/entorno$ chmod u+x hola.sh
estudiante@equipo:~/practica/entorno$ ./hola.sh
Hola desde un script
10
estudiante@equipo:~/practica/entorno$ 
## diapositiva 9
echo '#!/bin/bash' > saludo.sh
estudiante@equipo:~/practica/entorno$ echo '# Muestra un saludo' >> saludo.sh
estudiante@equipo:~/practica/entorno$ echo 'echo Hola, soy un script' >> saludo.sh
estudiante@equipo:~/practica/entorno$ cat saludo.sh
#!/bin/bash
# Muestra un saludo
echo Hola, soy un script
estudiante@equipo:~/practica/entorno$ chmod u+x saludo.sh
estudiante@equipo:~/practica/entorno$ ./saludo.sh
Hola, soy un script
estudiante@equipo:~/practica/entorno$ 
## diapositiva 10
echo '#!/bin/bash' > cambia.sh
estudiante@equipo:~/practica/entorno$ echo 'nombre=Script' >> cambia.sh
estudiante@equipo:~/practica/entorno$ echo 'echo "adentro: $nombre"' >> cambia.sh
estudiante@equipo:~/practica/entorno$ echo 'exit 3' >> cambia.sh
estudiante@equipo:~/practica/entorno$ chmod u+x cambia.sh
estudiante@equipo:~/practica/entorno$ nombre=Terminal
estudiante@equipo:~/practica/entorno$ ./cambia.sh
adentro: Script
estudiante@equipo:~/practica/entorno$ echo $?
3
estudiante@equipo:~/practica/entorno$ echo "afuera: $nombre"
afuera: Terminal
estudiante@equipo:~/practica/entorno$ 
## diapositiva 11
echo '#!/bin/bash' > args.sh
estudiante@equipo:~/practica/entorno$ echo 'echo "Primero: [$1]"' >> args.sh
estudiante@equipo:~/practica/entorno$ echo 'echo "Cantidad: $#"' >> args.sh
estudiante@equipo:~/practica/entorno$ chmod u+x args.sh
estudiante@equipo:~/practica/entorno$ ./args.sh uno dos tres
Primero: [uno]
Cantidad: 3
estudiante@equipo:~/practica/entorno$ ./args.sh
Primero: []
Cantidad: 0
estudiante@equipo:~/practica/entorno$ 
## diapositiva 12
if true; then echo "se cumple"; fi
se cumple
estudiante@equipo:~/practica/entorno$ if false; then echo "no se imprime"; fi
estudiante@equipo:~/practica/entorno$ if ls hola.sh > /dev/null; then echo "hola.sh existe"; fi
hola.sh existe
estudiante@equipo:~/practica/entorno$ 
## diapositiva 13
[ -f hola.sh ]
estudiante@equipo:~/practica/entorno$ echo $?
0
estudiante@equipo:~/practica/entorno$ [ -f noexiste ]
estudiante@equipo:~/practica/entorno$ echo $?
1
estudiante@equipo:~/practica/entorno$ [ -d . ]
estudiante@equipo:~/practica/entorno$ echo $?
0
estudiante@equipo:~/practica/entorno$ [ -s uno.txt ]
estudiante@equipo:~/practica/entorno$ echo $?
1
estudiante@equipo:~/practica/entorno$ if [ -f hola.sh ]; then echo "hola.sh es un archivo"; fi
hola.sh es un archivo
estudiante@equipo:~/practica/entorno$ 
## diapositiva 14
a=5
estudiante@equipo:~/practica/entorno$ [ "$a" -gt 3 ]
estudiante@equipo:~/practica/entorno$ echo $?
0
estudiante@equipo:~/practica/entorno$ [ "$a" -eq 7 ]
estudiante@equipo:~/practica/entorno$ echo $?
1
estudiante@equipo:~/practica/entorno$ nombre=Ana
estudiante@equipo:~/practica/entorno$ [ "$nombre" = "Ana" ]
estudiante@equipo:~/practica/entorno$ echo $?
0
estudiante@equipo:~/practica/entorno$ [ "$nombre" != "Ana" ]
estudiante@equipo:~/practica/entorno$ echo $?
1
estudiante@equipo:~/practica/entorno$ 
## diapositiva 15
echo '#!/bin/bash' > chequeo.sh
estudiante@equipo:~/practica/entorno$ echo 'if [ -f "$1" ]; then' >> chequeo.sh
estudiante@equipo:~/practica/entorno$ echo '  echo "$1 existe"' >> chequeo.sh
estudiante@equipo:~/practica/entorno$ echo 'else' >> chequeo.sh
estudiante@equipo:~/practica/entorno$ echo '  echo "$1 no existe"' >> chequeo.sh
estudiante@equipo:~/practica/entorno$ echo 'fi' >> chequeo.sh
estudiante@equipo:~/practica/entorno$ chmod u+x chequeo.sh
estudiante@equipo:~/practica/entorno$ cat chequeo.sh
#!/bin/bash
if [ -f "$1" ]; then
  echo "$1 existe"
else
  echo "$1 no existe"
fi
estudiante@equipo:~/practica/entorno$ ./chequeo.sh hola.sh
hola.sh existe
estudiante@equipo:~/practica/entorno$ ./chequeo.sh nada.txt
nada.txt no existe
estudiante@equipo:~/practica/entorno$ 
## diapositiva 16
[ -f hola.sh ] && echo "hola.sh existe"
hola.sh existe
estudiante@equipo:~/practica/entorno$ [ -f nada.txt ] && echo "nada.txt existe"
estudiante@equipo:~/practica/entorno$ echo $?
1
estudiante@equipo:~/practica/entorno$ [ -f nada.txt ] || echo "nada.txt no existe"
nada.txt no existe
estudiante@equipo:~/practica/entorno$ [ -d datos ] || mkdir datos
estudiante@equipo:~/practica/entorno$ [ -d datos ] && echo "datos existe"
datos existe
estudiante@equipo:~/practica/entorno$ 
## diapositiva 17
for n in 1 2 3; do echo "vuelta $n"; done
vuelta 1
vuelta 2
vuelta 3
estudiante@equipo:~/practica/entorno$ for n in {1..3}; do echo "otra vuelta $n"; done
otra vuelta 1
otra vuelta 2
otra vuelta 3
estudiante@equipo:~/practica/entorno$ for color in rojo verde azul; do echo "color: $color"; done
color: rojo
color: verde
color: azul
estudiante@equipo:~/practica/entorno$ 
## diapositiva 18
echo hola > uno.txt
estudiante@equipo:~/practica/entorno$ for f in *.txt; do echo "$f"; done
dos.txt
uno.txt
estudiante@equipo:~/practica/entorno$ for f in *.zip; do echo "$f"; done
*.zip
estudiante@equipo:~/practica/entorno$ for f in *.txt; do echo "$f: $(wc -l < "$f") líneas"; done
dos.txt: 0 líneas
uno.txt: 1 líneas
estudiante@equipo:~/practica/entorno$ 
## diapositiva 19
echo '#!/bin/bash' > revisar.sh
estudiante@equipo:~/practica/entorno$ echo 'for f in *.txt; do' >> revisar.sh
estudiante@equipo:~/practica/entorno$ echo '  if [ -s "$f" ]; then' >> revisar.sh
estudiante@equipo:~/practica/entorno$ echo '    echo "$f tiene contenido"' >> revisar.sh
estudiante@equipo:~/practica/entorno$ echo '  else' >> revisar.sh
estudiante@equipo:~/practica/entorno$ echo '    echo "$f está vacío"' >> revisar.sh
estudiante@equipo:~/practica/entorno$ echo '  fi' >> revisar.sh
estudiante@equipo:~/practica/entorno$ echo 'done' >> revisar.sh
estudiante@equipo:~/practica/entorno$ chmod u+x revisar.sh
estudiante@equipo:~/practica/entorno$ ./revisar.sh
dos.txt está vacío
uno.txt tiene contenido
estudiante@equipo:~/practica/entorno$ 
## diapositiva 22
animal = gato
bash: animal: command not found
estudiante@equipo:~/practica/entorno$ nombre=Ana Pérez
bash: Pérez: command not found
estudiante@equipo:~/practica/entorno$ echo "[$noexiste]"
[]
estudiante@equipo:~/practica/entorno$ echo $?
0
estudiante@equipo:~/practica/entorno$ 
## diapositiva 23
echo 'echo hola' > nuevo.sh
estudiante@equipo:~/practica/entorno$ ./nuevo.sh
bash: ./nuevo.sh: Permission denied
estudiante@equipo:~/practica/entorno$ hola.sh
bash: hola.sh: command not found
estudiante@equipo:~/practica/entorno$ [-f hola.sh]
bash: [-f: command not found
estudiante@equipo:~/practica/entorno$ [ -f hola.sh
bash: [: missing `]'
estudiante@equipo:~/practica/entorno$ vacia=
estudiante@equipo:~/practica/entorno$ [ $vacia = x ]
bash: [: =: unary operator expected
estudiante@equipo:~/practica/entorno$ 
```

### Transcripción real de las consignas

Se ejecutó cada consigna en una carpeta nueva para comprobar que lo que pide se puede hacer y que da un resultado. La consigna 3 (explicar) no tiene comandos propios.

```text
estudiante@equipo:~/practica$ 
## consigna 1
mkdir consigna1
estudiante@equipo:~/practica$ cd consigna1
estudiante@equipo:~/practica/consigna1$ a=uno
estudiante@equipo:~/practica/consigna1$ b="$a dos"
estudiante@equipo:~/practica/consigna1$ echo "$b"
uno dos
estudiante@equipo:~/practica/consigna1$ echo '$b'
$b
estudiante@equipo:~/practica/consigna1$ bash -c 'echo "[$b]"'
[]
estudiante@equipo:~/practica/consigna1$ export b
estudiante@equipo:~/practica/consigna1$ bash -c 'echo "[$b]"'
[uno dos]
estudiante@equipo:~/practica/consigna1$ b=otro
estudiante@equipo:~/practica/consigna1$ bash -c 'echo "[$b]"'
[otro]
estudiante@equipo:~/practica/consigna1$ cd ..
estudiante@equipo:~/practica$ 
## consigna 2
mkdir consigna2
estudiante@equipo:~/practica$ cd consigna2
estudiante@equipo:~/practica/consigna2$ mensaje = hola
bash: mensaje: command not found
estudiante@equipo:~/practica/consigna2$ echo 'echo hola' > saluda.sh
estudiante@equipo:~/practica/consigna2$ ./saluda.sh
bash: ./saluda.sh: Permission denied
estudiante@equipo:~/practica/consigna2$ echo '#!/bin/bash' > mira.sh
estudiante@equipo:~/practica/consigna2$ echo 'if [ -f "$1" ]' >> mira.sh
estudiante@equipo:~/practica/consigna2$ echo '  echo "existe"' >> mira.sh
estudiante@equipo:~/practica/consigna2$ echo 'fi' >> mira.sh
estudiante@equipo:~/practica/consigna2$ chmod u+x mira.sh
estudiante@equipo:~/practica/consigna2$ ./mira.sh mira.sh
./mira.sh: line 4: syntax error near unexpected token `fi'
./mira.sh: line 4: `fi'
estudiante@equipo:~/practica/consigna2$ cd ..
estudiante@equipo:~/practica$ 
## consigna 4
mkdir consigna4
estudiante@equipo:~/practica$ cd consigna4
estudiante@equipo:~/practica/consigna4$ mkdir datos
estudiante@equipo:~/practica/consigna4$ echo uno > datos/a.txt
estudiante@equipo:~/practica/consigna4$ echo dos > datos/b.txt
estudiante@equipo:~/practica/consigna4$ mkdir datos/sub
estudiante@equipo:~/practica/consigna4$ echo '#!/bin/bash' > contar.sh
estudiante@equipo:~/practica/consigna4$ echo 'if [ "$#" -eq 0 ]; then' >> contar.sh
estudiante@equipo:~/practica/consigna4$ echo '  echo "Uso: ./contar.sh carpeta"' >> contar.sh
estudiante@equipo:~/practica/consigna4$ echo '  exit 2' >> contar.sh
estudiante@equipo:~/practica/consigna4$ echo 'fi' >> contar.sh
estudiante@equipo:~/practica/consigna4$ echo 'if [ -d "$1" ]; then' >> contar.sh
estudiante@equipo:~/practica/consigna4$ echo '  echo "Entradas en $1: $(ls "$1" | wc -l)"' >> contar.sh
estudiante@equipo:~/practica/consigna4$ echo '  for f in "$1"/*; do' >> contar.sh
estudiante@equipo:~/practica/consigna4$ echo '    if [ -f "$f" ]; then' >> contar.sh
estudiante@equipo:~/practica/consigna4$ echo '      echo "archivo: $f"' >> contar.sh
estudiante@equipo:~/practica/consigna4$ echo '    else' >> contar.sh
estudiante@equipo:~/practica/consigna4$ echo '      echo "otra cosa: $f"' >> contar.sh
estudiante@equipo:~/practica/consigna4$ echo '    fi' >> contar.sh
estudiante@equipo:~/practica/consigna4$ echo '  done' >> contar.sh
estudiante@equipo:~/practica/consigna4$ echo 'else' >> contar.sh
estudiante@equipo:~/practica/consigna4$ echo '  echo "No es una carpeta: $1"' >> contar.sh
estudiante@equipo:~/practica/consigna4$ echo '  exit 1' >> contar.sh
estudiante@equipo:~/practica/consigna4$ echo 'fi' >> contar.sh
estudiante@equipo:~/practica/consigna4$ chmod u+x contar.sh
estudiante@equipo:~/practica/consigna4$ ./contar.sh datos
Entradas en datos: 3
archivo: datos/a.txt
archivo: datos/b.txt
otra cosa: datos/sub
estudiante@equipo:~/practica/consigna4$ echo $?
0
estudiante@equipo:~/practica/consigna4$ ./contar.sh nada
No es una carpeta: nada
estudiante@equipo:~/practica/consigna4$ echo $?
1
estudiante@equipo:~/practica/consigna4$ ./contar.sh
Uso: ./contar.sh carpeta
estudiante@equipo:~/practica/consigna4$ echo $?
2
estudiante@equipo:~/practica/consigna4$ cd ..
estudiante@equipo:~/practica$ 
## consigna 5
mkdir consigna5
estudiante@equipo:~/practica$ cd consigna5
estudiante@equipo:~/practica/consigna5$ echo '#!/bin/bash' > letras.sh
estudiante@equipo:~/practica/consigna5$ echo 'for letra in a b c; do' >> letras.sh
estudiante@equipo:~/practica/consigna5$ echo '  if [ "$letra" = "b" ]; then' >> letras.sh
estudiante@equipo:~/practica/consigna5$ echo '    echo "$letra: la del medio"' >> letras.sh
estudiante@equipo:~/practica/consigna5$ echo '  else' >> letras.sh
estudiante@equipo:~/practica/consigna5$ echo '    echo "$letra: no es la del medio"' >> letras.sh
estudiante@equipo:~/practica/consigna5$ echo '  fi' >> letras.sh
estudiante@equipo:~/practica/consigna5$ echo 'done' >> letras.sh
estudiante@equipo:~/practica/consigna5$ echo 'echo "listo"' >> letras.sh
estudiante@equipo:~/practica/consigna5$ echo 'exit 4' >> letras.sh
estudiante@equipo:~/practica/consigna5$ chmod u+x letras.sh
estudiante@equipo:~/practica/consigna5$ ./letras.sh
a: no es la del medio
b: la del medio
c: no es la del medio
listo
estudiante@equipo:~/practica/consigna5$ echo $?
4
estudiante@equipo:~/practica/consigna5$ exit
exit
carpeta temporal borrada: True
```

### Transcripción real de las preguntas

Para comprobar lo que afirman q13, q14 y q15.

```text
estudiante@equipo:~/practica$ 
## pregunta q13
nombre=Ana
estudiante@equipo:~/practica$ bash -c 'echo "[$nombre]"'
[]
estudiante@equipo:~/practica$ export nombre
estudiante@equipo:~/practica$ bash -c 'echo "[$nombre]"'
[Ana]
estudiante@equipo:~/practica$ 
## pregunta q14
mkdir carpeta1
estudiante@equipo:~/practica$ echo '#!/bin/bash' > chequeo.sh
estudiante@equipo:~/practica$ echo 'if [ -f "$1" ]; then echo si; fi' >> chequeo.sh
estudiante@equipo:~/practica$ chmod u+x chequeo.sh
estudiante@equipo:~/practica$ ./chequeo.sh carpeta1
estudiante@equipo:~/practica$ echo $?
0
estudiante@equipo:~/practica$ [ -f carpeta1 ]
estudiante@equipo:~/practica$ echo $?
1
estudiante@equipo:~/practica$ [ -d carpeta1 ]
estudiante@equipo:~/practica$ echo $?
0
estudiante@equipo:~/practica$ 
## pregunta q15
for f in *.log; do echo "$f"; done
*.log
estudiante@equipo:~/practica$ exit
exit
carpeta temporal borrada: True
```

## B8. Decisiones y dudas

### Decisiones que tomé

1. **`requiere`: los subtemas 3 y 4.** El 3 por `>` y `echo $?`, y el 4 por `chmod u+x`, `./` y el proceso hijo. La fila del plan de `unidad.md` lo dice igual.
2. **Los scripts se arman con `echo` y `>>`.** No se pide un editor. Cada línea se escribe con comillas simples para que el `$` quede literal. Es más largo que un editor, pero no suma conceptos.
3. **`$PATH` y `$?` no se redefinen.** Aparecen como recordatorio (diapositivas 5 y 10 a 13) y sin nuevo concepto.
4. **Solo `for`.** Los bucles `while` y `until` quedan afuera: el plan de lecturas (cap. 33) cubre `for`, y un `while` mal escrito puede no terminar. `for` siempre termina, porque la lista es finita.
5. **Solo `[ ]`, sin `[[ ]]`.** Alcanza con una forma de condición. `&&` y `||` entraron en C5 en una diapositiva propia (la 16), con comandos de lectura o que solo escriben en la carpeta de práctica, y sin términos nuevos del glosario.
6. **`bash -c` para mostrar el entorno de un hijo.** Es la forma más corta y se explica como «otro shell que ejecuta el texto y termina», sin usar `ps`.
7. **Un solo `exit` con número.** Se presenta en el script que devuelve un código, junto con `$?` del subtema 3.
8. **Las consolas del guion quedaron sin el `exit` final de la sesión.** El `exit` con que se cierra la sesión de prueba no es parte de lo que se enseña, así que no se pegó.
9. **Referencias.** `ms-shell` es opcional porque su script de ejemplo usa un programa que consume procesador y una repetición que puede no terminar; `ms-entorno` es obligatoria porque es la única fuente listada que trae `$1` y `$#`.
10. **`unidad.md` pasa a `escrita`.** Con 5 subtemas y 15 preguntas el validador acepta la unidad (mínimo 8, máximo `max(12, 3 × 5) = 15`); se agregó `terminos` con los 49 términos de los cinco subtemas.
11. **Preguntas.** q13, q14 y q15; las respuestas correctas son a, c y b y no son la opción más larga.
12. **`minutosEstimados: 90`.** Coincide con el plan. La presentación da 41,9 minutos.

### Dudas

1. **`.bashrc` y las variables que duran.** La consigna no pide tocar archivos de inicio y la diapositiva 21 lo dice. Si querés que se enseñe a dejar una variable fija, hace falta un subtema o una diapositiva con una copia de seguridad previa.
2. **Comillas.** El texto dice que `"$nombre"` se escribe «casi siempre» con comillas dobles. La razón de fondo (separación de palabras) se ve solo en los errores de la diapositiva 23.
3. **Densidad.** 25 diapositivas y 41,9 minutos: dentro del rango de 38 a 50, con unos 8 minutos de margen frente al tope.
4. **`&&` y `||`.** `a && b || c` no es un `if/else` (si `b` falla, corre `c`); la diapositiva no lo trata y manda a `if` y `else` cuando hay dos caminos.
