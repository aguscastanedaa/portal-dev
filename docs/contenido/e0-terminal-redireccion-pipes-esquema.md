# Esquema del subtema `e0-terminal-redireccion-pipes` (paso C2)

Escrito junto con el texto, sin parada intermedia: el usuario pidió este flujo por calendario (entrega del 11 de diciembre). Lo que sigue describe el contenido real de `content/`. El subtema es el tercero de la unidad `e0-terminal`.

## B1. Lector, alcance y entorno

### Lector

Estudiante de primer año de Ingeniería en Informática. Ya hizo los subtemas 1 y 2: se mueve por los directorios, crea, copia, mueve y borra archivos en una carpeta de práctica, y sabe que el shell busca los programas en PATH. Desarrolla en Windows y practica en Ubuntu (WSL2).

Se da por sabido: lo del subtema 1; `file`, `cat`, `less`, `mkdir`, `touch`, `cp`, `mv`, `rm`, `rm -r`, los comodines `*` y `?`, `type`, `which`, `help`, PATH y los comandos internos.

### Alcance

**En `docs/referencia/e0-subtemas.md`:** stdin, stdout y stderr; redirección; tuberías; códigos de salida. Referencias propuestas: Missing Semester, clase 1, «The shell language (bash)» (pipes y redirects); The Linux Command Line, cap. 6 (*Redirection*). Requiere el subtema 2. Nivel F, 75 minutos en la lista (100 en este texto).

| Entra | No entra |
|---|---|
| Entrada, salida y error estándar | Permisos, procesos, señales y trabajos (subtema 4) |
| `>`, `>>`, `<`, `2>` y `&>`; `/dev/null` | Variables de entorno en general, scripts, condicionales y bucles (subtema 5), incluidos `&&`, `\|\|` y `if` |
| La tubería `\|` | `tee`, `tail`, `cut`, `sed`, `awk`, `find`, `xargs` |
| Los filtros `sort`, `uniq`, `grep`, `head` y `wc -l`, lo mínimo para practicar tuberías | Comandos agrupados y sustitución de comandos |
| El código de salida y `echo $?` | Editores de texto en la terminal (fuera de E0) |

### Entorno y reglas de seguridad

Ubuntu en WSL2. Se **crean y se pisan archivos** dentro de `~/practica` (la carpeta del subtema anterior). Como no se enseña a escribir contenido con un editor, los archivos con texto se arman con `echo` y las redirecciones del propio subtema. Las consignas piden trabajar en una subcarpeta propia y usar nombres nuevos. Nunca se toca nada de Windows ni de los directorios del sistema.

## B2. Esquema diapositiva por diapositiva

### Resumen

| N.º | Título | Conceptos nuevos | Palabras (visibles + nota) |
|---|---|---|---|
| 1 | Salida, error y entrada: guardar y combinar comandos | — | 107 + 80 |
| 2 | Dos salidas: resultados y errores | salida estándar, error estándar | 146 + 52 |
| 3 | Guardar la salida: `>` | redirección, `>` | 86 + 65 |
| 4 | `>` pisa lo que había | — (`>` pisa) | 83 + 63 |
| 5 | Agregar al final: `>>` | `>>`, `wc -l` | 84 + 72 |
| 6 | El error no entra en `>` | — (el error no entra en `>`) | 103 + 51 |
| 7 | Guardar el error: `2>` | `2>` | 80 + 67 |
| 8 | Los dos juntos: `&>` | `&>` | 91 + 74 |
| 9 | Descartar lo que no querés ver: `/dev/null` | `/dev/null` | 81 + 42 |
| 10 | La entrada estándar: `<` | entrada estándar, `<` | 80 + 64 |
| 11 | La tubería: `\|` | tubería, `|` | 83 + 70 |
| 12 | Filtros: `sort` | filtro, `sort` | 79 + 56 |
| 13 | Filtros: `uniq` | `uniq`, `-c` | 71 + 51 |
| 14 | Buscar líneas: `grep` | `grep` | 66 + 86 |
| 15 | El principio: `head` | `head`, `-n` | 69 + 60 |
| 16 | Armar una tubería paso a paso | — (tubería de varios pasos) | 123 + 49 |
| 17 | `>` o `\|`: un archivo o un comando | — (`>` o `|`) | 74 + 50 |
| 18 | El código de salida: `$?` | código de salida, `$?` | 80 + 68 |
| 19 | Leer `$?` con cuidado | — (`$?` con cuidado) | 97 + 46 |
| 20 | El recorrido completo | — | 96 + 64 |
| 21 | Ejemplo guiado: archivo, tubería y código | — | 102 + 55 |
| 22 | Lectura | — | 19 + 80 |
| 23 | Cuándo redirigir y cuándo usar una tubería | — | 86 + 52 |
| 24 | Errores: `>` pisa y el error se escapa | — | 96 + 55 |
| 25 | Errores: la tubería no lleva el error | — | 115 + 52 |
| 26 | Consignas | — | 51 + 48 |
| 27 | Cierre | — | 68 + 22 |

Plantilla del esquema de contenido: portada (1), motivación y concepto (2 en adelante), en el sistema completo, ejemplo guiado, lectura, cuándo sí y cuándo no, errores frecuentes, consignas y cierre. La cantidad de diapositivas sale de los conceptos.

### Duración

Fórmula del validador (`estimarMinutos`): diapositivas × 0,5 + palabras (visibles y de `Note:`, incluido el código) / 130.

| Cálculo | Diapositivas | Palabras | Minutos |
|---|---|---|---|
| **Texto escrito** | 27 | 3910 | **43.6** |
| Rango pedido | — | — | 38 a 50 |

### Término, dónde se define y dónde se usa por primera vez

Generada y verificada por `verificar.mjs`, un programa temporal fuera del repositorio. El resultado completo («0 usos antes de la definición», en diapositivas y notas) se pegó en el reporte del paso.

| Término | Se define en | Aparece (marcado) en | ¿Antes de definirse? |
|---|---|---|---|
| salida estándar | 2 | 2 | No |
| error estándar | 2 | 2 | No |
| redirección | 3 | 3 | No |
| entrada estándar | 10 | 10 | No |
| tubería | 11 | 11 | No |
| filtro | 12 | 12 | No |
| código de salida | 18 | 18 | No |

## B3. Glosario borrador

| Término | Definición | Ejemplo |
|---|---|---|
| **salida estándar** | El lugar adonde un {{t:programa}} envía sus resultados; por defecto, la {{t:terminal}}. | La lista que muestra `ls /usr` va a la salida estándar. |
| **error estándar** | El lugar adonde un {{t:programa}} envía sus mensajes de error; por defecto, también la {{t:terminal}}. | El mensaje de `ls /noexiste` va al error estándar. |
| **redirección** | Hacer que el {{t:shell}} cambie adónde van la {{t:salida-estandar}} o el {{t:error-estandar}} de un {{t:comando}}, o de dónde viene su entrada. | `echo Hola > saludo.txt` guarda la salida de `echo` en un {{t:archivo}}. |
| **entrada estándar** | De donde un {{t:programa}} lee lo que recibe; por defecto, el teclado. | `wc -l < lista.txt` hace que `wc` lea la entrada desde un {{t:archivo}}. |
| **tubería** | El símbolo `\|`, que conecta la {{t:salida-estandar}} de un {{t:comando}} con la {{t:entrada-estandar}} del siguiente. | `ls /usr \| wc -l` cuenta las líneas que produce `ls /usr`. |
| **filtro** | Un {{t:programa}} que lee texto de la {{t:entrada-estandar}}, lo ordena, lo resume o lo selecciona y lo escribe en la {{t:salida-estandar}}. | `sort` ordena las líneas que recibe. |
| **código de salida** | El número con que un {{t:comando}} avisa cómo terminó: 0 si salió bien y otro número si falló. | `echo $?` muestra el código de salida del último comando. |

Reutilizados de los subtemas anteriores: terminal, shell, programa, comando y archivo.

## B4. Referencias

| Id | Recurso y parte | Cómo se verificó (en la fuente) | Tipo |
|---|---|---|---|
| `ms-bash` | Missing Semester 2026, clase 1: <https://missing.csail.mit.edu/2026/course-shell/> | Se abrió la página el 2026-12-02. Título de la sección: «The shell language (bash)» (`#the-shell-language-bash`). Los primeros párrafos presentan las tuberías (`\|`), las redirecciones `>file`, `>>file` y `<file`, y `tee`; después siguen condicionales, bucles y scripts. | Obligatoria. Inglés. |
| `tlcl-cap6` | The Linux Command Line 25.12A, capítulo 6 | Índice del PDF: «Standard Input, Output, and Error» p. 56, «Redirecting Standard Output» p. 57, «Group Commands» p. 59, «Redirecting Standard Error» p. 59, «Disposing of Unwanted Output» p. 61, «Redirecting Standard Input» p. 61, «Pipelines» p. 63, «Filters» p. 65, `uniq` p. 65, `wc` p. 66, `grep` p. 66, `head / tail` p. 67, `tee` p. 69. Se cita de la p. 56 a la 68. Se leyó que `>` crea o pisa el archivo sin avisar. | Obligatoria. Inglés. |
| `tlcl-cap27-salida` | The Linux Command Line 25.12A, capítulo 27 | Índice: «Exit Status» p. 413, «Using test» p. 415. La sección explica el código de salida (0 a 255, cero es éxito), muestra `echo $?` con `ls` sobre un directorio que existe (0) y otro que no (2), y `true` y `false`. | Obligatoria. Inglés. |

Los recursos son los que ya existen en `content/datos/recursos.yaml`: no se agregó ninguno. `parteVerificada` es `true` en todas porque la parte se comprobó abriendo la fuente.

## B5. Consignas

### Consigna 1 (predecir)

**Predecir un contenido.** Sin ejecutar nada, anotá qué va a mostrar cada comando que muestra algo de esta secuencia. Para ejecutarla después, creá una carpeta nueva dentro de `practica` (por ejemplo, `consigna1`) y trabajá ahí.

```bash
echo rojo > colores.txt
echo verde >> colores.txt
echo azul > colores.txt
echo verde >> colores.txt
cat colores.txt | wc -l
cat colores.txt | grep e | wc -l
sort colores.txt | uniq -c
ls /noexiste > salida.txt 2> errores.txt
cat salida.txt
wc -l < errores.txt
```

Después ejecutala y explicá cada diferencia entre tu predicción y la salida.

**Para darla por resuelta:** las predicciones escritas antes de ejecutar, las salidas reales y una explicación de cada diferencia, o de por qué no hubo ninguna.

### Consigna 2 (romper)

Provocá a propósito tres problemas distintos con comandos de este subtema: uno en el que un archivo quede vacío sin que lo hayas querido, otro en el que un mensaje de error aparezca en la pantalla aunque hayas usado una redirección, y otro en el que el shell diga que no puede abrir el archivo de entrada. Copiá cada comando y lo que pasó, señalá la causa, corregí la línea y mostrá que funciona. Trabajá dentro de `practica` y con archivos que hayas creado en esta consigna.

**Para darla por resuelta:** tres pares «comando con el problema y lo que pasó» y «comando corregido y resultado», con una frase sobre la causa de cada uno.

### Consigna 3 (explicar)

**Explicar con ejemplos propios.** Para alguien que recién empieza, explicá con tus palabras la diferencia entre `>` y `|`, y la diferencia entre `>` y `2>`. Apoyate en dos líneas tuyas por cada diferencia, ejecutadas en tu carpeta de práctica, y decí qué se ve en la pantalla y qué queda en cada archivo.

**Para darla por resuelta:** las cuatro líneas ejecutadas con lo que mostraron, y una explicación propia de cada diferencia. No vale copiar una definición.

### Consigna 4 (implementar)

**Armar una tubería que cuente.** Dentro de `practica`, creá una carpeta `consigna4` y trabajá solo ahí. Creá un archivo `registro.txt` de ocho líneas, cada una con una sola palabra de entre tres que elijas (por ejemplo, tipos de mensaje), repetidas en distinta cantidad y en desorden. Armá una línea con tuberías que muestre cuántas veces aparece cada palabra, de la más repetida a la menos repetida, y guardá ese resultado en `resumen.txt`. Antes de ejecutarla, anotá qué esperás ver.

**Para darla por resuelta:** los comandos que usaste, en orden; el contenido de `registro.txt`; tu predicción; y el contenido de `resumen.txt`.

### Consigna 5 (explicar)

**Averiguar códigos de salida.** Elegí cinco comandos distintos y, para cada uno, anotá el código de salida que esperás antes de ejecutarlo. Comprobalo con `echo $?` escrito inmediatamente después. Incluí al menos un comando que no muestre nada y termine con un código distinto de cero, y una tubería en la que falle el primer comando.

**Para darla por resuelta:** una tabla con el comando, tu predicción y el código real, y una frase sobre alguna predicción en la que te equivocaste o dudaste.

## B6. Preguntas del cuestionario

### Pregunta q7: En practica ejecutás echo uno > datos.txt, echo dos >> datos.txt, echo tres > datos.txt y después cat datos.txt. ¿Qué muestra cat?

Correcta: **b**. La primera línea crea datos.txt con uno, la segunda agrega dos, y la tercera usa > y reemplaza todo el contenido. Queda solo tres.

- **a)** uno, dos y tres, porque cada línea suma su texto — _Error: Cree que > agrega al final, como hace >>._
- **b)** Solo tres, porque la última > pisa lo anterior — _correcta_
- **c)** dos y tres, porque solo la primera línea pisa el archivo — _Error: Cree que > pisa únicamente cuando el archivo se crea por primera vez._
- **d)** uno y tres, porque >> conserva siempre la primera línea — _Error: Cree que >> protege lo que había antes de la siguiente redirección._

### Pregunta q8: Ejecutás ls /noexiste > resultado.txt. En la pantalla aparece «ls: cannot access '/noexiste': No such file or directory» y resultado.txt queda vacío. ¿Por qué?

Correcta: **a**. El mensaje de error va al error estándar, y > solo redirige la salida estándar. Por eso el mensaje se ve en la pantalla y el archivo, que se creó, no recibe nada.

- **a)** El mensaje va al error estándar y > redirige solo la salida — _correcta_
- **b)** ls no puede escribir en un archivo si el directorio no existe, así que resultado.txt quedó sin crear — _Error: Cree que el archivo no se crea; el shell lo crea antes de ejecutar ls._
- **c)** Falta una segunda > para que también se guarden los mensajes de error — _Error: Cree que repetir el símbolo hace que alcance a los dos canales._
- **d)** El archivo resultado.txt ya existía y > no puede pisar un archivo existente — _Error: Cree que > no pisa; en realidad siempre reemplaza lo que había._

### Pregunta q9: Querés saber cuántos nombres hay en /usr sin dejar ningún archivo nuevo en tu carpeta. ¿Qué elegís y por qué?

Correcta: **d**. La tubería pasa lo que lista ls a wc -l, que cuenta las líneas, sin guardar nada. Con > se escribiría un archivo, y con < el comando recibiría un archivo y no el resultado de ls.

- **a)** ls /usr > wc -l, porque > manda el resultado al comando wc — _Error: Confunde la redirección con la tubería: así se crea un archivo llamado wc, y nada se cuenta._
- **b)** wc -l < /usr, porque < hace que wc lea el directorio — _Error: < lee de un archivo, y /usr es un directorio: wc no cuenta lo que lista ls._
- **c)** ls /usr 2> /dev/null, porque descarta lo que sobra y deja el número — _Error: Descarta el error y no cuenta nada: el resultado de ls igual se muestra._
- **d)** ls /usr | wc -l, porque la tubería no guarda nada — _correcta_

## B7. Verificación de comandos

> **Nota:** el usuario y el equipo reales fueron reemplazados por `estudiante` y `equipo`. La carpeta temporal de la sesión hace de directorio personal (`/home/estudiante`); donde `echo $PATH` lista carpetas de Windows se omiten con `[...]`. La longitud del prompt puede cambiar, pero las salidas son las reales. En tu máquina los nombres serán otros.

### Cómo se hizo

- Sesiones interactivas reales (pseudo-terminal) en Ubuntu 26.04.1 LTS sobre WSL2, lanzadas con `wsl.exe -d Ubuntu`, dentro de una carpeta temporal de Linux creada con `mktemp -d` en `/tmp` y eliminada al terminar cada sesión.
- El «directorio personal» de cada sesión es una subcarpeta de esa carpeta temporal (`HOME` apuntaba ahí), así que `cd`, `~` y `cd` sin argumentos no tocaron el directorio personal real. El shell no leyó archivos de inicio (`--norc --noprofile`) ni historial (`HISTFILE=/dev/null`).
- Se creó, copió, movió y borró **solo** dentro de esa carpeta temporal. No se escribió nada en Windows ni en el repositorio del portal, y no se instaló nada.
- Al final de cada sesión se comprobó que la carpeta temporal ya no existe y que `~/.bash_history` quedó igual (mismo tamaño y fecha): `998 1796166860` antes y después.
- La transcripción se limpió de códigos de color; no se recortó ninguna salida, salvo la línea de `echo $PATH`.

### Comandos

| Comando | Dónde se usa | Estado |
|---|---|---|
| `ls /usr /noexiste` | 2 | Ejecutado |
| `echo Hola > saludo.txt` | 3 | Ejecutado |
| `ls` | 3 | Ejecutado |
| `cat saludo.txt` | 3 | Ejecutado |
| `echo Chau > saludo.txt` | 4 | Ejecutado |
| `echo Uno >> lista.txt` | 5 | Ejecutado |
| `echo Dos >> lista.txt` | 5 | Ejecutado |
| `echo Tres >> lista.txt` | 5 | Ejecutado |
| `cat lista.txt` | 5 | Ejecutado |
| `wc -l lista.txt` | 5 | Ejecutado |
| `wc -l` | 5 | Ver nota |
| `ls /noexiste > salida.txt` | 6 | Ejecutado |
| `cat salida.txt` | 6 | Ejecutado |
| `ls /noexiste 2> errores.txt` | 7 | Ejecutado |
| `cat errores.txt` | 7 | Ejecutado |
| `ls /usr /noexiste > resultado.txt 2> errores2.txt` | 7 | Ejecutado |
| `ls /usr /noexiste &> todo.txt` | 8 | Ejecutado |
| `cat todo.txt` | 8 | Ejecutado |
| `ls /usr /noexiste 2> /dev/null` | 9 | Ejecutado |
| `wc -l < lista.txt` | 10 | Ejecutado |
| `cat < lista.txt` | 10 | Ejecutado |
| `ls /usr \| wc -l` | 11 | Ejecutado |
| `ls /usr` | 11 | Ejecutado |
| `echo banana >> frutas.txt` | 12 | Ejecutado |
| `echo manzana >> frutas.txt` | 12 | Ejecutado |
| `echo pera >> frutas.txt` | 12 | Ejecutado |
| `sort frutas.txt` | 12 | Ejecutado |
| `sort -r` | 12 | Ver nota |
| `sort frutas.txt \| uniq` | 13 | Ejecutado |
| `sort frutas.txt \| uniq -c` | 13 | Ejecutado |
| `uniq -c` | 13 | Ver nota |
| `uniq frutas.txt` | 13 | Ejecutado |
| `grep an frutas.txt` | 14 | Ejecutado |
| `grep pera frutas.txt` | 14 | Ejecutado |
| `head -n 2 frutas.txt` | 15 | Ejecutado |
| `ls /usr \| head -n 3` | 15 | Ejecutado |
| `ls /usr \| sort -r \| head -n 3` | 16 | Ejecutado |
| `sort frutas.txt \| uniq -c \| sort -r \| head -n 1` | 16 | Ejecutado |
| `ls /usr > usr.txt` | 17 | Ejecutado |
| `ls /usr > wc` | 17 | Ejecutado |
| `echo $?` | 18 | Ejecutado |
| `ls /noexiste` | 18 | Ejecutado |
| `grep banana frutas.txt` | 19 | Ejecutado |
| `grep zzz frutas.txt` | 19 | Ejecutado |
| `grep zzz` | 19 | Ver nota |
| `echo uno > a.txt` | 21 | Ejecutado |
| `echo dos >> a.txt` | 21 | Ejecutado |
| `echo tres > a.txt` | 21 | Ejecutado |
| `cat a.txt` | 21 | Ejecutado |
| `ls /noexiste 2> e.txt` | 21 | Ejecutado |
| `cat a.txt e.txt \| wc -l` | 21 | Ejecutado |
| `sort frutas.txt > ordenadas.txt` | 23 | Ejecutado |
| `sort frutas.txt \| uniq \| wc -l` | 23 | Ejecutado |
| `cat frutas.txt > frutas.txt` | 24 | Ejecutado |
| `cat frutas.txt` | 24 | Ejecutado |
| `cat noexiste.txt > salida.txt` | 24 | Ejecutado |
| `ls /noexiste \| wc -l` | 25 | Ejecutado |
| `wc -l < noexiste.txt` | 25 | Ejecutado |
| `echo rojo > colores.txt` | consignas | Ejecutado |
| `echo verde >> colores.txt` | consignas | Ejecutado |
| `echo azul > colores.txt` | consignas | Ejecutado |
| `cat colores.txt \| wc -l` | consignas | Ejecutado |
| `cat colores.txt \| grep e \| wc -l` | consignas | Ejecutado |
| `sort colores.txt \| uniq -c` | consignas | Ejecutado |
| `ls /noexiste > salida.txt 2> errores.txt` | consignas | Ejecutado |
| `wc -l < errores.txt` | consignas | Ejecutado |

«Ver nota»: son fragmentos de una línea más larga que sí se ejecutó (por ejemplo, `sort -r` dentro de `ls /usr | sort -r | head -n 3`), o una opción nombrada sola (`rm -r`).

### Transcripción real

#### Sesión 1: redirecciones, filtros, tuberías y códigos de salida

```text
CARPETA TEMPORAL: /tmp/verif-c3.vNXMMv
estudiante@equipo:~$ mkdir practica
estudiante@equipo:~$ cd practica
estudiante@equipo:~/practica$ ls /usr /noexiste
ls: cannot access '/noexiste': No such file or directory
/usr:
bin  games  include  lib  lib64	 libexec  local	 sbin  share  src
estudiante@equipo:~/practica$ echo Hola
Hola
estudiante@equipo:~/practica$ echo Hola > saludo.txt
estudiante@equipo:~/practica$ ls
saludo.txt
estudiante@equipo:~/practica$ cat saludo.txt
Hola
estudiante@equipo:~/practica$ echo Chau > saludo.txt
estudiante@equipo:~/practica$ cat saludo.txt
Chau
estudiante@equipo:~/practica$ echo Uno >> lista.txt
estudiante@equipo:~/practica$ echo Dos >> lista.txt
estudiante@equipo:~/practica$ echo Tres >> lista.txt
estudiante@equipo:~/practica$ cat lista.txt
Uno
Dos
Tres
estudiante@equipo:~/practica$ ls /noexiste > salida.txt
ls: cannot access '/noexiste': No such file or directory
estudiante@equipo:~/practica$ cat salida.txt
estudiante@equipo:~/practica$ ls /noexiste 2> errores.txt
estudiante@equipo:~/practica$ cat errores.txt
ls: cannot access '/noexiste': No such file or directory
estudiante@equipo:~/practica$ ls /usr /noexiste > resultado.txt 2> errores2.txt
estudiante@equipo:~/practica$ cat resultado.txt
/usr:
bin
games
include
lib
lib64
libexec
local
sbin
share
src
estudiante@equipo:~/practica$ cat errores2.txt
ls: cannot access '/noexiste': No such file or directory
estudiante@equipo:~/practica$ ls /usr /noexiste &> todo.txt
estudiante@equipo:~/practica$ cat todo.txt
ls: cannot access '/noexiste': No such file or directory
/usr:
bin
games
include
lib
lib64
libexec
local
sbin
share
src
estudiante@equipo:~/practica$ ls /usr /noexiste > todo2.txt 2>&1
estudiante@equipo:~/practica$ cat todo2.txt
ls: cannot access '/noexiste': No such file or directory
/usr:
bin
games
include
lib
lib64
libexec
local
sbin
share
src
estudiante@equipo:~/practica$ ls /noexiste 2> /dev/null
estudiante@equipo:~/practica$ ls /usr /noexiste 2> /dev/null
/usr:
bin  games  include  lib  lib64	 libexec  local	 sbin  share  src
estudiante@equipo:~/practica$ wc -l lista.txt
3 lista.txt
estudiante@equipo:~/practica$ wc -l < lista.txt
3
estudiante@equipo:~/practica$ cat < lista.txt
Uno
Dos
Tres
estudiante@equipo:~/practica$ ls /usr | wc -l
10
estudiante@equipo:~/practica$ echo banana >> frutas.txt
estudiante@equipo:~/practica$ echo manzana >> frutas.txt
estudiante@equipo:~/practica$ echo banana >> frutas.txt
estudiante@equipo:~/practica$ echo pera >> frutas.txt
estudiante@equipo:~/practica$ echo manzana >> frutas.txt
estudiante@equipo:~/practica$ echo banana >> frutas.txt
estudiante@equipo:~/practica$ cat frutas.txt
banana
manzana
banana
pera
manzana
banana
estudiante@equipo:~/practica$ sort frutas.txt
banana
banana
banana
manzana
manzana
pera
estudiante@equipo:~/practica$ sort frutas.txt | uniq
banana
manzana
pera
estudiante@equipo:~/practica$ sort frutas.txt | uniq -c
      3 banana
      2 manzana
      1 pera
estudiante@equipo:~/practica$ sort -r frutas.txt
pera
manzana
manzana
banana
banana
banana
estudiante@equipo:~/practica$ grep an frutas.txt
banana
manzana
banana
manzana
banana
estudiante@equipo:~/practica$ grep pera frutas.txt
pera
estudiante@equipo:~/practica$ grep zzz frutas.txt
estudiante@equipo:~/practica$ echo $?
1
estudiante@equipo:~/practica$ head -n 2 frutas.txt
banana
manzana
estudiante@equipo:~/practica$ tail -n 2 frutas.txt
manzana
banana
estudiante@equipo:~/practica$ ls /usr | head -n 3
bin
games
include
estudiante@equipo:~/practica$ ls /usr | sort -r | head -n 3
src
share
sbin
estudiante@equipo:~/practica$ sort frutas.txt | uniq -c | sort -r | head -n 1
      3 banana
estudiante@equipo:~/practica$ ls /noexiste | wc -l
ls: cannot access '/noexiste': No such file or directory
0
estudiante@equipo:~/practica$ echo $?
0
estudiante@equipo:~/practica$ ls /noexiste
ls: cannot access '/noexiste': No such file or directory
estudiante@equipo:~/practica$ echo $?
2
estudiante@equipo:~/practica$ ls /usr
bin  games  include  lib  lib64	 libexec  local	 sbin  share  src
estudiante@equipo:~/practica$ echo $?
0
estudiante@equipo:~/practica$ echo $?
0
estudiante@equipo:~/practica$ grep banana frutas.txt
banana
banana
banana
estudiante@equipo:~/practica$ echo $?
0
estudiante@equipo:~/practica$ cat noexiste.txt > salida.txt
cat: noexiste.txt: No such file or directory
estudiante@equipo:~/practica$ wc -l < noexiste.txt
bash: noexiste.txt: No such file or directory
estudiante@equipo:~/practica$ echo Pisado > lista.txt
estudiante@equipo:~/practica$ cat lista.txt
Pisado
estudiante@equipo:~/practica$ cat frutas.txt | wc -l
6
estudiante@equipo:~/practica$ wc -l frutas.txt
6 frutas.txt
estudiante@equipo:~/practica$ cat frutas.txt > frutas.txt
estudiante@equipo:~/practica$ cat frutas.txt
estudiante@equipo:~/practica$ ls /usr > usr.txt
estudiante@equipo:~/practica$ cat usr.txt
bin
games
include
lib
lib64
libexec
local
sbin
share
src
estudiante@equipo:~/practica$ ls
errores.txt   frutas.txt  resultado.txt	 saludo.txt  todo2.txt
errores2.txt  lista.txt	  salida.txt	 todo.txt    usr.txt
estudiante@equipo:~/practica$ exit
exit
## carpeta temporal eliminada: /tmp/verif-c3.vNXMMv ya no existe
historial antes: 998 1796166860 ; despues: 998 1796166860
```

#### Sesión 2: comprobaciones puntuales

```text
CARPETA TEMPORAL: /tmp/verif-c3b.yq2bAm
estudiante@equipo:~$ mkdir practica
estudiante@equipo:~$ cd practica
estudiante@equipo:~/practica$ echo banana >> frutas.txt
estudiante@equipo:~/practica$ echo manzana >> frutas.txt
estudiante@equipo:~/practica$ echo banana >> frutas.txt
estudiante@equipo:~/practica$ echo pera >> frutas.txt
estudiante@equipo:~/practica$ echo manzana >> frutas.txt
estudiante@equipo:~/practica$ echo banana >> frutas.txt
estudiante@equipo:~/practica$ ls /usr > wc
estudiante@equipo:~/practica$ ls
frutas.txt  wc
estudiante@equipo:~/practica$ head -n 2 wc
bin
games
estudiante@equipo:~/practica$ rm wc
estudiante@equipo:~/practica$ uniq frutas.txt
banana
manzana
banana
pera
manzana
banana
estudiante@equipo:~/practica$ grep banana noexiste.txt
grep: noexiste.txt: No such file or directory
estudiante@equipo:~/practica$ echo $?
2
estudiante@equipo:~/practica$ ls /usr 1> uno.txt
estudiante@equipo:~/practica$ cat uno.txt
bin
games
include
lib
lib64
libexec
local
sbin
share
src
estudiante@equipo:~/practica$ ls /usr /noexiste &> todo.txt
estudiante@equipo:~/practica$ ls /usr /noexiste > todo2.txt 2>&1
estudiante@equipo:~/practica$ cmp todo.txt todo2.txt
estudiante@equipo:~/practica$ echo $?
0
estudiante@equipo:~/practica$ echo uno > a.txt
estudiante@equipo:~/practica$ echo dos >> a.txt
estudiante@equipo:~/practica$ echo tres > a.txt
estudiante@equipo:~/practica$ cat a.txt
tres
estudiante@equipo:~/practica$ ls /noexiste 2> e.txt
estudiante@equipo:~/practica$ cat a.txt e.txt | wc -l
2
estudiante@equipo:~/practica$ echo $?
0
estudiante@equipo:~/practica$ sort frutas.txt > ordenadas.txt
estudiante@equipo:~/practica$ cat ordenadas.txt
banana
banana
banana
manzana
manzana
pera
estudiante@equipo:~/practica$ sort frutas.txt | uniq | wc -l
3
estudiante@equipo:~/practica$ cat frutas.txt > frutas.txt
estudiante@equipo:~/practica$ cat frutas.txt
estudiante@equipo:~/practica$ exit
exit
## carpeta temporal eliminada: /tmp/verif-c3b.yq2bAm ya no existe
historial antes: 998 1796166860 ; despues: 998 1796166860
```

#### Sesión 3: consignas y preguntas

```text
CARPETA TEMPORAL: /tmp/verif-c3c.rB2snO
estudiante@equipo:~$ mkdir practica
estudiante@equipo:~$ cd practica
estudiante@equipo:~/practica$ mkdir c1
estudiante@equipo:~/practica$ cd c1
estudiante@equipo:~/practica/c1$ echo rojo > colores.txt
estudiante@equipo:~/practica/c1$ echo verde >> colores.txt
estudiante@equipo:~/practica/c1$ echo azul > colores.txt
estudiante@equipo:~/practica/c1$ echo verde >> colores.txt
estudiante@equipo:~/practica/c1$ cat colores.txt | wc -l
2
estudiante@equipo:~/practica/c1$ cat colores.txt | grep e | wc -l
1
estudiante@equipo:~/practica/c1$ sort colores.txt | uniq -c
      1 azul
      1 verde
estudiante@equipo:~/practica/c1$ ls /noexiste > salida.txt 2> errores.txt
estudiante@equipo:~/practica/c1$ cat salida.txt
estudiante@equipo:~/practica/c1$ wc -l < errores.txt
1
estudiante@equipo:~/practica/c1$ cd ..
estudiante@equipo:~/practica$ mkdir c4
estudiante@equipo:~/practica$ cd c4
estudiante@equipo:~/practica/c4$ echo OK >> registro.txt
estudiante@equipo:~/practica/c4$ echo ERROR >> registro.txt
estudiante@equipo:~/practica/c4$ echo OK >> registro.txt
estudiante@equipo:~/practica/c4$ echo AVISO >> registro.txt
estudiante@equipo:~/practica/c4$ echo OK >> registro.txt
estudiante@equipo:~/practica/c4$ echo ERROR >> registro.txt
estudiante@equipo:~/practica/c4$ echo OK >> registro.txt
estudiante@equipo:~/practica/c4$ echo AVISO >> registro.txt
estudiante@equipo:~/practica/c4$ sort registro.txt | uniq -c | sort -r > resumen.txt t
estudiante@equipo:~/practica/c4$ cat resumen.txt
      4 OK
      2 ERROR
      2 AVISO
estudiante@equipo:~/practica/c4$ cd ..
estudiante@equipo:~/practica$ mkdir q
estudiante@equipo:~/practica$ cd q
estudiante@equipo:~/practica/q$ ls /noexiste > resultado.txt
ls: cannot access '/noexiste': No such file or directory
estudiante@equipo:~/practica/q$ cat resultado.txt
estudiante@equipo:~/practica/q$ ls /usr > wc -l
estudiante@equipo:~/practica/q$ ls
resultado.txt  wc
estudiante@equipo:~/practica/q$ rm wc
estudiante@equipo:~/practica/q$ wc -l < /usr
0
wc: standard input: Is a directory
estudiante@equipo:~/practica/q$ touch a.txt b.txt nota.md
estudiante@equipo:~/practica/q$ rm -r *.txt
estudiante@equipo:~/practica/q$ ls
nota.md
estudiante@equipo:~/practica/q$ echo datos > datos.txt
estudiante@equipo:~/practica/q$ echo dos >> datos.txt
estudiante@equipo:~/practica/q$ touch vacio.txt
estudiante@equipo:~/practica/q$ mv vacio.txt datos.txt
estudiante@equipo:~/practica/q$ cat datos.txt
estudiante@equipo:~/practica/q$ exit
exit
## carpeta temporal eliminada: /tmp/verif-c3c.rB2snO ya no existe
historial antes: 998 1796166860 ; despues: 998 1796166860
```

## B8. Decisiones y dudas

### Decisiones que tomé

1. **`$?` sin hablar de «variables».** Se presenta como «el código del último comando», con el nombre `$?` como un atajo fijo. Las variables en general son del subtema 5.
2. **`&>` y no `2>&1`.** Se enseña la forma corta de bash. La nota de la diapositiva 8 dice que las fuentes escriben `> archivo 2>&1` y que, probado con el mismo comando, deja el archivo igual (verificado con `cmp`).
3. **Filtros mínimos.** Solo `sort`, `uniq`, `grep`, `head` y `wc -l`, que alcanzan para armar tuberías con sentido. `tail` y `tee` quedan fuera para no pasar de dos conceptos por diapositiva.
4. **Dónde se presenta `wc -l`.** En la diapositiva de `>>` (que suma `wc -l` como segundo concepto), para que la de `<` tenga solo la entrada estándar y `<`.
5. **Archivos de ejemplo sin editor.** `frutas.txt` y `lista.txt` se arman con `echo` y `>>`. Eso exige haber visto `>>` antes de `sort`.
6. **Un `ls` por tubería escribe un nombre por línea.** Se explica en las diapositivas 8 y 11 (comprobado: el archivo y la cuenta lo muestran así).
7. **El orden del error en pantalla.** En `ls /usr /noexiste` el error sale primero. Se muestra tal cual y se aclara.
8. **Pregunta 9 y `wc -l < /usr`.** Se ejecutó: `wc` responde `0` y `wc: standard input: Is a directory`. La opción incorrecta solo afirma que `<` lee de un archivo y no de un directorio.
9. **Pregunta 8 y `ls /noexiste > resultado.txt`.** Se ejecutó: el error se ve y el archivo queda vacío.

### Dudas

1. **`2>&1`.** Las fuentes lo usan y acá solo se menciona. ¿Querés que tenga su propia diapositiva?
2. **`tail` y `tee`.** Quedaron afuera. Si querés `tail` (muy usado con registros), cabe sacando la diapositiva 17 o sumando un concepto a la 15.
3. **Densidad.** 27 diapositivas y unos 44 minutos con la fórmula. Se puede recortar la 20 (recorrido completo) o la 23 (cuándo redirigir).
4. **Código de salida con tuberías.** Se muestra que vale el del último comando y no se menciona `pipefail`, que es del subtema 5. ¿Está bien?

## Cambios de C3, parte A (2026-12-04)

- **Diapositiva 2, modelo mental.** La analogía «cartel con dos salidas del mismo tubo» confundía. Ahora es «un caño con dos salidas»: por una sale lo que pediste (resultados), por la otra los avisos de falla (errores), y las dos descargan en la misma pileta, la pantalla. No contradice nada posterior: las redirecciones llevan cada salida a otro lugar.
- **Diapositiva 8 (`&>`).** Se agregó un cuadro «Ejemplo» con `ls /usr /noexiste > todo2.txt 2>&1`, leído como «guardá la salida en el archivo y mandá el error (2) adonde va la salida (1)», que deja el mismo contenido que `&>`. La nota explica que el orden importa y muestra el caso al revés. Sin diapositiva nueva; conceptos nuevos de la diapositiva: `&>` y `2>&1` (dos).
- **Diapositiva 15 (`head`).** La nota suma una línea: existe `tail`, que muestra el final; no se usa ni se da ejemplo.
- **Duración:** 27 diapositivas, 4045 palabras, **44,6 minutos** con la fórmula del validador (antes 43,6; límite 50).
- Con estos cambios se resuelven las dudas 1 (`2>&1`, ahora aparece en un cuadro sin diapositiva propia) y 2 (`tail`, mencionado, sin ejemplo).

### Transcripción real de la parte A

Ejecutada el 2026-12-04 en Ubuntu 26.04.1 LTS (WSL2), carpeta temporal en `/tmp` con `HOME` adentro, sin leer ni escribir la configuración de Git real.

```
estudiante@equipo:~/practica$ ls /usr /noexiste > todo2.txt 2>&1
estudiante@equipo:~/practica$ cat todo2.txt
ls: cannot access '/noexiste': No such file or directory
/usr:
bin
games
include
lib
lib64
libexec
local
sbin
share
src
estudiante@equipo:~/practica$ ls /usr /noexiste &> todo.txt
estudiante@equipo:~/practica$ cmp todo.txt todo2.txt && echo iguales
iguales
estudiante@equipo:~/practica$ echo banana >> frutas.txt
estudiante@equipo:~/practica$ echo manzana >> frutas.txt
estudiante@equipo:~/practica$ echo pera >> frutas.txt
estudiante@equipo:~/practica$ head -n 2 frutas.txt
banana
manzana
estudiante@equipo:~/practica$ tail -n 2 frutas.txt
manzana
pera
estudiante@equipo:~/practica$ ls /usr /noexiste 2>&1 > todo3.txt
ls: cannot access '/noexiste': No such file or directory
estudiante@equipo:~/practica$ cat todo3.txt | head -n 3
/usr:
bin
games
## carpeta temporal eliminada: /tmp/verif-c3.l6ngwy ya no existe
## (segunda sesión) carpeta temporal eliminada: /tmp/verif-c3.ZX96Nb ya no existe
historial antes y después: 998 1796166860 / 1c44e2f5ee1fe5b0b28e99537c2ee7df (sin cambios)
```
