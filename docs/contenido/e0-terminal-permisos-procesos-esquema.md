# Esquema del subtema `e0-terminal-permisos-procesos` (paso C4)

Escrito junto con el texto, sin parada intermedia, por el mismo flujo de C2 y C3. Lo que sigue describe el contenido real de `content/`. El subtema es el cuarto de la unidad `e0-terminal`.

## B1. Lector, alcance y entorno

### Lector

Estudiante de primer año de Ingeniería en Informática. Ya hizo los subtemas 1 a 3: se mueve por los directorios, crea, copia, mueve y borra archivos en una carpeta de práctica, usa `>`, `|` y `echo $?`. Desarrolla en Windows y practica en Ubuntu (WSL2).

Se da por sabido: lo de los subtemas 1 a 3, incluidos `ls`, `cat`, `mkdir`, `cd`, `echo`, las redirecciones y el código de salida.

### Alcance

**En `docs/referencia/e0-subtemas.md`:** permisos de archivos; qué es un proceso; señales y trabajos. Referencias propuestas: The Linux Command Line, cap. 9 (*Permissions*) y cap. 10 (*Processes*); Missing Semester, clase 1, ejercicios 2 y 9. Requiere el subtema 2. Nivel F, 75 minutos en la lista (100 en este texto).

| Entra | No entra |
|---|---|
| Usuarios, grupos y propietario; leer `ls -l` y `ls -ld` | `chown`, `chgrp`, `umask`, permisos especiales (`setuid`, `setgid`, *sticky*) |
| `r`, `w`, `x` en archivos y carpetas; `chmod` simbólico y octal | `chmod -R`, cambiar permisos fuera de la carpeta de práctica |
| El administrador y `sudo`, **solo explicados** | Usar `sudo` o `su`; contraseñas; cambiar de identidad |
| Qué es un proceso, el PID y `ps` | `top`, `pgrep`, `pkill`, `killall`, `nice`, `renice` |
| `sleep`, `&`, `jobs`, Ctrl-C, Ctrl-Z, `bg`, `fg` | `nohup`, `disown`, `trap`, `wait`, `$!` |
| Las señales `INT`, `TERM`, `STOP`, `CONT`, `KILL` con `kill` y `kill -l` | `kill` por nombre o sobre varios procesos; `kill -1`; señales sobre procesos que no inició el estudiante |

### Entorno y reglas de seguridad

Ubuntu en WSL2. Solo se crean y cambian archivos y carpetas dentro de `~/practica`, en la misma consigna. Todo permiso se cambia únicamente sobre lo que el estudiante acaba de crear. `kill` se usa solo con el número de un trabajo (`%1`) o con el PID de un `sleep` iniciado en ese momento. `sudo` y `su` se nombran en una diapositiva y no se ejecutan ni se piden en ninguna consigna. No se toca ningún archivo de inicio del shell.

## B2. Esquema diapositiva por diapositiva

### Resumen

| N.º | Título | Conceptos nuevos | Palabras (visibles + nota) |
|---|---|---|---|
| 1 | Quién puede hacer qué con un archivo, y cómo controlar lo que está corriendo | — | 129 + 126 |
| 2 | Un archivo que no te deja abrirlo | mensaje «Permission denied» | 108 + 69 |
| 3 | Usuarios y grupos | usuario, grupo; `whoami`, `id -gn` | 91 + 61 |
| 4 | Ver quién es el dueño: ls -l | propietario; `ls -l` | 123 + 76 |
| 5 | Las nueve letras: los permisos | permisos; las nueve letras | 141 + 81 |
| 6 | Qué permite cada letra | `r`, `w`, `x` en archivos y carpetas; `ls -ld` | 126 + 68 |
| 7 | Cambiar permisos: chmod | `chmod` simbólico | 155 + 64 |
| 8 | Quitarte un permiso a propósito | — (quitar un permiso a propósito) | 120 + 69 |
| 9 | Un archivo con comandos y el permiso x | `./archivo`; el permiso `x` | 144 + 77 |
| 10 | Notación octal | notación octal | 143 + 85 |
| 11 | Carpetas sin x | — (`x` en carpetas) | 107 + 81 |
| 12 | El administrador y sudo | administrador; `sudo` (solo se explica) | 100 + 80 |
| 13 | Qué es un proceso | proceso, PID; `ps` | 118 + 62 |
| 14 | Un proceso que dura: sleep, segundo plano y jobs | segundo plano, trabajo; `sleep`, `&`, `jobs` | 173 + 65 |
| 15 | Interrumpir con Ctrl-C | Ctrl-C | 67 + 86 |
| 16 | Pausar y reanudar: Ctrl-Z, bg y fg | Ctrl-Z, `bg`, `fg`, `%n` | 124 + 77 |
| 17 | Qué es una señal | señal; `kill -l` | 97 + 63 |
| 18 | Mandar una señal: kill | `kill` | 142 + 80 |
| 19 | Más señales con kill: STOP, CONT y KILL | `STOP`, `CONT`, `KILL` | 133 + 81 |
| 20 | Ejemplo guiado: un archivo, un proceso y una señal | — (ejemplo guiado) | 139 + 46 |
| 21 | Lectura | — | 18 + 46 |
| 22 | Cuándo cambiar permisos y cuándo no | — | 141 + 55 |
| 23 | Errores frecuentes: permisos | — | 95 + 63 |
| 24 | Errores frecuentes: trabajos y kill | — | 91 + 39 |
| 25 | Consignas | — | 91 + 55 |
| 26 | Cierre | — | 82 + 39 |

### Duración

Fórmula del validador (`estimarMinutos`, importada de `src/lib/contenido/presentacion.ts`): diapositivas × 0,5 + palabras (visibles y de `Note:`, solo las que tienen letra o número) / 130.

| Cálculo | Diapositivas | Palabras | Minutos |
|---|---|---|---|
| **Texto escrito** | 26 | 4792 | **49.9** |
| Rango pedido | — | — | 38 a 50 |

La primera versión daba 54,1 minutos. Se llegó a 49.9 con dos fusiones (`jobs` dentro de la diapositiva de `sleep` y `&`; `KILL` dentro de la de `STOP` y `CONT`), sin pegar la salida de `kill -l` y recortando notas.

### Término, dónde se define y dónde se usa por primera vez

Generada y verificada por un programa temporal fuera del repositorio. Busca cada término, y cada comando nuevo, fuera de los bloques de salida y en las notas; el resultado fue «0 usos antes de la definición». «permisos» como nombre de la carpeta `mkdir permisos` de la diapositiva 2 es un nombre de carpeta, no el término.

| Término | Se define en | Aparece (marcado) en | ¿Antes de definirse? |
|---|---|---|---|
| usuario | 3 | 3 | No |
| grupo | 3 | 3 | No |
| propietario | 4 | 4 | No |
| permisos | 5 | 5 | No |
| administrador | 12 | 12 | No |
| proceso | 13 | 13 | No |
| PID | 13 | 13 | No |
| segundo plano | 14 | 14 | No |
| trabajo | 14 | 14 | No |
| señal | 17 | 17 | No |

## B3. Glosario borrador

| Término | Definición | Ejemplo |
|---|---|---|
| **usuario** | Cada cuenta con la que se trabaja en el sistema: el sistema anota a nombre de qué usuario se hace cada cosa. | `whoami` muestra con qué usuario estás trabajando. |
| **grupo** | Un conjunto de cuentas de {{t:usuario}} al que se le puede dar acceso a ciertos {{t:archivo}}. | `id -gn` muestra el nombre de tu grupo. |
| **propietario** | El {{t:usuario}} dueño de un {{t:archivo}} o de un {{t:directorio}}: el que decide qué pueden hacer con él los demás. | En `ls -l`, el primer nombre que aparece después del número es el propietario y el segundo es el {{t:grupo}}. |
| **permisos** | Las reglas de un {{t:archivo}} o de un {{t:directorio}} que dicen qué puede hacer cada clase de persona: leer (`r`), escribir (`w`) o ejecutar (`x`). | `-rw-r--r--` significa que el {{t:propietario}} lee y escribe, y el {{t:grupo}} y los demás solo leen. |
| **administrador** | El {{t:usuario}} que puede cambiar casi cualquier cosa del sistema, por eso se usa solo para lo que lo necesita. | Instalar un programa para todo el sistema lo hace el administrador; en este subtema no se usa. |
| **proceso** | Un {{t:programa}} mientras se está ejecutando. | `ps` lista los procesos de tu {{t:terminal}}: el {{t:shell}} y el propio `ps`. |
| **PID** | El número con que el sistema identifica a un {{t:proceso}}. | En la salida de `ps`, la columna `PID` muestra ese número. |
| **segundo plano** | Forma de ejecutar un {{t:comando}} sin esperar a que termine: el {{t:shell}} devuelve el {{t:prompt}} enseguida. | `sleep 300 &` arranca una espera en segundo plano. |
| **trabajo** | Un {{t:proceso}} que lanzaste desde una {{t:terminal}} y que el {{t:shell}} tiene anotado con un número corto. | `jobs` lista los trabajos de la terminal; `[1]` es el número del primero. |
| **señal** | Un aviso corto que se le manda a un {{t:proceso}} para pedirle algo: terminar, pausar o continuar. | Ctrl-C manda la señal `INT`; `kill` manda `TERM` si no se indica otra. |

Reutilizados de los subtemas anteriores: archivo, directorio, programa, comando, terminal, shell y prompt.

## B4. Referencias

| Id | Recurso y parte | Cómo se verificó (en la fuente) | Tipo |
|---|---|---|---|
| `tlcl-permisos` | The Linux Command Line 25.12A, capítulo 9 | Índice del PDF: «Users, Group Members, and Everybody Else» p. 94, «Reading, Writing, and Executing» p. 95, «chmod – Change File Mode» p. 97, «What the Heck is Octal?» p. 98, «Setting File Mode with the GUI» p. 101. Se cita de la p. 94 a la 100. Los apartados de `umask`, permisos especiales, `su`, `sudo`, `chown` y `chgrp` (desde la p. 102) no se piden. | Obligatoria. Inglés. |
| `tlcl-procesos` | The Linux Command Line 25.12A, capítulo 10 | Índice: «How a Process Works» p. 113, «Viewing Processes» p. 114, «Viewing Processes Dynamically with top» p. 117, «Controlling Processes» p. 119, «Changing Process Priority» p. 123, «Signals» p. 124, «Sending Signals to Processes with kill» p. 125, «Making a Process Hang-Up Proof» p. 128. Se cita de la p. 113 a la 116 y de la 119 a la 127, sin la p. 123 («Changing Process Priority»). | Obligatoria. Inglés. |
| `ms-senales` | Missing Semester 2026, clase 2: <https://missing.csail.mit.edu/2026/command-line-environment/> | Se abrió la página el 2026-12-04. Sección «Signals» (`#signals`): Ctrl-C y `SIGINT`, `SIGTERM` con `kill`, Ctrl-Z, `jobs`, `fg`, `bg` y `&`, con una sesión de ejemplo. Después siguen `nohup`, `disown`, un programa en Python y `trap`, que se excluyen. | Opcional. Inglés. |
| `ms-permisos` | Missing Semester 2026, clase 1: <https://missing.csail.mit.edu/2026/course-shell/> | Se abrió la página el 2026-12-04. Sección «Exercises»: el segundo ejercicio pregunta qué significan los diez primeros caracteres de `ls -l /`; el noveno pide ejecutar `./check.sh`, hacer `chmod +x check.sh` y explicar por qué hace falta. Ese archivo es el del ejercicio 8, que es del subtema 5. | Opcional. Inglés. |

Los dos recursos son los que ya existen en `content/datos/recursos.yaml` (ambos con `acceso: gratuito`): no se agregó ninguno. `parteVerificada` es `true` en las cuatro porque la parte se comprobó abriendo la fuente. Las dos páginas de Missing Semester y el PDF 25.12A se leyeron de copias guardadas en una carpeta temporal fuera del repositorio; no se instaló nada.

## B5. Consignas

### Consigna 1 (predecir)

**Predecir permisos.** Sin ejecutar nada, anotá qué va a mostrar cada `ls -l` y cada `cat` de esta secuencia, y el valor que muestra `echo $?`. Para ejecutarla después, creá una carpeta nueva dentro de `practica` (por ejemplo, `consigna1`) y trabajá ahí.

```bash
echo hola > a.txt
chmod 640 a.txt
ls -l a.txt
chmod g-r a.txt
chmod o+w a.txt
ls -l a.txt
chmod u-r a.txt
cat a.txt
echo $?
chmod 400 a.txt
ls -l a.txt
```

Después ejecutala y explicá cada diferencia entre tu predicción y lo que apareció. Al terminar, devolvele al archivo el permiso de escritura del propietario para poder borrarlo sin problemas.

**Para darla por resuelta:** las predicciones escritas antes de ejecutar, las salidas reales y una explicación de cada diferencia, o de por qué no hubo ninguna.

### Consigna 2 (romper)

Provocá a propósito tres problemas distintos con comandos de este subtema: uno en el que el shell se niegue a ejecutar un archivo que creaste, otro en el que no puedas leer un archivo que está dentro de una carpeta tuya aunque el archivo exista, y otro en el que `kill` te diga que el trabajo no existe. Copiá cada comando y lo que pasó, señalá la causa, corregí la línea y mostrá que funciona. Trabajá dentro de `practica`, con archivos y carpetas que hayas creado en esta consigna, y usá `kill` solo con el número de un `sleep` que hayas iniciado vos.

**Para darla por resuelta:** tres pares «comando con el problema y lo que pasó» y «comando corregido y resultado», con una frase sobre la causa de cada uno, y la comprobación de que no quedó ningún trabajo tuyo corriendo.

### Consigna 3 (explicar)

**Explicar con ejemplos propios.** Para alguien que recién empieza, explicá con tus palabras dos diferencias: qué significa la `x` en un archivo y qué significa en una carpeta, y qué diferencia hay entre el número de un trabajo y el PID de un proceso. Apoyate en comandos tuyos, ejecutados en tu carpeta de práctica, y decí qué muestran.

**Para darla por resuelta:** los comandos ejecutados con lo que mostraron, y una explicación propia de cada diferencia. No vale copiar una definición.

### Consigna 4 (implementar)

**Controlar un trabajo de punta a punta.** Dentro de `practica`, creá una carpeta `consigna4` y trabajá solo ahí. Creá un archivo `pausa.sh` cuyo único contenido sea una espera de 90 segundos. Dale permisos, con la notación octal, para que el propietario pueda leerlo, escribirlo y ejecutarlo, y para que el grupo y los demás solo puedan leerlo. Ejecutalo en segundo plano, mostrá que figura como trabajo, pausalo con una señal, comprobá que quedó detenido, reanudalo y terminalo, siempre por el número del trabajo.

**Para darla por resuelta:** los comandos en orden, con el resultado de `ls -l pausa.sh` y de cada `jobs`, y una frase que explique por qué usaste el número que usaste para elegir los permisos.

### Consigna 5 (predecir)

**Predecir una lista de trabajos.** Sin ejecutar nada, anotá qué va a mostrar cada `jobs` de esta secuencia, con el número y el estado de cada trabajo. Después ejecutala en una terminal nueva y compará.

```bash
sleep 100 &
sleep 200 &
jobs
kill %1
jobs
kill %2
jobs
```

**Para darla por resuelta:** las predicciones por escrito antes de ejecutar, las tres salidas de `jobs` reales y una explicación de cada diferencia, o de por qué no hubo ninguna. Los dos `sleep` los terminás vos con `kill`: no dejes ninguno corriendo.

## B6. Preguntas del cuestionario

### Pregunta q10: En practica creás espera.sh con echo 'sleep 120' > espera.sh y escribís ./espera.sh. El shell responde «Permission denied». El archivo existe y su contenido es correcto. ¿Qué falta?

Correcta: **c**. Un archivo recién creado con > no tiene el permiso x, y sin él el shell no lo ejecuta. Con chmod u+x espera.sh el propietario puede ejecutarlo. El nombre del archivo no decide nada.

- **a)** Que el nombre termine en .exe, porque el shell solo ejecuta archivos con ese tipo de nombre — _Error: Cree que la extensión decide si se ejecuta; lo decide el permiso x._
- **b)** Escribir sleep ./espera.sh, para que sleep sea quien lo ejecute y no el shell — _Error: Confunde ejecutar el archivo con pasárselo como argumento a otro comando._
- **c)** Darle el permiso x al propietario, con chmod u+x espera.sh, y volver a ejecutarlo — _correcta_
- **d)** Darle el permiso r al grupo, con chmod g+r espera.sh, porque sin ese bloque no corre — _Error: Mezcla el bloque del grupo con el del propietario; lo que falta es la x de quien lo ejecuta._

### Pregunta q11: Tenés una carpeta datos con un archivo a.txt adentro, y ejecutás chmod u-x datos. Después, desde la carpeta que la contiene, escribís cat datos/a.txt. ¿Qué pasa?

Correcta: **b**. Sin x en la carpeta no se puede pasar por ella para llegar a lo que tiene adentro, aunque el archivo tenga sus permisos intactos. Con chmod u+x datos se arregla.

- **a)** Muestra el contenido, porque los permisos de a.txt no cambiaron y son los únicos que importan — _Error: Mira solo el archivo; para llegar a él hace falta x en cada carpeta del camino._
- **b)** Falla con «Permission denied»: sin x no se puede pasar por la carpeta para llegar a a.txt — _correcta_
- **c)** Borra a.txt, porque quitarle x a una carpeta la deja vacía y lo de adentro se pierde — _Error: Cree que quitar un permiso cambia el contenido; los permisos solo deciden qué se puede hacer._
- **d)** Falla, porque cat necesita que la carpeta tenga w para poder leer lo que tiene dentro — _Error: Confunde w, que sirve para crear o borrar dentro de la carpeta, con x, que permite pasar por ella._

### Pregunta q12: Ejecutás sleep 300 & y el shell responde [1] 481. Después escribís kill %1. ¿Qué hace ese kill?

Correcta: **d**. Con % se indica el número de trabajo, el que está entre corchetes: 1. Sin otra indicación, kill manda la señal TERM, que le pide al proceso que termine. 481 es el PID, que se usaría sin el porcentaje.

- **a)** Manda TERM al proceso cuyo PID es 1, que es el que corresponde al número entre corchetes — _Error: Lee %1 como un PID; el porcentaje indica el número de trabajo, y un PID 1 sería un proceso del sistema._
- **b)** Termina el trabajo número 481, porque ese es el número que el shell mostró al arrancarlo — _Error: Confunde el PID con el número de trabajo; con % se usa el número entre corchetes._
- **c)** Pausa el trabajo con la señal STOP; para terminarlo hace falta escribir kill -9 — _Error: Cree que kill sin opción pausa; sin otra indicación manda TERM, que pide terminar._
- **d)** Le manda TERM al trabajo 1, el sleep, y le pide que termine — _correcta_

## B7. Verificación de comandos

> **Nota:** el usuario y el equipo reales fueron reemplazados por `estudiante` y `equipo`. La carpeta temporal de la sesión hace de directorio personal (`/home/estudiante`). La longitud del prompt puede cambiar, pero las salidas son las reales. Los PID y las fechas son los de la sesión; en tu máquina serán otros. Los mensajes de `chmod` y de `ls` de este Ubuntu son los de *uutils coreutils* y pueden diferir de los de GNU: el texto lo avisa.

### Cómo se hizo

- Sesiones **interactivas reales en un pseudo-terminal** (`pty`) dentro de Ubuntu 26.04.1 LTS sobre WSL2, porque Ctrl-C, Ctrl-Z, `jobs`, `bg` y `fg` no existen en un script no interactivo. Un programa temporal fuera del repositorio escribió cada comando, apretó las teclas de control y esperó el prompt.
- Cada sesión corrió en una carpeta temporal de Linux creada con `tempfile.mkdtemp`, con `HOME` apuntando adentro, sin archivos de inicio (`--norc --noprofile`) y sin historial (`HISTFILE=/dev/null`). La carpeta se borró al terminar ("carpeta temporal borrada: True").
- Se creó y se cambió **solo** dentro de esa carpeta. No se ejecutó `sudo`, `su`, `chown`, `killall`, `pkill` ni `chmod -R`; no se tocó Windows ni el repositorio y no se instaló nada. Cada `kill` fue con `%n` o con el PID de un `sleep` recién iniciado; el programa de verificación rechaza cualquier otra forma.
- Al final se comprobó que `~/.bash_history` quedó igual (mismo tamaño y fecha: `998 1796166860` antes y después), que no quedó ningún `sleep` ni ninguna carpeta `sesion-*` en `/tmp`.
- Un verificador compara cada comando, cada bloque `salida` y cada `consola` del texto con la transcripción real: 87 comandos, 6 bloques de salida y 13 consolas, sin diferencias.

### Comandos

| Comando | Dónde se usa | Estado |
|---|---|---|
| `mkdir permisos` | 2 | Ejecutado |
| `cd permisos` | 2 | Ejecutado |
| `echo "mi nota" > nota.txt` | 2 | Ejecutado |
| `cat nota.txt` | 2 | Ejecutado |
| `cat /etc/shadow` | 2 | Ejecutado |
| `echo $?` | 2 | Ejecutado |
| `whoami` | 3 | Ejecutado |
| `id -gn` | 3 | Ejecutado |
| `ls -l nota.txt` | 4 | Ejecutado |
| `ls -l /etc/shadow` | 4 | Ejecutado |
| `mkdir datos` | 5 | Ejecutado |
| `ls -l` | 5 | Ejecutado |
| `ls -ld datos` | 6 | Ejecutado |
| `ls -l /usr/bin/ps` | 6 | Ejecutado |
| `chmod u+x nota.txt` | 7 | Ejecutado |
| `ls -l nota.txt` | 7 | Ejecutado |
| `chmod go-r nota.txt` | 7 | Ejecutado |
| `chmod a=r nota.txt` | 7 | Ejecutado |
| `chmod u+w nota.txt` | 7 | Ejecutado |
| `chmod u-r nota.txt` | 8 | Ejecutado |
| `cat nota.txt` | 8 | Ejecutado |
| `echo $?` | 8 | Ejecutado |
| `chmod u+r nota.txt` | 8 | Ejecutado |
| `echo 'echo Hola desde el archivo' > saludo.sh` | 9 | Ejecutado |
| `ls -l saludo.sh` | 9 | Ejecutado |
| `./saludo.sh` | 9 | Ejecutado |
| `echo $?` | 9 | Ejecutado |
| `chmod u+x saludo.sh` | 9 | Ejecutado |
| `chmod 600 nota.txt` | 10 | Ejecutado |
| `ls -l nota.txt` | 10 | Ejecutado |
| `chmod 755 saludo.sh` | 10 | Ejecutado |
| `ls -l saludo.sh` | 10 | Ejecutado |
| `chmod 644 nota.txt` | 10 | Ejecutado |
| `echo uno > datos/a.txt` | 11 | Ejecutado |
| `chmod u-x datos` | 11 | Ejecutado |
| `cd datos` | 11 | Ejecutado |
| `cat datos/a.txt` | 11 | Ejecutado |
| `chmod u+x datos` | 11 | Ejecutado |
| `ps` | 13 | Ejecutado |
| `sleep 2` | 14 | Ejecutado |
| `sleep 300 &` | 14 | Ejecutado |
| `ps` | 14 | Ejecutado |
| `jobs` | 14 | Ejecutado |
| `sleep 200` | 15 | Ejecutado |
| `echo $?` | 15 | Ejecutado |
| `sleep 200` | 16 | Ejecutado |
| `jobs` | 16 | Ejecutado |
| `bg` | 16 | Ejecutado |
| `fg` | 16 | Ejecutado |
| `jobs` | 18 | Ejecutado |
| `kill %1` | 18 | Ejecutado |
| `sleep 400 &` | 18 | Ejecutado |
| `kill 481` | 18 | Ejecutado |
| `sleep 500 &` | 19 | Ejecutado |
| `kill -STOP %1` | 19 | Ejecutado |
| `jobs` | 19 | Ejecutado |
| `kill -CONT %1` | 19 | Ejecutado |
| `kill %1` | 19 | Ejecutado |
| `echo 'sleep 120' > espera.sh` | 20 | Ejecutado |
| `./espera.sh` | 20 | Ejecutado |
| `chmod u+x espera.sh` | 20 | Ejecutado |
| `./espera.sh &` | 20 | Ejecutado |
| `jobs` | 20 | Ejecutado |
| `ps` | 20 | Ejecutado |
| `kill %1` | 20 | Ejecutado |
| `chmod u+z nota.txt` | 23 | Ejecutado |
| `chmod u+x noexiste.txt` | 23 | Ejecutado |
| `ls -l nota.txt` | 23 | Ejecutado |
| `kill %5` | 24 | Ejecutado |
| `kill` | 24 | Ejecutado |
| `fg` | 24 | Ejecutado |
| `exit` | 24 | Ejecutado |
| `sudo` | 12 | **No ejecutado**: solo se explica que existe y que pide la contraseña del administrador |
| `su`, `chown`, `killall`, `nohup`, `nice` | 21 (nota de lectura) | **No ejecutado**: se nombran para decir que no se usan |

### Transcripción real de la presentación

Cada bloque `## diapositiva N` es lo que se escribió para esa diapositiva. `^C` y `^Z` son las teclas Ctrl-C y Ctrl-Z. Los números de las diapositivas siguen el texto final.

```text
estudiante@equipo:~/practica$ 
## diapositiva 2
mkdir permisos
estudiante@equipo:~/practica$ cd permisos
estudiante@equipo:~/practica/permisos$ echo "mi nota" > nota.txt
estudiante@equipo:~/practica/permisos$ cat nota.txt
mi nota
estudiante@equipo:~/practica/permisos$ cat /etc/shadow
cat: /etc/shadow: Permission denied
estudiante@equipo:~/practica/permisos$ echo $?
1
estudiante@equipo:~/practica/permisos$ 
## diapositiva 3
whoami
estudiante
estudiante@equipo:~/practica/permisos$ id -gn
estudiante
estudiante@equipo:~/practica/permisos$ 
## diapositiva 4
ls -l nota.txt
-rw-r--r-- 1 estudiante estudiante 8 Dec  4 12:48 nota.txt
estudiante@equipo:~/practica/permisos$ ls -l /etc/shadow
-rw-r----- 1 root shadow 777 Nov 12 23:49 /etc/shadow
estudiante@equipo:~/practica/permisos$ 
## diapositiva 5
mkdir datos
estudiante@equipo:~/practica/permisos$ ls -l
total 4
drwxr-xr-x 2 estudiante estudiante 40 Dec  4 12:48 datos
-rw-r--r-- 1 estudiante estudiante  8 Dec  4 12:48 nota.txt
estudiante@equipo:~/practica/permisos$ 
## diapositiva 6
ls -ld datos
drwxr-xr-x 2 estudiante estudiante 40 Dec  4 12:48 datos
estudiante@equipo:~/practica/permisos$ ls -l /usr/bin/ps
-rwxr-xr-x 1 root root 146576 Dec  1  2025 /usr/bin/ps
estudiante@equipo:~/practica/permisos$ 
## diapositiva 7
chmod u+x nota.txt
estudiante@equipo:~/practica/permisos$ ls -l nota.txt
-rwxr--r-- 1 estudiante estudiante 8 Dec  4 12:48 nota.txt
estudiante@equipo:~/practica/permisos$ chmod go-r nota.txt
estudiante@equipo:~/practica/permisos$ ls -l nota.txt
-rwx------ 1 estudiante estudiante 8 Dec  4 12:48 nota.txt
estudiante@equipo:~/practica/permisos$ chmod a=r nota.txt
estudiante@equipo:~/practica/permisos$ ls -l nota.txt
-r--r--r-- 1 estudiante estudiante 8 Dec  4 12:48 nota.txt
estudiante@equipo:~/practica/permisos$ chmod u+w nota.txt
estudiante@equipo:~/practica/permisos$ ls -l nota.txt
-rw-r--r-- 1 estudiante estudiante 8 Dec  4 12:48 nota.txt
estudiante@equipo:~/practica/permisos$ 
## diapositiva 8
chmod u-r nota.txt
estudiante@equipo:~/practica/permisos$ cat nota.txt
cat: nota.txt: Permission denied
estudiante@equipo:~/practica/permisos$ echo $?
1
estudiante@equipo:~/practica/permisos$ chmod u+r nota.txt
estudiante@equipo:~/practica/permisos$ cat nota.txt
mi nota
estudiante@equipo:~/practica/permisos$ 
## diapositiva 9
echo 'echo Hola desde el archivo' > saludo.sh
estudiante@equipo:~/practica/permisos$ ls -l saludo.sh
-rw-r--r-- 1 estudiante estudiante 27 Dec  4 12:48 saludo.sh
estudiante@equipo:~/practica/permisos$ ./saludo.sh
bash: ./saludo.sh: Permission denied
estudiante@equipo:~/practica/permisos$ echo $?
126
estudiante@equipo:~/practica/permisos$ chmod u+x saludo.sh
estudiante@equipo:~/practica/permisos$ ls -l saludo.sh
-rwxr--r-- 1 estudiante estudiante 27 Dec  4 12:48 saludo.sh
estudiante@equipo:~/practica/permisos$ ./saludo.sh
Hola desde el archivo
estudiante@equipo:~/practica/permisos$ 
## diapositiva 10
chmod 600 nota.txt
estudiante@equipo:~/practica/permisos$ ls -l nota.txt
-rw------- 1 estudiante estudiante 8 Dec  4 12:48 nota.txt
estudiante@equipo:~/practica/permisos$ chmod 755 saludo.sh
estudiante@equipo:~/practica/permisos$ ls -l saludo.sh
-rwxr-xr-x 1 estudiante estudiante 27 Dec  4 12:48 saludo.sh
estudiante@equipo:~/practica/permisos$ chmod 644 nota.txt
estudiante@equipo:~/practica/permisos$ ls -l nota.txt
-rw-r--r-- 1 estudiante estudiante 8 Dec  4 12:48 nota.txt
estudiante@equipo:~/practica/permisos$ 
## diapositiva 11
echo uno > datos/a.txt
estudiante@equipo:~/practica/permisos$ chmod u-x datos
estudiante@equipo:~/practica/permisos$ cd datos
bash: cd: datos: Permission denied
estudiante@equipo:~/practica/permisos$ cat datos/a.txt
cat: datos/a.txt: Permission denied
estudiante@equipo:~/practica/permisos$ chmod u+x datos
estudiante@equipo:~/practica/permisos$ cat datos/a.txt
uno
estudiante@equipo:~/practica/permisos$ 
## diapositiva 13
ps
    PID TTY          TIME CMD
    433 pts/2    00:00:00 bash
    475 pts/2    00:00:00 ps
estudiante@equipo:~/practica/permisos$ 
## diapositiva 14
sleep 2
estudiante@equipo:~/practica/permisos$ sleep 300 &
[1] 477
estudiante@equipo:~/practica/permisos$ ps
    PID TTY          TIME CMD
    433 pts/2    00:00:00 bash
    477 pts/2    00:00:00 sleep
    478 pts/2    00:00:00 ps
estudiante@equipo:~/practica/permisos$ jobs
[1]+  Running                    sleep 300 &
estudiante@equipo:~/practica/permisos$ 
## diapositiva 15
sleep 200
^C
estudiante@equipo:~/practica/permisos$ echo $?
130
estudiante@equipo:~/practica/permisos$ 
## diapositiva 16
sleep 200
^Z
[2]+  Stopped                    sleep 200
estudiante@equipo:~/practica/permisos$ jobs
[1]-  Running                    sleep 300 &
[2]+  Stopped                    sleep 200
estudiante@equipo:~/practica/permisos$ bg
[2]+ sleep 200 &
estudiante@equipo:~/practica/permisos$ jobs
[1]-  Running                    sleep 300 &
[2]+  Running                    sleep 200 &
estudiante@equipo:~/practica/permisos$ fg
sleep 200
^C
estudiante@equipo:~/practica/permisos$ jobs
[1]+  Running                    sleep 300 &
estudiante@equipo:~/practica/permisos$ 
## diapositiva 17
kill -l
 1) SIGHUP	 2) SIGINT	 3) SIGQUIT	 4) SIGILL	 5) SIGTRAP
 6) SIGABRT	 7) SIGBUS	 8) SIGFPE	 9) SIGKILL	10) SIGUSR1
11) SIGSEGV	12) SIGUSR2	13) SIGPIPE	14) SIGALRM	15) SIGTERM
16) SIGSTKFLT	17) SIGCHLD	18) SIGCONT	19) SIGSTOP	20) SIGTSTP
21) SIGTTIN	22) SIGTTOU	23) SIGURG	24) SIGXCPU	25) SIGXFSZ
26) SIGVTALRM	27) SIGPROF	28) SIGWINCH	29) SIGIO	30) SIGPWR
31) SIGSYS	34) SIGRTMIN	35) SIGRTMIN+1	36) SIGRTMIN+2	37) SIGRTMIN+3
38) SIGRTMIN+4	39) SIGRTMIN+5	40) SIGRTMIN+6	41) SIGRTMIN+7	42) SIGRTMIN+8
43) SIGRTMIN+9	44) SIGRTMIN+10	45) SIGRTMIN+11	46) SIGRTMIN+12	47) SIGRTMIN+13
48) SIGRTMIN+14	49) SIGRTMIN+15	50) SIGRTMAX-14	51) SIGRTMAX-13	52) SIGRTMAX-12
53) SIGRTMAX-11	54) SIGRTMAX-10	55) SIGRTMAX-9	56) SIGRTMAX-8	57) SIGRTMAX-7
58) SIGRTMAX-6	59) SIGRTMAX-5	60) SIGRTMAX-4	61) SIGRTMAX-3	62) SIGRTMAX-2
63) SIGRTMAX-1	64) SIGRTMAX	
estudiante@equipo:~/practica/permisos$ 
## diapositiva 18
jobs
[1]+  Running                    sleep 300 &
estudiante@equipo:~/practica/permisos$ kill %1
estudiante@equipo:~/practica/permisos$ jobs
[1]+  Terminated                 sleep 300
estudiante@equipo:~/practica/permisos$ sleep 400 &
[1] 481
estudiante@equipo:~/practica/permisos$ kill 481
estudiante@equipo:~/practica/permisos$ jobs
[1]+  Terminated                 sleep 400
estudiante@equipo:~/practica/permisos$ 
## diapositiva 19
sleep 500 &
[1] 482
estudiante@equipo:~/practica/permisos$ kill -STOP %1
estudiante@equipo:~/practica/permisos$ jobs
[1]+  Stopped                    sleep 500
estudiante@equipo:~/practica/permisos$ kill -CONT %1
estudiante@equipo:~/practica/permisos$ jobs
[1]+  Running                    sleep 500 &
estudiante@equipo:~/practica/permisos$ kill %1
estudiante@equipo:~/practica/permisos$ jobs
[1]+  Terminated                 sleep 500
estudiante@equipo:~/practica/permisos$ 
## diapositiva 20
echo 'sleep 120' > espera.sh
estudiante@equipo:~/practica/permisos$ ./espera.sh
bash: ./espera.sh: Permission denied
estudiante@equipo:~/practica/permisos$ chmod u+x espera.sh
estudiante@equipo:~/practica/permisos$ ./espera.sh &
[1] 489
estudiante@equipo:~/practica/permisos$ jobs
[1]+  Running                    ./espera.sh &
estudiante@equipo:~/practica/permisos$ ps
    PID TTY          TIME CMD
    433 pts/2    00:00:00 bash
    489 pts/2    00:00:00 bash
    490 pts/2    00:00:00 sleep
    491 pts/2    00:00:00 ps
estudiante@equipo:~/practica/permisos$ kill %1
estudiante@equipo:~/practica/permisos$ jobs
[1]+  Terminated                 ./espera.sh
estudiante@equipo:~/practica/permisos$ 
## diapositiva 23
chmod u+z nota.txt
chmod: invalid operator (expected +, -, or =, but found z)
estudiante@equipo:~/practica/permisos$ chmod u+x noexiste.txt
chmod: cannot access 'noexiste.txt': No such file or directory
estudiante@equipo:~/practica/permisos$ ls -l nota.txt
-rw-r--r-- 1 estudiante estudiante 8 Dec  4 12:48 nota.txt
estudiante@equipo:~/practica/permisos$ 
## diapositiva 24
kill %5
bash: kill: %5: no such job
estudiante@equipo:~/practica/permisos$ kill
kill: usage: kill [-s sigspec | -n signum | -sigspec] pid | jobspec ... or kill -l [sigspec]
estudiante@equipo:~/practica/permisos$ fg
bash: fg: current: no such job
estudiante@equipo:~/practica/permisos$ exit
exit
```

### Transcripción real de las consignas

Se ejecutó cada consigna en una carpeta nueva para comprobar que lo que pide se puede hacer y que da un resultado.

```text
estudiante@equipo:~/practica$ 
## consigna 1
mkdir consigna1
estudiante@equipo:~/practica$ cd consigna1
estudiante@equipo:~/practica/consigna1$ echo hola > a.txt
estudiante@equipo:~/practica/consigna1$ chmod 640 a.txt
estudiante@equipo:~/practica/consigna1$ ls -l a.txt
-rw-r----- 1 estudiante estudiante 5 Dec  4 12:54 a.txt
estudiante@equipo:~/practica/consigna1$ chmod g-r a.txt
estudiante@equipo:~/practica/consigna1$ chmod o+w a.txt
estudiante@equipo:~/practica/consigna1$ ls -l a.txt
-rw-----w- 1 estudiante estudiante 5 Dec  4 12:54 a.txt
estudiante@equipo:~/practica/consigna1$ chmod u-r a.txt
estudiante@equipo:~/practica/consigna1$ cat a.txt
cat: a.txt: Permission denied
estudiante@equipo:~/practica/consigna1$ echo $?
1
estudiante@equipo:~/practica/consigna1$ chmod 400 a.txt
estudiante@equipo:~/practica/consigna1$ ls -l a.txt
-r-------- 1 estudiante estudiante 5 Dec  4 12:54 a.txt
estudiante@equipo:~/practica/consigna1$ cd ..
estudiante@equipo:~/practica$ 
## consigna 2
mkdir consigna2
estudiante@equipo:~/practica$ cd consigna2
estudiante@equipo:~/practica/consigna2$ echo 'echo hola' > s.sh
estudiante@equipo:~/practica/consigna2$ ./s.sh
bash: ./s.sh: Permission denied
estudiante@equipo:~/practica/consigna2$ chmod u+x s.sh
estudiante@equipo:~/practica/consigna2$ ./s.sh
hola
estudiante@equipo:~/practica/consigna2$ mkdir caja
estudiante@equipo:~/practica/consigna2$ echo x > caja/a.txt
estudiante@equipo:~/practica/consigna2$ chmod u-x caja
estudiante@equipo:~/practica/consigna2$ cat caja/a.txt
cat: caja/a.txt: Permission denied
estudiante@equipo:~/practica/consigna2$ chmod u+x caja
estudiante@equipo:~/practica/consigna2$ cat caja/a.txt
x
estudiante@equipo:~/practica/consigna2$ sleep 100 &
[1] 456
estudiante@equipo:~/practica/consigna2$ kill %2
bash: kill: %2: no such job
estudiante@equipo:~/practica/consigna2$ kill %1
estudiante@equipo:~/practica/consigna2$ jobs
[1]+  Terminated                 sleep 100
estudiante@equipo:~/practica/consigna2$ cd ..
estudiante@equipo:~/practica$ 
## consigna 4
mkdir consigna4
estudiante@equipo:~/practica$ cd consigna4
estudiante@equipo:~/practica/consigna4$ echo 'sleep 90' > pausa.sh
estudiante@equipo:~/practica/consigna4$ chmod 744 pausa.sh
estudiante@equipo:~/practica/consigna4$ ls -l pausa.sh
-rwxr--r-- 1 estudiante estudiante 9 Dec  4 12:54 pausa.sh
estudiante@equipo:~/practica/consigna4$ ./pausa.sh &
[1] 460
estudiante@equipo:~/practica/consigna4$ jobs
[1]+  Running                    ./pausa.sh &
estudiante@equipo:~/practica/consigna4$ kill -STOP %1
estudiante@equipo:~/practica/consigna4$ jobs
[1]+  Stopped                    ./pausa.sh
estudiante@equipo:~/practica/consigna4$ kill -CONT %1
estudiante@equipo:~/practica/consigna4$ jobs
[1]+  Running                    ./pausa.sh &
estudiante@equipo:~/practica/consigna4$ kill %1
estudiante@equipo:~/practica/consigna4$ jobs
[1]+  Terminated                 ./pausa.sh
estudiante@equipo:~/practica/consigna4$ cd ..
estudiante@equipo:~/practica$ 
## consigna 5
sleep 100 &
[1] 462
estudiante@equipo:~/practica$ sleep 200 &
[2] 463
estudiante@equipo:~/practica$ jobs
[1]-  Running                    sleep 100 &
[2]+  Running                    sleep 200 &
estudiante@equipo:~/practica$ kill %1
estudiante@equipo:~/practica$ jobs
[1]-  Terminated                 sleep 100
[2]+  Running                    sleep 200 &
estudiante@equipo:~/practica$ kill %2
estudiante@equipo:~/practica$ jobs
[2]+  Terminated                 sleep 200
estudiante@equipo:~/practica$ exit
exit
carpeta temporal borrada: True
```

## B8. Decisiones y dudas

### Decisiones que tomé

1. **`requiere` suma el subtema 3.** La lista dice solo el subtema 2, pero el texto usa `>` para armar archivos y `echo $?`. Se actualizó la fila del plan de `unidad.md`.
2. **`sudo` solo se explica.** Una diapositiva dice que existe, que pide la contraseña y que el administrador puede cambiar casi cualquier cosa; ninguna consigna lo usa ni lo pide. `su`, `chown`, `chgrp` y `umask` quedaron afuera.
3. **Señales: cinco.** `INT`, `TERM`, `STOP`, `CONT` y `KILL`. Se menciona `kill -l` y no se pega la lista (64 señales) para no gastar la duración en datos que no hace falta memorizar.
4. **`kill` solo con `%n` o con el PID de un `sleep` recién iniciado.** Lo mismo para las consignas, que lo repiten.
5. **Fusiones.** `jobs` entra en la diapositiva de `sleep` y `&`, y `KILL` en la de `STOP` y `CONT`. Con eso, la duración baja de 54,1 a 49.9 minutos y ninguna diapositiva trae más de dos términos nuevos.
6. **`%1` en la diapositiva de Ctrl-Z, `bg` y `fg`.** Ahí se presenta la notación `%` antes de usarla en `kill %1`.
7. **Id del término `senal`.** Los ids no admiten la eñe; el término se muestra como «señal».
8. **Mensajes de `chmod` y `ls`.** Este Ubuntu usa *uutils*: «invalid operator (expected +, -, or =, but found z)» y «cannot access» difieren de GNU. La nota de la diapositiva 23 dice que el texto exacto depende de la versión.
9. **Referencias opcionales.** La clase 2 de Missing Semester y los ejercicios 2 y 9 de la clase 1 son opcionales: el ejercicio 9 depende del script del ejercicio 8, que se escribe en el subtema 5.
10. **Preguntas.** q10 a q12; las respuestas correctas son c, b y d y no son la opción más larga.
11. **`minutosEstimados: 100`.** La lista dice 75. La presentación da 49.9; con cuatro lecturas y cinco consignas el total pasa de los 75. No se tocaron las horas de E0.
12. **Duración al borde.** 49.9 minutos es menos de la mitad de 100, así que no salta el aviso de R12 por presentación demasiado larga.

### Dudas

1. **Duración del plan.** Fijé 100 minutos en vez de 75. Si querés respetar los 75, hay que sacar una consigna y una lectura.
2. **`sudo` sin probar.** Lo que dice la diapositiva 12 sale del libro (cap. 9, pp. 106–107). No se ejecutó, por la regla.
3. **Versión de la especificación.** El pedido cita «v1.1.5» y «D13», y la copia de trabajo de `docs/referencia/ESPECIFICACION_v1.1.md` (modificada y sin confirmar) está en v1.1.4 y no los trae.
4. **Densidad.** 26 diapositivas y 49.9 minutos. Se puede recortar la 12 (administrador) o la 22 (cuándo cambiar permisos).
