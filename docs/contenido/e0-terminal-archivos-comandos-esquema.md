# Esquema del subtema `e0-terminal-archivos-comandos` (paso C2)

Escrito junto con el texto, sin parada intermedia: el usuario pidió este flujo por calendario (entrega del 11 de diciembre). Lo que sigue describe el contenido real de `content/`. El subtema es el segundo de la unidad `e0-terminal`.

## B1. Lector, alcance y entorno

### Lector

Estudiante de primer año de Ingeniería en Informática. Ya hizo el subtema 1: sabe dónde está parado, moverse con rutas absolutas y relativas, y pedir ayuda. Desarrolla en Windows y practica en Ubuntu (WSL2).

Se da por sabido lo del subtema anterior: terminal, shell, comando, argumento, opción, directorio, directorio de trabajo, rutas, `pwd`, `ls`, `cd`, `echo`, `..`, `~`, `-a`, `--help`, `man`, `Tab` y la flecha hacia arriba.

### Alcance

**En `docs/referencia/e0-subtemas.md`:** Explorar el sistema, crear/mover/borrar archivos, cómo el shell encuentra programas (`PATH`). Referencias propuestas: Missing Semester, clase 1, «What is available in the shell?»; The Linux Command Line, caps. 3 (*Exploring the System*), 4 (*Manipulating Files and Directories*) y 5 (*Working with Commands*). Requiere el subtema 1. Nivel F, 75 minutos en la lista (100 en este texto).

| Entra | No entra |
|---|---|
| `file`, `cat` y `less` para saber qué es un archivo y leerlo | Redirecciones, tuberías y filtros (subtema 3) |
| Qué guarda cada directorio principal (`/etc`, `/usr/bin`, `/home`, `/tmp`) | Permisos, procesos, señales y trabajos (subtema 4) |
| `mkdir`, `touch`, `cp`, `mv`, `rm` y `rm -r` | Variables de entorno en general, scripts, condicionales y bucles (subtema 5) |
| Comodines `*` y `?` | `ls -l` y todo lo que muestra (empieza con los permisos, subtema 4) |
| Comando interno y programa: `type`, `which` y `help` | Enlaces entre archivos (`ln`), `alias`, `info`, `apropos`, `whatis` |
| `PATH`: dónde busca el shell los programas (con `echo $PATH`) | Editores de texto en la terminal (fuera de E0) |

### Entorno y reglas de seguridad

Ubuntu en WSL2. Desde este subtema se **crean, copian, mueven y borran archivos**, siempre dentro de `~/practica`, una carpeta que el alumno crea en su directorio personal de Ubuntu. Las consignas piden trabajar en una subcarpeta propia de `practica` y borrar solo lo que se creó en esa misma consigna. Los archivos con texto salen de copiar `/usr/lib/os-release`, que es de solo lectura. Nunca se toca nada de Windows ni de los directorios del sistema.

## B2. Esquema diapositiva por diapositiva

### Resumen

| N.º | Título | Conceptos nuevos | Palabras (visibles + nota) |
|---|---|---|---|
| 1 | Archivos y programas: mirar, crear, mover y borrar | — | 86 + 83 |
| 2 | Archivos y programas | archivo, programa | 121 + 60 |
| 3 | Qué clase de archivo es: `file` | `file`, archivo de texto | 107 + 70 |
| 4 | Leer un archivo de texto: `cat` | `cat` | 91 + 62 |
| 5 | Leer de a poco: `less` | `less` | 97 + 44 |
| 6 | Un recorrido por el sistema | — (qué guarda cada directorio principal) | 84 + 71 |
| 7 | Tu carpeta de práctica: `mkdir` | `mkdir` | 81 + 50 |
| 8 | Crear un archivo vacío: `touch` | `touch` | 96 + 52 |
| 9 | Copiar: `cp` | `cp` | 86 + 51 |
| 10 | Mover y renombrar: `mv` | `mv` (mover y renombrar) | 85 + 63 |
| 11 | Borrar: `rm` | `rm` | 86 + 72 |
| 12 | Borrar un directorio: `rm -r` | `rm -r` (recursivo) | 95 + 61 |
| 13 | Comodines: `*` y `?` | comodín, `*` y `?` | 86 + 66 |
| 14 | Comodines con cuidado | — | 81 + 99 |
| 15 | ¿Comando interno o programa? `type` | comando interno, `type` | 80 + 48 |
| 16 | ¿Dónde está el programa? `which` | `which` | 84 + 79 |
| 17 | `PATH`: la lista de lugares | PATH, `$PATH` | 111 + 70 |
| 18 | Ejecutar por la ruta | ejecutar un programa por su ruta | 96 + 67 |
| 19 | El recorrido completo | — (+ `help`, en la nota) | 90 + 93 |
| 20 | Ejemplo guiado: crear, copiar, mover y borrar | — | 85 + 61 |
| 21 | Lectura | — | 22 + 81 |
| 22 | Cuándo copiar, mover o borrar | — | 97 + 68 |
| 23 | Errores: lo que no existe y lo que falta | — | 92 + 52 |
| 24 | Errores: un directorio no es un archivo | — | 82 + 53 |
| 25 | Consignas | — | 54 + 46 |
| 26 | Cierre | — | 62 + 24 |

Plantilla del esquema de contenido: portada (1), motivación y concepto (2 en adelante), en el sistema completo, ejemplo guiado, lectura, cuándo sí y cuándo no, errores frecuentes, consignas y cierre. La cantidad de diapositivas sale de los conceptos.

### Duración

Fórmula del validador (`estimarMinutos`): diapositivas × 0,5 + palabras (visibles y de `Note:`, incluido el código) / 130.

| Cálculo | Diapositivas | Palabras | Minutos |
|---|---|---|---|
| **Texto escrito** | 26 | 3883 | **42.9** |
| Rango pedido | — | — | 38 a 50 |

### Término, dónde se define y dónde se usa por primera vez

Generada y verificada por `verificar.mjs`, un programa temporal fuera del repositorio. El resultado completo («0 usos antes de la definición», en diapositivas y notas) se pegó en el reporte del paso.

| Término | Se define en | Aparece (marcado) en | ¿Antes de definirse? |
|---|---|---|---|
| Archivo | 2 | 2 | No |
| Programa | 2 | 2 | No |
| archivo de texto | 3 | 3 | No |
| comodín | 13 | 13 | No |
| comando interno | 15 | 15 | No |
| PATH | 17 | 17, 21 | No |

## B3. Glosario borrador

| Término | Definición | Ejemplo |
|---|---|---|
| **Archivo** | Un conjunto de información guardado con un nombre en la computadora. | Un documento llamado "tareas.txt" donde anotás lo pendiente. |
| **Programa** | Una lista de instrucciones que la computadora puede ejecutar para hacer una tarea. | La calculadora de tu computadora. |
| **archivo de texto** | Un {{t:archivo}} cuyo contenido son letras, números y símbolos que se pueden leer. | `/usr/lib/os-release`, que `file` describe como `ASCII text`. |
| **comodín** | Un símbolo, como `*` o `?`, que el {{t:shell}} reemplaza por los nombres de {{t:archivo}} que coinciden con un patrón. | `*.txt` se reemplaza por todos los nombres que terminan en `.txt`. |
| **comando interno** | Un {{t:comando}} que forma parte del {{t:shell}} y no es un {{t:programa}} aparte. | `cd` es un comando interno; `ls` es un programa. |
| **PATH** | La lista de directorios donde el {{t:shell}} busca el {{t:programa}} de cada {{t:comando}}; se separan con `:`. | `echo $PATH` muestra esa lista. |

Reutilizados sin cambios: **archivo** y **programa** (ya estaban en el glosario como términos de formato; desde este subtema se usan de verdad).

## B4. Referencias

| Id | Recurso y parte | Cómo se verificó (en la fuente) | Tipo |
|---|---|---|---|
| `ms-disponible` | Missing Semester 2026, clase 1: <https://missing.csail.mit.edu/2026/course-shell/> | Se abrió la página el 2026-12-02. Título de la sección: «What is available in the shell?» (`#what-is-available-in-the-shell`). Los primeros párrafos explican `$PATH`, `which` y cómo saltear `PATH` con la ruta; sigue con `cat`, `sort`, `uniq`, `head`, `tail`, `grep`, `sed`, `find`. | Obligatoria. Inglés. |
| `tlcl-cap4` | The Linux Command Line 25.12A, capítulo 4 | Índice del PDF: «Wildcards» p. 26, `mkdir` p. 29, `cp` p. 30, `mv` p. 31, `rm` p. 33, «Be Careful with rm!» p. 34 (el apartado de `ln` empieza en la misma página). Se leyó que no hay comando para recuperar lo borrado (p. 34), que `cp` y `mv` pisan en silencio (pp. 30 a 32) y el ejemplo `rm * .html` (p. 34). | Obligatoria. Inglés. |
| `tlcl-cap3` | The Linux Command Line 25.12A, capítulo 3 | Índice: «Determining a File's Type with file» p. 16, «Viewing File Contents with less» p. 17, «Less Is More» p. 19, «Taking a Guided Tour» p. 19. Se cita de la p. 16 a la 19. | Obligatoria. Inglés. |
| `tlcl-cap5` | The Linux Command Line 25.12A, capítulo 5 | Índice: «What Exactly Are Commands?» p. 44, «Identifying Commands» p. 45 (`type` y `which`), «Getting a Command's Documentation» p. 46. Se cita de la p. 44 a la 46. | Obligatoria. Inglés. |
| `tlcl-cap4-practica` | The Linux Command Line 25.12A, capítulo 4 | Índice: «Let's Build a Playground» p. 35 a la 42 (crea directorios, copia, mueve, enlaza y borra). | Opcional. Inglés. |

Los recursos son los que ya existen en `content/datos/recursos.yaml`: no se agregó ninguno. `parteVerificada` es `true` en todas porque la parte se comprobó abriendo la fuente.

## B5. Consignas

### Consigna 1 (predecir)

**Predecir un resultado.** Sin ejecutar nada, anotá qué va a mostrar cada `ls` y cada `cat` de esta secuencia. Para ejecutarla después, creá una carpeta nueva dentro de `practica` (por ejemplo, `consigna1`) y trabajá ahí; los archivos con texto salen de una copia de `/usr/lib/os-release`.

```bash
cp /usr/lib/os-release a.txt
touch b.txt
mv b.txt a.txt
ls
cat a.txt
cp /usr/lib/os-release b.txt
mv a.txt c.txt
ls
```

Después ejecutala y explicá cada diferencia entre tu predicción y la salida.

**Para darla por resuelta:** las predicciones escritas antes de ejecutar, las salidas reales y una explicación de cada diferencia, o de por qué no hubo ninguna.

### Consigna 2 (romper)

Provocá a propósito tres errores distintos con comandos de este subtema: uno en el que el mensaje diga que no existe un archivo o directorio, otro en el que diga que algo es un directorio y otro en el que falte un argumento. Copiá cada mensaje, señalá qué parte del texto indica el problema, corregí la línea y mostrá que funciona. Hacelo dentro de `practica` y sin borrar nada que no hayas creado vos en esta consigna.

**Para darla por resuelta:** tres pares «comando con error y mensaje» y «comando corregido y resultado», con una frase sobre la causa de cada uno.

### Consigna 3 (explicar)

**Explicar lo que ves.** Imaginá que se lo explicás a alguien que solo usó el explorador de archivos. Con tus palabras, explicá qué hace `mv` cuando el último argumento es un directorio que existe y qué hace cuando es un nombre nuevo. Después explicá por qué `which ls` muestra una ruta y `which cd` no muestra nada; apoyate en lo que responde `type`.

**Para darla por resuelta:** una explicación propia de cada punto y las salidas copiadas de `type ls`, `type cd` y `which cd`. No vale copiar una definición.

### Consigna 4 (implementar)

**Armar y ordenar una carpeta.** Dentro de `practica`, creá una carpeta `consigna4` y trabajá solo ahí. Armá este resultado final: tres directorios llamados `texto`, `copias` y `pendiente`; en `texto`, dos archivos de texto, `uno.txt` y `dos.txt`, copiados de `/usr/lib/os-release`; en `copias`, una copia de cada uno con otro nombre; y adentro de `pendiente`, un archivo vacío. Después movés `pendiente` adentro de `copias`, borrás `dos.txt` de `texto` y borrás el directorio `pendiente` con su contenido. Antes de cada borrado, comprobá con `ls` qué vas a borrar.

**Para darla por resuelta:** la lista de comandos que usaste, en orden, y el `ls` de `consigna4`, de `texto` y de `copias` al final.

### Consigna 5 (explicar)

**Clasificar con la herramienta.** Elegí cinco comandos que ya usaste y predecí, para cada uno, si es un comando interno o un programa. Comprobalo con `type`. Después predecí qué clase de archivo es cada uno de estos tres (`/usr/bin/bash`, `/usr/lib/os-release` y `/usr`) y comprobalo con `file`.

**Para darla por resuelta:** una tabla con el comando, tu predicción y el resultado de `type`; las tres respuestas de `file`; y una frase sobre qué te hizo acertar o equivocarte en alguna predicción.

## B6. Preguntas del cuestionario

### Pregunta q4: En tu carpeta de práctica hay datos.txt, con varias líneas de texto, y vacio.txt, que está vacío. Escribís mv vacio.txt datos.txt y después cat datos.txt. ¿Qué pasa?

Correcta: **c**. mv no avisa cuando el destino ya existe: lo reemplaza. datos.txt pasa a ser el archivo vacío, y cat no tiene nada para mostrar. El texto original se perdió.

- **a)** Muestra las líneas de datos.txt, porque mv no toca un destino que ya existe — _Error: Cree que mv se frena o conserva el destino cuando el nombre ya existe._
- **b)** Aparece un error: mv no permite un destino que ya existe — _Error: Cree que mv avisa o rechaza un nombre repetido, como hace mkdir._
- **c)** No muestra nada: datos.txt ahora es el archivo vacío — _correcta_
- **d)** Muestra las líneas de datos.txt dos veces, porque mv junta los dos archivos — _Error: Confunde mover con combinar el contenido de dos archivos._

### Pregunta q5: Hay un programa en /opt/herramientas/saludar. Si escribís saludar, el shell responde «command not found», pero si escribís /opt/herramientas/saludar, funciona. ¿Cuál es la explicación más probable?

Correcta: **d**. Con el nombre solo, el shell busca el programa en los directorios de PATH; /opt/herramientas no está en esa lista. Con la ruta completa no hace falta buscar.

- **a)** Los programas solo se ejecutan si se escriben con una ruta relativa, como ./saludar — _Error: Cree que una ruta relativa es la única forma de ejecutar un programa._
- **b)** El nombre saludar tiene que escribirse con mayúscula — _Error: Atribuye a las mayúsculas un error que habla de un nombre no encontrado._
- **c)** saludar es un comando interno del shell y no un programa aparte — _Error: Confunde un programa que existe como archivo con un comando interno del shell._
- **d)** /opt/herramientas no está en la lista de PATH — _correcta_

### Pregunta q6: En practica querés borrar todos los archivos .txt y conservar nota.md. ¿Qué secuencia es la más segura y por qué?

Correcta: **b**. ls *.txt muestra la lista que armaría el shell con el mismo patrón. Si es la esperada, repetir la línea con rm borra exactamente eso. Un espacio de más en rm * .txt borraría todo.

- **a)** rm * .txt, porque el espacio separa un patrón del otro y borra solo los .txt — _Error: Cree que el espacio ordena los patrones; en realidad * borra todo lo que hay._
- **b)** ls *.txt para ver la lista y, si es la esperada, rm *.txt — _correcta_
- **c)** rm -r *.txt, porque la opción -r asegura que se borre todo lo que coincide — _Error: Cree que -r hace más seguro el borrado; sirve para directorios y no cuida nada._
- **d)** rm * y recuperar nota.md después desde la papelera si hiciera falta — _Error: Supone una papelera que rm no usa: lo borrado no se recupera con facilidad._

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
| `file /usr/lib/os-release` | 3 | Ejecutado |
| `file /usr` | 3 | Ejecutado |
| `file /usr/bin/bash` | 3 | Ejecutado |
| `cat /usr/lib/os-release` | 4 | Ejecutado |
| `less /usr/lib/os-release` | 5 | Ejecutado |
| `ls /usr` | 6 | Ejecutado |
| `cd` | 7 | Ejecutado |
| `mkdir practica` | 7 | Ejecutado |
| `ls` | 7 | Ejecutado |
| `cd practica` | 7 | Ejecutado |
| `touch uno.txt` | 8 | Ejecutado |
| `touch uno.txt dos.txt` | 8 | Ejecutado |
| `cat uno.txt` | 8 | Ejecutado |
| `cp /usr/lib/os-release version.txt` | 9 | Ejecutado |
| `cat version.txt` | 9 | Ejecutado |
| `cp version.txt carpeta` | 9 | Ejecutado |
| `cp origen destino` | 9 | Marcador de sintaxis (no es un comando completo) |
| `mkdir carpeta` | 10 | Ejecutado |
| `cp version.txt copia.txt` | 10 | Ejecutado |
| `mv copia.txt carpeta` | 10 | Ejecutado |
| `mv dos.txt segundo.txt` | 10 | Ejecutado |
| `mv uno.txt carpeta/primero.txt` | 10 | Ejecutado |
| `ls carpeta` | 10 | Ejecutado |
| `rm segundo.txt` | 11 | Ejecutado |
| `rm carpeta` | 12 | Ejecutado |
| `rm -r carpeta` | 12 | Ejecutado |
| `rm -r` | 12 | Ver nota |
| `touch a1.txt a2.txt a3.txt nota.md` | 13 | Ejecutado |
| `ls *.txt` | 13 | Ejecutado |
| `ls a?.txt` | 13 | Ejecutado |
| `ls nota.*` | 13 | Ejecutado |
| `echo *.txt` | 13 | Ejecutado |
| `echo /usr/s*` | 13 | Ejecutado |
| `ls *.zip` | 13 | Ejecutado |
| `rm a*.txt` | 14 | Ejecutado |
| `rm * .txt` | 14 | Ejecutado |
| `type cd` | 15 | Ejecutado |
| `type ls` | 15 | Ejecutado |
| `which ls` | 16 | Ejecutado |
| `which cd` | 16 | Ejecutado |
| `which nombre` | 16 | Marcador de sintaxis (no es un comando completo) |
| `echo $PATH` | 17 | Ejecutado |
| `echo Hola` | 18 | Ejecutado |
| `/usr/bin/echo Hola` | 18 | Ejecutado |
| `help cd` | 19 | Ejecutado |
| `man cd` | 19 | Ver nota |
| `touch vacio.txt` | 20 | Ejecutado |
| `cp vacio.txt version.txt` | 20 | Ejecutado |
| `mv vacio.txt version.txt` | 20 | Ejecutado |
| `rm noexiste.txt` | 23 | Ejecutado |
| `cp version.txt` | 23 | Ejecutado |
| `mv version.txt` | 23 | Ejecutado |
| `ls Version.txt` | 23 | Ejecutado |
| `mkdir ../practica` | 24 | Ejecutado |
| `cd version.txt` | 24 | Ejecutado |
| `file nombre` | 24 | Marcador de sintaxis (no es un comando completo) |
| `cp /usr/lib/os-release a.txt` | consignas | Ejecutado |
| `touch b.txt` | consignas | Ejecutado |
| `mv b.txt a.txt` | consignas | Ejecutado |
| `cat a.txt` | consignas | Ejecutado |
| `cp /usr/lib/os-release b.txt` | consignas | Ejecutado |
| `mv a.txt c.txt` | consignas | Ejecutado |

«Ver nota»: son fragmentos de una línea más larga que sí se ejecutó (por ejemplo, `sort -r` dentro de `ls /usr | sort -r | head -n 3`), o una opción nombrada sola (`rm -r`).

### Transcripción real

#### Sesión 1: exploración, carpeta de práctica, comodines, errores y PATH

```text
CARPETA TEMPORAL: /tmp/verif-c2.TXev1N
estudiante@equipo:~$ # PATH (primero, con el shell recien abierto)
estudiante@equipo:~$ type cd
cd is a shell builtin
estudiante@equipo:~$ type ls
ls is /usr/bin/ls
estudiante@equipo:~$ type pwd
pwd is a shell builtin
estudiante@equipo:~$ type echo
echo is a shell builtin
estudiante@equipo:~$ type cat
cat is /usr/bin/cat
estudiante@equipo:~$ type asdfg
bash: type: asdfg: not found
estudiante@equipo:~$ which ls
/usr/bin/ls
estudiante@equipo:~$ which cd
estudiante@equipo:~$ which asdfg
estudiante@equipo:~$ echo $PATH
/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:/usr/games:/usr/local/games:/usr/lib/wsl/lib:[... carpetas de Windows omitidas ...]
estudiante@equipo:~$ /usr/bin/echo Hola
Hola
estudiante@equipo:~$ echo Hola
Hola
estudiante@equipo:~$ /usr/bin/ls /usr
bin  games  include  lib  lib64	 libexec  local	 sbin  share  src
estudiante@equipo:~$ # EXPLORAR
estudiante@equipo:~$ pwd
/home/estudiante
estudiante@equipo:~$ file /usr/lib/os-release
/usr/lib/os-release: ASCII text
estudiante@equipo:~$ file /usr
/usr: directory
estudiante@equipo:~$ file /usr/bin/bash
/usr/bin/bash: ELF 64-bit LSB pie executable, x86-64, version 1 (SYSV), dynamically linked, interpreter /lib64/ld-linux-x86-64.so.2, BuildID[sha1]=a292b52b679fb438b940f1c17e2e4951ac52ac89, for GNU/Linux 3.2.0, stripped
estudiante@equipo:~$ cat /usr/lib/os-release
PRETTY_NAME="Ubuntu 26.04.1 LTS"
NAME="Ubuntu"
VERSION_ID="26.04"
VERSION="26.04.1 LTS (Resolute Raccoon)"
VERSION_CODENAME=resolute
ID=ubuntu
ID_LIKE=debian
HOME_URL="https://www.ubuntu.com/"
SUPPORT_URL="https://help.ubuntu.com/"
BUG_REPORT_URL="https://bugs.launchpad.net/ubuntu/"
PRIVACY_POLICY_URL="https://www.ubuntu.com/legal/terms-and-policies/privacy-policy"
UBUNTU_CODENAME=resolute
LOGO=ubuntu-logo
estudiante@equipo:~$ less /usr/lib/os-release
=PRETTY_NAME="Ubuntu 26.04.1 LTS"
NAME="Ubuntu"
VERSION_ID="26.04"
VERSION="26.04.1 LTS (Resolute Raccoon)"
VERSION_CODENAME=resolute
ID=ubuntu
ID_LIKE=debian
HOME_URL="https://www.ubuntu.com/"
SUPPORT_URL="https://help.ubuntu.com/"
BUG_REPORT_URL="https://bugs.launchpad.net/ubuntu/"
PRIVACY_POLICY_URL="https://www.ubuntu.com/legal/terms-and-policies/privacy-poli cy"
UBUNTU_CODENAME=resolute
LOGO=ubuntu-logo
/usr/lib/os-release (END)>estudiante@equipo:~$
estudiante@equipo:~$ ls /usr
bin  games  include  lib  lib64	 libexec  local	 sbin  share  src
estudiante@equipo:~$ help cd
cd: cd [-L|[-P [-e]]] [-@] [dir]
    Change the shell working directory.

    Change the current directory to DIR.  The default DIR is the value of the
    HOME shell variable. If DIR is "-", it is converted to $OLDPWD.

    The variable CDPATH defines the search path for the directory containing
    DIR.  Alternative directory names in CDPATH are separated by a colon (:).
    A null directory name is the same as the current directory.  If DIR begins
    with a slash (/), then CDPATH is not used.

    If the directory is not found, and the shell option `cdable_vars' is set,
    the word is assumed to be  a variable name.  If that variable has a value,
    its value is used for DIR.

    Options:
      -L	force symbolic links to be followed: resolve symbolic
    		links in DIR after processing instances of `..'
      -P	use the physical directory structure without following
    		symbolic links: resolve symbolic links in DIR before
    		processing instances of `..'
      -e	if the -P option is supplied, and the current working
    		directory cannot be determined successfully, exit with
    		a non-zero status
      -@	on systems that support it, present a file with extended
    		attributes as a directory containing the file attributes

    The default is to follow symbolic links, as if `-L' were specified.
    `..' is processed by removing the immediately previous pathname component
    back to a slash or the beginning of DIR.

    Exit Status:
    Returns 0 if the directory is changed, and if $PWD is set successfully when
    -P is used; non-zero otherwise.
estudiante@equipo:~$ # PRACTICA
estudiante@equipo:~$ cd
estudiante@equipo:~$ mkdir practica
estudiante@equipo:~$ ls
practica
estudiante@equipo:~$ cd practica
estudiante@equipo:~/practica$ pwd
/home/estudiante/practica
estudiante@equipo:~/practica$ touch uno.txt
estudiante@equipo:~/practica$ ls
uno.txt
estudiante@equipo:~/practica$ touch uno.txt dos.txt
estudiante@equipo:~/practica$ ls
dos.txt	 uno.txt
estudiante@equipo:~/practica$ cp /usr/lib/os-release version.txt
estudiante@equipo:~/practica$ ls
dos.txt	 uno.txt  version.txt
estudiante@equipo:~/practica$ cat version.txt
PRETTY_NAME="Ubuntu 26.04.1 LTS"
NAME="Ubuntu"
VERSION_ID="26.04"
VERSION="26.04.1 LTS (Resolute Raccoon)"
VERSION_CODENAME=resolute
ID=ubuntu
ID_LIKE=debian
HOME_URL="https://www.ubuntu.com/"
SUPPORT_URL="https://help.ubuntu.com/"
BUG_REPORT_URL="https://bugs.launchpad.net/ubuntu/"
PRIVACY_POLICY_URL="https://www.ubuntu.com/legal/terms-and-policies/privacy-policy"
UBUNTU_CODENAME=resolute
LOGO=ubuntu-logo
estudiante@equipo:~/practica$ cp version.txt copia.txt
estudiante@equipo:~/practica$ mkdir carpeta
estudiante@equipo:~/practica$ mv copia.txt carpeta
estudiante@equipo:~/practica$ ls
carpeta	 dos.txt  uno.txt  version.txt
estudiante@equipo:~/practica$ ls carpeta
copia.txt
estudiante@equipo:~/practica$ mv dos.txt segundo.txt
estudiante@equipo:~/practica$ ls
carpeta	 segundo.txt  uno.txt  version.txt
estudiante@equipo:~/practica$ mv uno.txt carpeta/primero.txt
estudiante@equipo:~/practica$ ls carpeta
copia.txt  primero.txt
estudiante@equipo:~/practica$ ls
carpeta	 segundo.txt  version.txt
estudiante@equipo:~/practica$ rm segundo.txt
estudiante@equipo:~/practica$ ls
carpeta	 version.txt
estudiante@equipo:~/practica$ rm carpeta
rm: cannot remove 'carpeta': Is a directory
estudiante@equipo:~/practica$ rm -r carpeta
estudiante@equipo:~/practica$ ls
version.txt
estudiante@equipo:~/practica$ # SOBRESCRIBIR
estudiante@equipo:~/practica$ touch vacio.txt
estudiante@equipo:~/practica$ cp vacio.txt version.txt
estudiante@equipo:~/practica$ cat version.txt
estudiante@equipo:~/practica$ cp /usr/lib/os-release version.txt
estudiante@equipo:~/practica$ mv vacio.txt version.txt
estudiante@equipo:~/practica$ cat version.txt
estudiante@equipo:~/practica$ # COMODINES
estudiante@equipo:~/practica$ touch a1.txt a2.txt a3.txt nota.md
estudiante@equipo:~/practica$ ls *.txt
a1.txt	a2.txt	a3.txt	version.txt
estudiante@equipo:~/practica$ ls a?.txt
a1.txt	a2.txt	a3.txt
estudiante@equipo:~/practica$ ls a*
a1.txt	a2.txt	a3.txt
estudiante@equipo:~/practica$ echo *.txt
a1.txt a2.txt a3.txt version.txt
estudiante@equipo:~/practica$ ls nota.*
nota.md
estudiante@equipo:~/practica$ echo /usr/s*
/usr/sbin /usr/share /usr/src
estudiante@equipo:~/practica$ echo /usr/s?c
/usr/src
estudiante@equipo:~/practica$ rm a*.txt
estudiante@equipo:~/practica$ ls
nota.md	 version.txt
estudiante@equipo:~/practica$ # ERRORES
estudiante@equipo:~/practica$ cp
cp: missing file operand
Try 'cp --help' for more information.
estudiante@equipo:~/practica$ cp version.txt
cp: missing destination file operand after 'version.txt'
Try 'cp --help' for more information.
estudiante@equipo:~/practica$ cat noexiste.txt
cat: noexiste.txt: No such file or directory
estudiante@equipo:~/practica$ cat carpeta
cat: carpeta: No such file or directory
estudiante@equipo:~/practica$ mkdir ../practica
mkdir: ../practica: File exists
estudiante@equipo:~/practica$ cd version.txt
bash: cd: version.txt: Not a directory
estudiante@equipo:~/practica$ rm noexiste.txt
rm: cannot remove 'noexiste.txt': No such file or directory
estudiante@equipo:~/practica$ mv version.txt
mv: missing destination file operand after 'version.txt'
Try 'mv --help' for more information.
estudiante@equipo:~/practica$ mv noexiste.txt otro.txt
mv: cannot stat 'noexiste.txt': No such file or directory
estudiante@equipo:~/practica$ ls Version.txt
ls: cannot access 'Version.txt': No such file or directory
estudiante@equipo:~/practica$ Ls
bash: Ls: command not found
estudiante@equipo:~/practica$ cd
estudiante@equipo:~$ mkdir practica
mkdir: practica: File exists
estudiante@equipo:~$ rm practica
rm: cannot remove 'practica': Is a directory
estudiante@equipo:~$ cd practica
estudiante@equipo:~/practica$ exit
exit
RESTOS DENTRO DE LA CARPETA: 6
## carpeta temporal eliminada: /tmp/verif-c2.TXev1N ya no existe
historial antes: 998 1796166860 ; despues: 998 1796166860
```

#### Sesión 2: comprobaciones puntuales

```text
CARPETA TEMPORAL: /tmp/verif-c2.jhBUIG
estudiante@equipo:~$ mkdir practica
estudiante@equipo:~$ cd practica
estudiante@equipo:~/practica$ cp /usr/lib/os-release version.txt
estudiante@equipo:~/practica$ touch version.txt
estudiante@equipo:~/practica$ cat version.txt
PRETTY_NAME="Ubuntu 26.04.1 LTS"
NAME="Ubuntu"
VERSION_ID="26.04"
VERSION="26.04.1 LTS (Resolute Raccoon)"
VERSION_CODENAME=resolute
ID=ubuntu
ID_LIKE=debian
HOME_URL="https://www.ubuntu.com/"
SUPPORT_URL="https://help.ubuntu.com/"
BUG_REPORT_URL="https://bugs.launchpad.net/ubuntu/"
PRIVACY_POLICY_URL="https://www.ubuntu.com/legal/terms-and-policies/privacy-policy"
UBUNTU_CODENAME=resolute
LOGO=ubuntu-logo
estudiante@equipo:~/practica$ mkdir carpeta
estudiante@equipo:~/practica$ cp version.txt carpeta
estudiante@equipo:~/practica$ ls carpeta
version.txt
estudiante@equipo:~/practica$ cp version.txt texto.png
estudiante@equipo:~/practica$ file texto.png
texto.png: ASCII text
estudiante@equipo:~/practica$ touch sinextension
estudiante@equipo:~/practica$ ls
carpeta	 sinextension  texto.png  version.txt
estudiante@equipo:~/practica$ ls *.zip
ls: cannot access '*.zip': No such file or directory
estudiante@equipo:~/practica$ which pwd
/usr/bin/pwd
estudiante@equipo:~/practica$ which echo
/usr/bin/echo
estudiante@equipo:~/practica$ ls /usr/bin/cd
ls: cannot access '/usr/bin/cd': No such file or directory
estudiante@equipo:~/practica$ rm --help
Usage: rm [OPTION]... [FILE]...
Remove (unlink) the FILE(s).

  -f, --force           ignore nonexistent files and arguments, never prompt
  -i                    prompt before every removal
  -I                    prompt once before removing more than three files, or
                          when removing recursively; less intrusive than -i,
                          while still giving protection against most mistakes
      --interactive[=WHEN]  prompt according to WHEN: never, once (-I), or
                          always (-i); without WHEN, prompt always
      --one-file-system  when removing a hierarchy recursively, skip any
                          directory that is on a file system different from
                          that of the corresponding command line argument
      --no-preserve-root  do not treat '/' specially
      --preserve-root[=all]  do not remove '/' (default);
                              with 'all', reject any command line argument
                              on a separate device from its parent
  -r, -R, --recursive   remove directories and their contents recursively
  -d, --dir             remove empty directories
  -v, --verbose         explain what is being done
      --help        display this help and exit
      --version     output version information and exit

By default, rm does not remove directories.  Use the --recursive (-r or -R)
option to remove each listed directory, too, along with all of its contents.

Any attempt to remove a file whose last file name component is '.' or '..'
is rejected with a diagnostic.

To remove a file whose name starts with a '-', for example '-foo',
use one of these commands:
  rm -- -foo

  rm ./-foo

If you use rm to remove a file, it might be possible to recover
some of its contents, given sufficient expertise and/or time.  For greater
assurance that the contents are unrecoverable, consider using shred(1).

GNU coreutils online help: <https://www.gnu.org/software/coreutils/>
Report any translation bugs to <https://translationproject.org/team/>
Full documentation <https://www.gnu.org/software/coreutils/rm>
or available locally via: info '(coreutils) rm invocation'
estudiante@equipo:~/practica$ mkdir trampa
estudiante@equipo:~/practica$ cd trampa
estudiante@equipo:~/practica/trampa$ touch a.txt b.txt c.md
estudiante@equipo:~/practica/trampa$ ls
a.txt  b.txt  c.md
estudiante@equipo:~/practica/trampa$ rm * .txt
rm: cannot remove '.txt': No such file or directory
estudiante@equipo:~/practica/trampa$ ls
estudiante@equipo:~/practica/trampa$ cd ..
estudiante@equipo:~/practica$ rmdir trampa
estudiante@equipo:~/practica$ ls
carpeta	 sinextension  texto.png  version.txt
estudiante@equipo:~/practica$ exit
exit
## carpeta temporal eliminada: /tmp/verif-c2.jhBUIG ya no existe
historial antes: 998 1796166860 ; despues: 998 1796166860
```

#### Sesión 3: consignas 1, 4 y 5

```text
CARPETA TEMPORAL: /tmp/verif-c2c.Gh4Nnv
estudiante@equipo:~$ mkdir practica
estudiante@equipo:~$ cd practica
estudiante@equipo:~/practica$ mkdir consigna1
estudiante@equipo:~/practica$ cd consigna1
estudiante@equipo:~/practica/consigna1$ cp /usr/lib/os-release a.txt
estudiante@equipo:~/practica/consigna1$ touch b.txt
estudiante@equipo:~/practica/consigna1$ mv b.txt a.txt
estudiante@equipo:~/practica/consigna1$ ls
a.txt
estudiante@equipo:~/practica/consigna1$ cat a.txt
estudiante@equipo:~/practica/consigna1$ cp /usr/lib/os-release b.txt
estudiante@equipo:~/practica/consigna1$ mv a.txt c.txt
estudiante@equipo:~/practica/consigna1$ ls
b.txt  c.txt
estudiante@equipo:~/practica/consigna1$ cd ..
estudiante@equipo:~/practica$ mkdir consigna4
estudiante@equipo:~/practica$ cd consigna4
estudiante@equipo:~/practica/consigna4$ mkdir texto copias pendiente
estudiante@equipo:~/practica/consigna4$ cp /usr/lib/os-release texto/uno.txt
estudiante@equipo:~/practica/consigna4$ cp /usr/lib/os-release texto/dos.txt
estudiante@equipo:~/practica/consigna4$ cp texto/uno.txt copias/primera.txt
estudiante@equipo:~/practica/consigna4$ cp texto/dos.txt copias/segunda.txt
estudiante@equipo:~/practica/consigna4$ touch pendiente/idea.txt
estudiante@equipo:~/practica/consigna4$ mv pendiente copias
estudiante@equipo:~/practica/consigna4$ rm texto/dos.txt
estudiante@equipo:~/practica/consigna4$ rm -r copias/pendiente
estudiante@equipo:~/practica/consigna4$ ls
copias	texto
estudiante@equipo:~/practica/consigna4$ ls texto
uno.txt
estudiante@equipo:~/practica/consigna4$ ls copias
primera.txt  segunda.txt
estudiante@equipo:~/practica/consigna4$ cd ..
estudiante@equipo:~/practica$ type cd ls pwd echo cat mkdir which type
cd is a shell builtin
ls is hashed (/usr/bin/ls)
pwd is a shell builtin
echo is a shell builtin
cat is hashed (/usr/bin/cat)
mkdir is hashed (/usr/bin/mkdir)
which is /usr/bin/which
type is a shell builtin
estudiante@equipo:~/practica$ file /usr/bin/bash /usr/lib/os-release /usr
/usr/bin/bash:       ELF 64-bit LSB pie executable, x86-64, version 1 (SYSV), dynamically linked, interpreter /lib64/ld-linux-x86-64.so.2, BuildID[sha1]=a292b52b679fb438b940f1c17e2e4951ac52ac89, for GNU/Linux 3.2.0, stripped
/usr/lib/os-release: ASCII text
/usr:                directory
estudiante@equipo:~/practica$ exit
exit
## carpeta temporal eliminada: /tmp/verif-c2c.Gh4Nnv ya no existe
historial antes: 998 1796166860 ; despues: 998 1796166860
```

#### Sesión 4: texto corrido

```text
CARPETA TEMPORAL: /tmp/verif-c2d.ZYsQ7h
estudiante@equipo:~$ mkdir practica
estudiante@equipo:~$ cd practica
estudiante@equipo:~/practica$ touch uno.txt
estudiante@equipo:~/practica$ cat uno.txt
estudiante@equipo:~/practica$ exit
exit
## carpeta temporal eliminada: /tmp/verif-c2d.ZYsQ7h ya no existe
historial antes: 998 1796166860 ; despues: 998 1796166860
```

## B8. Decisiones y dudas

### Decisiones que tomé

1. **`PATH` sin hablar de «variables».** `echo $PATH` obliga a mostrar el signo `$`. Se explica como «pide el contenido de PATH» y no se dice «variable»: las variables de entorno son del subtema 5.
2. **Sin `ls -l`.** Su primera columna son los permisos (subtema 4). Se exploran archivos con `file`, `cat` y `less`.
3. **`file` sobre enlaces.** En este Ubuntu muchos programas (`ls`, `cat`…) son enlaces a un mismo ejecutable y `file /usr/bin/ls` lo dice. Para no introducir enlaces se usa `/usr/bin/bash`, que es un ejecutable, en el texto y en la consigna 5.
4. **`type ls` puede decir `hashed`.** Pasa si ya se usó el comando. Se avisa en la nota de la diapositiva 15.
5. **Archivos con texto sin escribir texto.** Crear contenido necesitaría redirección (subtema 3) o un editor (fuera de E0). Por eso los archivos con texto salen de copiar `/usr/lib/os-release`.
6. **`/usr/lib/os-release` y no `/etc/os-release`.** El segundo es un enlace al primero; con `file` se vería «symbolic link».
7. **`cp` y `mv` pisan sin avisar**, `rm` no tiene papelera: se muestran con ejemplos reales (diapositivas 11, 14, 20) porque es la fuente del error más común del subtema.
8. **Dos preguntas conductoras**: «¿qué clase de archivo es?» y «¿dónde está el programa de este comando?» ordenan el subtema.
9. **Pregunta 5 hipotética.** Usa `/opt/herramientas/saludar`, un programa que no existe, para razonar sobre PATH. No se ejecutó (marcado «no probado: ejemplo hipotético»). El resto de los comandos de las preguntas sí se ejecutó.
10. **Mención de la FHS.** Los propósitos de `/etc`, `/usr/bin`, `/home` y `/tmp` salen del Filesystem Hierarchy Standard 3.0 (sección 3 y 4), citado en la diapositiva 6.

### Dudas

1. **Densidad.** La presentación llega a unos 43 minutos con la fórmula del validador, con 26 diapositivas. Si en tu lectura resulta larga, lo primero que se puede recortar es la 18 (ejecutar por la ruta) y la 22 (cuándo copiar, mover o borrar).
2. **Comodines.** Son de TLCL cap. 4 pero no están en la lista de subtemas. Los incluí porque `rm` con comodines es el error más peligroso del subtema. ¿Los dejamos?
3. **Horas de E0.** Con subtemas de unos 100 minutos, las 15 h de la etapa no cierran (ver CONTEXTO). No se tocaron.
4. **`less`.** Es interactivo y la transcripción lo muestra con su línea `(END)`. ¿Querés que se pida usarlo en una consigna?
