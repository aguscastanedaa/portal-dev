# Quién puede hacer qué con un archivo, y cómo controlar lo que está corriendo

Ya sabés moverte por la terminal, crear archivos y combinar comandos. Ahora vas a entender por qué a veces el sistema se niega a hacer lo que le pedís, y cómo controlar los programas mientras están corriendo.

Al terminar vas a poder:

- leer en `ls -l` quién puede leer, cambiar o ejecutar un archivo o una carpeta;
- cambiar eso, sin salirte de tu carpeta de práctica;
- explicar qué es un programa en marcha, ver los que corren y reconocer sus números;
- pausar, reanudar y terminar un programa con el teclado y con avisos que le mandás.

No vas a usar ninguna cuenta especial ni a tocar archivos del sistema: de eso solo vamos a hablar.

Note: **Por qué importa:** casi todo error de tipo «Permission denied» se arregla entendiendo a quién le pertenece el archivo y qué dejó permitido su dueño. Y casi toda situación de «la terminal quedó colgada» se arregla sabiendo que a cada programa en marcha se le puede mandar un aviso.

**Qué necesitás saber:** de los subtemas anteriores, moverte con `cd`, listar con `ls`, crear archivos con `echo` y `>`, y leer el código de salida con `echo $?`.

> [!OJO]
> Todo se practica con archivos y programas que creás vos en tu carpeta de práctica. Cuando aparezca cada comando que puede afectar a un programa, se indica con qué cuidado se usa: siempre sobre algo que acabás de iniciar vos, nunca sobre programas del sistema y nunca con cuentas especiales.

---

## Un archivo que no te deja abrirlo

Algunos archivos del sistema existen pero no podés abrirlos. Probalo con uno tuyo y con uno del sistema. Primero creás una carpeta de práctica con una nota:

```bash
mkdir permisos
cd permisos
echo "mi nota" > nota.txt
cat nota.txt
cat /etc/shadow
echo $?
```

- `mkdir permisos` y `cd permisos`: una carpeta nueva, y entrás en ella.
- `echo "mi nota" > nota.txt`: crea una nota con una línea.
- `cat nota.txt`: tu nota se abre sin problema.
- `cat /etc/shadow`: intenta leer un archivo del sistema; solo lo leemos, nunca lo cambiamos.
- `echo $?`: el código de salida del comando anterior.

```salida
mi nota
cat: /etc/shadow: Permission denied
1
```

Note: Tu nota se abrió y el archivo del sistema no. El mensaje «Permission denied» significa «acceso denegado»: el archivo existe, pero el sistema se niega a dejarte leerlo. Y como ya sabés, el código de salida distinto de cero (acá, 1) dice que el comando falló.

La pregunta es: ¿quién decide eso? Lo decide cada archivo, con una información que lleva guardada. En las próximas diapositivas aprendés a leerla.

---

## Usuarios y grupos

Para decidir quién puede qué, el sistema necesita saber quién sos. Dos comandos te lo cuentan:

```bash
whoami
id -gn
```

- `whoami`: muestra tu nombre de usuario.
- `id -gn`: muestra el nombre de tu grupo principal.

```salida
estudiante
estudiante
```

Un {{t:usuario}} es la cuenta que te identifica en el sistema. Un {{t:grupo}} es un conjunto de usuarios al que se le puede dar acceso a ciertos archivos.

> [!MODELO]
> Pensalo como un edificio: cada persona tiene su llave (usuario), y algunas llaves abren las puertas de un equipo entero (grupo).

Note: En esta presentación tu usuario se llama `estudiante`. En tu máquina será otro nombre, el de tu cuenta. En Ubuntu cada usuario suele tener un grupo propio que se llama igual, por eso las dos respuestas coinciden. Un usuario puede pertenecer a más grupos, pero para este subtema alcanza con el principal.

Estos dos comandos solo leen información: no cambian nada.

---

## Ver quién es el dueño: ls -l

Ya usaste `ls -l`. Ahora vas a leer sus columnas. Compará tu nota con un archivo del sistema:

```bash
ls -l nota.txt
ls -l /etc/shadow
```

- `ls -l nota.txt`: el listado largo de tu nota.
- `ls -l /etc/shadow`: el del archivo del sistema que no pudiste abrir.

```salida
-rw-r--r-- 1 estudiante estudiante 8 Dec  4 12:48 nota.txt
-rw-r----- 1 root shadow 777 Nov 12 23:49 /etc/shadow
```

De izquierda a derecha, cada línea muestra un bloque de letras (la diapositiva siguiente lo explica), la cantidad de enlaces, el usuario dueño, el grupo, el tamaño, la fecha y el nombre. El {{t:propietario}} es el usuario dueño del archivo: el único que puede decidir qué se permite hacer con él.

Note: Tu nota tiene como propietario a `estudiante` (tu usuario) y como grupo a `estudiante`. El archivo del sistema pertenece a otro usuario, el que ves en la tercera columna, y a un grupo llamado `shadow`: por eso tu usuario no pudo abrirlo. La otra diferencia está en el primer bloque de cada línea, `-rw-r--r--` contra `-rw-r-----`, y es lo que se explica enseguida.

El tamaño y la fecha dependen de tu máquina: los tuyos serán otros.

---

## Las nueve letras: los permisos

La primera columna de `ls -l` es la que importa. Listá la carpeta que vas a usar para practicar:

```bash
mkdir datos
ls -l
```

- `mkdir datos`: crea una carpeta.
- `ls -l`: el listado largo de la carpeta actual.

```salida
total 4
drwxr-xr-x 2 estudiante estudiante 40 Dec  4 12:48 datos
-rw-r--r-- 1 estudiante estudiante  8 Dec  4 12:48 nota.txt
```

Los {{t:permisos}} de un archivo dicen quién puede leer (`r`), escribir (`w`) o ejecutar (`x`) ese archivo. Cada línea empieza con un carácter de tipo (`-` archivo, `d` carpeta) y sigue con nueve letras, en tres bloques de tres: propietario, grupo y todos los demás.

> [!EJEMPLO]
> `-rw-r--r--` se lee: archivo; el propietario lee y escribe (`rw-`); el grupo solo lee (`r--`); los demás solo leen (`r--`). Un guion en lugar de una letra significa «ese permiso no está».

Note: Leé siempre en este orden: tipo, propietario, grupo, otros. En `datos` la `d` inicial dice que es una carpeta, y `rwxr-xr-x` dice que el propietario hace todo y los demás pueden entrar y mirar, pero no crear ni borrar nada. Las nueve letras son un dato guardado con cada archivo: no dependen de dónde lo mirás ni de qué programa lo abre.

Si una letra aparece donde esperabas un guion, el permiso existe. Contá siempre los tres bloques antes de concluir.

---

## Qué permite cada letra

Lo que significan `r`, `w` y `x` cambia un poco según se trate de un archivo o de una carpeta:

| Letra | En un archivo | En una carpeta |
|---|---|---|
| `r` | leer su contenido | listar qué hay adentro |
| `w` | cambiar su contenido | crear, renombrar o borrar cosas adentro |
| `x` | ejecutarlo como programa | entrar con `cd` y llegar a lo que contiene |

Mirá una carpeta tuya y un programa del sistema:

```bash
ls -ld datos
ls -l /usr/bin/ps
```

- `ls -ld datos`: con `-d`, muestra los datos de la carpeta misma y no de su contenido.
- `ls -l /usr/bin/ps`: el archivo del programa `ps`, que usás más adelante.

```salida
drwxr-xr-x 2 estudiante estudiante 40 Dec  4 12:48 datos
-rwxr-xr-x 1 root root 146576 Dec  1  2025 /usr/bin/ps
```

Note: Un programa tiene la `x`: por eso se puede ejecutar. Un archivo de texto normal no la tiene. La `x` de una carpeta es la menos obvia y la que más confunde: sin ella no podés entrar, aunque tengas la `r`. Hacemos la prueba más adelante.

Una consecuencia importante: para borrar un archivo no hace falta tener permiso sobre el archivo, sino sobre la carpeta que lo contiene.

---

## Cambiar permisos: chmod

El propietario puede cambiar los permisos con `chmod` (de *change mode*). En su forma simbólica se indica a quién, qué se hace y qué permiso: `u` es el propietario, `g` el grupo, `o` los demás y `a` todos; `+` agrega, `-` quita y `=` fija exactamente.

```consola
estudiante@equipo:~/practica/permisos$ chmod u+x nota.txt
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
```

- `chmod u+x nota.txt`: agrega la ejecución para el propietario.
- `chmod go-r nota.txt`: le quita la lectura al grupo y a los demás.
- `chmod a=r nota.txt`: deja a todos solo con lectura.
- `chmod u+w nota.txt`: vuelve a darle escritura al propietario.

Note: Fijate cómo cambia la primera columna con cada comando; `ls -l` es tu forma de comprobar. `+` y `-` tocan solo lo que nombrás y dejan el resto como estaba; `=` reemplaza todo lo del bloque por lo que indicás. Cuando no escribís a quién, vale «todos».

Probalo vos: antes de cada `ls -l`, escribí en un papel cómo va a quedar la primera columna y compará.

---

## Quitarte un permiso a propósito

La mejor manera de entender un permiso es quitártelo y mirar el error. Vas a quitarte la lectura sobre tu propia nota y a devolverla:

```consola
estudiante@equipo:~/practica/permisos$ chmod u-r nota.txt
estudiante@equipo:~/practica/permisos$ cat nota.txt
cat: nota.txt: Permission denied
estudiante@equipo:~/practica/permisos$ echo $?
1
estudiante@equipo:~/practica/permisos$ chmod u+r nota.txt
estudiante@equipo:~/practica/permisos$ cat nota.txt
mi nota
```

- `chmod u-r nota.txt`: el propietario ya no puede leer.
- `cat nota.txt`: falla con «Permission denied».
- `echo $?`: el comando falló, y lo dice con un código distinto de cero.
- `chmod u+r nota.txt`: se devuelve el permiso y `cat` vuelve a funcionar.

> [!ERROR]
> Ser propietario no te da todos los permisos: tenés los que el archivo dice que tenés. Pero sí te deja cambiarlos: por eso podés repararlo.

Note: Este es el error más frecuente al principio: pensar que, como el archivo es tuyo, siempre podés abrirlo. El archivo es tuyo, pero el bloque del propietario también se puede dejar sin `r`. Si te pasa, mirá `ls -l` y arreglalo con `chmod`. Con archivos que no son tuyos, ni siquiera podés cambiar los permisos.

Hacelo siempre sobre archivos que creaste en esta práctica, así no se pierde nada.

---

## Un archivo con comandos y el permiso x

Un archivo de texto con un comando adentro se puede ejecutar como si fuera un programa, pero solo si tiene la `x`. Probalo (en el siguiente subtema vas a ponerles nombre y a escribirlos con más cuidado):

```consola
estudiante@equipo:~/practica/permisos$ echo 'echo Hola desde el archivo' > saludo.sh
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
```

- `echo '...' > saludo.sh`: crea un archivo con un solo comando adentro.
- `./saludo.sh`: lo intenta ejecutar. El `./` le dice al shell que es el archivo de esta carpeta.
- `echo $?`: 126 es el código de «no se pudo ejecutar».
- `chmod u+x saludo.sh`: agrega la ejecución para el propietario.

Note: Fijate en la diferencia con la lectura: antes `cat` falló por falta de `r`; acá falla por falta de `x`. El mensaje es el mismo, «Permission denied», y lo que cambia es el permiso que falta. El código de salida 126 es una pista más: significa que el archivo existe pero no es ejecutable.

El `./` hace falta porque el shell busca programas en las carpetas de `PATH`, y la carpeta donde estás no está en esa lista.

---

## Notación octal

Además de la forma simbólica, `chmod` acepta un número de tres cifras: una para el propietario, otra para el grupo y otra para los demás. Cada cifra suma `r` = 4, `w` = 2 y `x` = 1.

```consola
estudiante@equipo:~/practica/permisos$ chmod 600 nota.txt
estudiante@equipo:~/practica/permisos$ ls -l nota.txt
-rw------- 1 estudiante estudiante 8 Dec  4 12:48 nota.txt
estudiante@equipo:~/practica/permisos$ chmod 755 saludo.sh
estudiante@equipo:~/practica/permisos$ ls -l saludo.sh
-rwxr-xr-x 1 estudiante estudiante 27 Dec  4 12:48 saludo.sh
estudiante@equipo:~/practica/permisos$ chmod 644 nota.txt
estudiante@equipo:~/practica/permisos$ ls -l nota.txt
-rw-r--r-- 1 estudiante estudiante 8 Dec  4 12:48 nota.txt
```

- `chmod 600 nota.txt`: `6` = 4 + 2 = `rw-` para el propietario y `0` = nada para los demás.
- `chmod 755 saludo.sh`: `7` = 4 + 2 + 1 = `rwx` para el propietario y `5` = 4 + 1 = `r-x` para los demás.
- `chmod 644 nota.txt`: `rw-` para el propietario y `r--` para los demás: lo habitual para un archivo de texto.

Note: Los tres números más comunes son 644 (un archivo normal), 600 (un archivo privado) y 755 (un programa que todos pueden ejecutar). Para leer una cifra, restá de la más grande a la más chica: 7 es 4 + 2 + 1; 5 es 4 + 1; 6 es 4 + 2; 4 es solo 4.

Los libros usan el octal más que la forma simbólica, así que conviene saber leerlo. Usalo solo sobre tus archivos de práctica, y nunca con `-R` ni sobre carpetas que no creaste vos.

---

## Carpetas sin x

En una carpeta, la `x` es la que deja entrar. Vas a quitársela a `datos`, que contiene un archivo, y a ver qué pasa:

```consola
estudiante@equipo:~/practica/permisos$ echo uno > datos/a.txt
estudiante@equipo:~/practica/permisos$ chmod u-x datos
estudiante@equipo:~/practica/permisos$ cd datos
bash: cd: datos: Permission denied
estudiante@equipo:~/practica/permisos$ cat datos/a.txt
cat: datos/a.txt: Permission denied
estudiante@equipo:~/practica/permisos$ chmod u+x datos
estudiante@equipo:~/practica/permisos$ cat datos/a.txt
uno
```

- `echo uno > datos/a.txt`: un archivo adentro de `datos`.
- `chmod u-x datos`: quita la ejecución sobre la carpeta.
- `cd datos`: no te deja entrar.
- `cat datos/a.txt`: tampoco llegás al archivo, aunque el archivo en sí tiene lectura.
- `chmod u+x datos`: se devuelve el permiso y todo vuelve a funcionar.

Note: Sin `x`, la carpeta es como una puerta cerrada con llave: el archivo de adentro sigue ahí y sigue siendo legible, pero no hay camino hasta él. El permiso de una carpeta se revisa en cada paso del camino: para llegar a `datos/a.txt` hace falta poder pasar por `datos`.

Este caso explica muchos errores raros de «el archivo está pero no lo veo». Si algo así te pasa, mirá los permisos de cada carpeta del camino, no solo los del archivo.

---

## El administrador y sudo

Hay un usuario que puede saltarse los permisos: el {{t:administrador}}. En Linux se llama `root`, y es el propietario de casi todos los archivos del sistema (lo viste en `/etc/shadow`).

Un usuario común puede pedirle al sistema que ejecute un solo comando con permisos de administrador, anteponiendo `sudo`: el sistema pide una contraseña, y el comando corre con esos permisos.

> [!OJO]
> En este subtema no se usa `sudo`: no lo ejecutamos ni lo probamos. Con permisos de administrador un solo error puede romper el sistema, y no hace falta para nada de lo que practicás acá.

Note: Existe porque cambiar el sistema (instalar programas, tocar configuración) exige permisos altos, y conviene que sea una decisión explícita y no algo que pasa solo. Los libros lo muestran en muchos ejemplos: leelos sin ejecutarlos. Si un día necesitás instalar algo, vas a ver el pedido de contraseña; antes de escribirla, asegurate de entender qué comando vas a correr.

Regla práctica: si un ejercicio de este portal te pide `sudo`, es un error del ejercicio. Ninguno de acá lo usa.

---

## Qué es un proceso

Hasta ahora hablamos de archivos. Un programa es un archivo con instrucciones; cuando lo ejecutás, el sistema lo pone en marcha. Esa ejecución es un {{t:proceso}}, y el sistema le asigna un número, su {{t:pid}}, que no se repite mientras corre. Con `ps` ves los procesos de tu terminal:

```bash
ps
```

- `ps`: muestra una foto de los procesos de esta terminal.

```salida
    PID TTY          TIME CMD
    433 pts/2    00:00:00 bash
    475 pts/2    00:00:00 ps
```

Cada línea es un proceso y cada columna dice algo: `PID`, su número; `TTY`, la terminal a la que pertenece (`pts/2` es el nombre de esa terminal); `TIME`, el tiempo de procesador que usó; y `CMD`, el programa que ejecuta.

Note: Hay dos: `bash` es el shell que estás usando, y `ps` es el comando que acabás de ejecutar (aparece porque estaba corriendo en el momento de la foto). Cada vez que corrés un comando se crea un proceso nuevo, que termina cuando el comando termina; el shell, en cambio, sigue vivo mientras la terminal esté abierta.

Tus PID y tiempos serán otros.

---

## Un proceso que dura: sleep, segundo plano y jobs

Para practicar con procesos hace falta uno que tarde. `sleep N` es un programa que no hace nada durante N segundos. Normalmente el shell espera a que un comando termine antes de darte el prompt: eso es correr en primer plano. Si agregás `&` al final, el comando corre en {{t:segundo-plano}} y el prompt vuelve enseguida. El shell lo anota como un {{t:trabajo}}, con un número chico, y `jobs` los lista:

```consola
estudiante@equipo:~/practica/permisos$ sleep 2
estudiante@equipo:~/practica/permisos$ sleep 300 &
[1] 477
estudiante@equipo:~/practica/permisos$ ps
    PID TTY          TIME CMD
    433 pts/2    00:00:00 bash
    477 pts/2    00:00:00 sleep
    478 pts/2    00:00:00 ps
estudiante@equipo:~/practica/permisos$ jobs
[1]+  Running                    sleep 300 &
```

- `sleep 2`: espera dos segundos y el prompt vuelve recién entonces.
- `sleep 300 &`: arranca una espera de cinco minutos en segundo plano. Avisa con dos números: el del trabajo, entre corchetes, y el PID.
- `ps`: ahora aparece también el proceso `sleep`.
- `jobs`: lista los trabajos de esta terminal: cada uno con su número y si está corriendo (`Running`) o detenido (`Stopped`).

Note: Los dos números del aviso son distintos: el primero, entre corchetes, es el número del trabajo, que existe solo dentro de tu terminal y empieza en 1; el segundo es el PID, que es del sistema. `jobs` solo conoce los trabajos de la terminal donde lo escribís; el `+` marca el último que se tocó. Usamos `sleep` porque es inofensivo: no toca archivos y termina solo.

---

## Interrumpir con Ctrl-C

Un comando en primer plano puede interrumpirse desde el teclado. Arrancá un `sleep` largo y apretá Ctrl-C:

```consola
estudiante@equipo:~/practica/permisos$ sleep 200
^C
estudiante@equipo:~/practica/permisos$ echo $?
130
```

- `sleep 200`: queda esperando en primer plano; el prompt no vuelve.
- `^C`: es lo que se ve al apretar Ctrl-C. El shell corta el comando y vuelve el prompt.
- `echo $?`: 130, el código de un comando interrumpido con Ctrl-C.

Note: Ctrl-C le avisa al programa en primer plano que se interrumpa. El código 130 es 128 más 2, donde 2 es el número de ese aviso: otra forma de ver que no terminó por sí solo. Muchos programas se pueden interrumpir así, pero no todos: algunos eligen ignorar el aviso.

Ctrl-C no sirve para un trabajo en segundo plano, porque el teclado le habla solo al programa de primer plano. Para esos, primero hay que traerlo a primer plano, como se ve en la diapositiva siguiente.

---

## Pausar y reanudar: Ctrl-Z, bg y fg

Con Ctrl-Z pausás el comando en primer plano sin terminarlo. `bg` lo reanuda en segundo plano; `fg` lo trae de vuelta a primer plano.

```consola
estudiante@equipo:~/practica/permisos$ sleep 200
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
```

- `sleep 200` y `^Z`: se pausa y el shell anota un nuevo trabajo `Stopped`.
- `jobs`: ahora hay dos trabajos: el anterior que seguía corriendo y el pausado.
- `bg`: reanuda el pausado en segundo plano.
- `fg`: lo trae al primer plano (muestra el comando) y un Ctrl-C lo termina.

Note: Pausar no es lo mismo que terminar: el proceso sigue existiendo, quieto, con todo lo que tenía. `bg` y `fg` actúan sobre el trabajo actual (el que lleva el `+`); para elegir otro se escribe su número con un porcentaje, por ejemplo `fg %1`. Esa notación, `%` y el número que muestra `jobs`, se usa en varios comandos.

En esta consola se ve el trabajo `[1]` que habías dejado de la diapositiva anterior; el tuyo puede tener otros números.

---

## Qué es una señal

Ctrl-C, Ctrl-Z y `kill` hacen lo mismo por debajo: mandan una {{t:senal}} al proceso. Una señal es un aviso corto con un nombre y un número. Las que vas a usar:

| Señal | Número | Qué pide |
|---|---|---|
| `INT` | 2 | interrumpir (lo que manda Ctrl-C) |
| `TSTP` | 20 | pausar desde el teclado (lo que manda Ctrl-Z) |
| `TERM` | 15 | terminar con calma: es la que usa `kill` si no decís otra |
| `STOP` / `CONT` | 19 / 18 | pausar / continuar |
| `KILL` | 9 | terminar de inmediato |

La lista completa de señales la muestra el comando interno `kill -l`; no hace falta memorizarla.

Note: Un programa puede decidir qué hacer con casi todas las señales: guardar lo que estaba haciendo antes de terminar, o ignorar el aviso. Dos no se pueden ignorar: `STOP` y `KILL`; las ejecuta el sistema sin consultar al programa. Los números de la lista pueden variar entre sistemas; los nombres son los de siempre.

Alcanza con reconocer `INT`, `TERM`, `STOP`, `CONT` y `KILL`.

---

## Mandar una señal: kill

`kill` manda una señal al proceso que indiques. Si no decís cuál, manda `TERM`. Podés indicar el proceso por su número de trabajo (con `%`) o por su PID:

```consola
estudiante@equipo:~/practica/permisos$ jobs
[1]+  Running                    sleep 300 &
estudiante@equipo:~/practica/permisos$ kill %1
estudiante@equipo:~/practica/permisos$ jobs
[1]+  Terminated                 sleep 300
estudiante@equipo:~/practica/permisos$ sleep 400 &
[1] 481
estudiante@equipo:~/practica/permisos$ kill 481
estudiante@equipo:~/practica/permisos$ jobs
[1]+  Terminated                 sleep 400
```

- `jobs`: muestra el trabajo `sleep 300` que habías dejado en segundo plano.
- `kill %1`: le manda `TERM` por su número de trabajo.
- `jobs`: ahora figura como `Terminated`.
- `sleep 400 &`: otro trabajo nuevo. `kill` seguido de su PID (el segundo número del aviso) también lo termina.

> [!OJO]
> Usá `kill` solo con el número de algo que acabás de iniciar vos. Fijate siempre en el número antes de apretar Enter: un PID equivocado puede apuntar a un programa que no es tuyo.

Note: A pesar del nombre, `kill` no mata nada por sí mismo: manda una señal, y por defecto esa señal pide terminar. Que figure como `Terminated` en `jobs` es la confirmación de que el proceso recibió `TERM` y terminó. Con un PID de un proceso que no es tuyo, `kill` falla con «Operation not permitted»: los permisos también protegen a los procesos.

Los PID de tu pantalla serán otros. Copiá el que te muestra el aviso, no el de esta presentación.

---

## Más señales con kill: STOP, CONT y KILL

Ctrl-Z y `bg` son atajos de dos señales que también podés mandar con `kill`: `STOP` pausa y `CONT` continúa. Y si un programa ignora `TERM`, queda `KILL`, que lo termina de inmediato y sin avisarle; se escribe `kill -KILL`.

```consola
estudiante@equipo:~/practica/permisos$ sleep 500 &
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
```

- `sleep 500 &`: un trabajo nuevo en segundo plano.
- `kill -STOP %1`: lo pausa; `jobs` lo muestra `Stopped`.
- `kill -CONT %1`: lo reanuda; `jobs` lo muestra `Running`.
- `kill %1`: lo termina con `TERM`.
- `sleep 600 &` y `kill -KILL %1`: otro trabajo, terminado de inmediato; `jobs` lo muestra como `Killed`, no como `Terminated`.

Note: El trabajo quedó detenido sin que el teclado participara: ese es el valor de las señales, que se pueden mandar desde otra terminal o desde un script. `kill` sirve también para pausar o reanudar: el nombre confunde, no la idea.

Con `TERM` un programa puede guardar su archivo antes de irse; con `KILL`, no. Por eso es el último recurso: probá primero con `TERM`.

El número del trabajo (`%1`) puede ser otro en tu terminal: usá el que te muestre `jobs`.

---

## Ejemplo guiado: un archivo, un proceso y una señal

Juntá todo: creás un archivo con un comando que tarda, lo ejecutás sin permiso, lo arreglás, lo corrés en segundo plano, lo mirás y lo terminás.

```consola
estudiante@equipo:~/practica/permisos$ echo 'sleep 120' > espera.sh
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
```

- `echo 'sleep 120' > espera.sh`: un archivo cuyo único contenido es una espera de dos minutos.
- `./espera.sh`: falla: falta la `x`.
- `chmod u+x espera.sh` y `./espera.sh &`: ahora se ejecuta, en segundo plano.
- `jobs` y `ps`: se ve el trabajo y sus procesos.
- `kill %1`: lo termina, y `jobs` lo confirma.

Note: Este ejemplo usa las dos mitades del subtema: el permiso decide si el archivo se puede ejecutar, y el proceso resultante se controla con trabajos y señales. En `ps` hay un `bash` más: es el proceso del archivo `espera.sh`, que a su vez lanza el `sleep`.

---

## Lectura

Antes de las consignas, leé las fuentes. Son gratuitas y están en inglés:

- {{ref:tlcl-permisos}}
- {{ref:tlcl-procesos}}
- {{ref:ms-permisos}}
- {{ref:ms-senales}}

Note: Leelas en ese orden. El libro explica más que esta presentación: no te frenes en lo que ya practicaste. Todo lo que muestran con `sudo`, `su`, `chown`, `killall`, `nohup`, `shutdown` o programas gráficos (`xlogo`, `gedit`): leelo, pero no lo ejecutes; no se usa en este portal.

---

## Cuándo cambiar permisos y cuándo no

Cambiar permisos es una herramienta, no un reflejo. Estas son reglas de uso:

| Situación | Qué conviene |
|---|---|
| Un archivo tuyo que querés ejecutar | Agregar solo la `x` para el propietario: `chmod u+x` |
| Un archivo privado | `chmod 600` |
| «Permission denied» sobre algo que no es tuyo | No lo arregles con `chmod`: preguntate por qué es de otra persona |
| Un error que no se va | Leé los permisos de cada carpeta del camino antes de tocar nada |
| Un programa que no responde | Primero Ctrl-C, después `kill` (TERM) y recién al final `kill -KILL` |

> [!OJO]
> Dar permisos a todos (`chmod 777`, o `a+rwx`) casi nunca es la solución: suele tapar el error y dejar abierto el archivo para cualquiera. Y `chmod -R` sobre muchas carpetas puede cambiar cientos de archivos de una vez: no se usa en este portal.

Note: La regla de fondo es dar el menor permiso que alcance. Si el archivo es tuyo y lo vas a ejecutar vos, la `x` del propietario alcanza. Con los procesos, igual: empezá por el aviso más suave. Los errores de permisos son una protección del sistema, no un enemigo: antes de saltártelos, entendé qué protegen.

---

## Errores frecuentes: permisos

Dos equivocaciones habituales: escribir mal el permiso, y apuntar a un archivo que no existe. Los dos mensajes dicen exactamente qué pasó:

```consola
estudiante@equipo:~/practica/permisos$ chmod u+z nota.txt
chmod: invalid operator (expected +, -, or =, but found z)
estudiante@equipo:~/practica/permisos$ chmod u+x noexiste.txt
chmod: cannot access 'noexiste.txt': No such file or directory
estudiante@equipo:~/practica/permisos$ ls -l nota.txt
-rw-r--r-- 1 estudiante estudiante 8 Dec  4 12:48 nota.txt
```

- `chmod u+z nota.txt`: la `z` no es un permiso.
- `chmod u+x noexiste.txt`: el archivo no existe.
- `ls -l nota.txt`: la nota quedó como estaba: los comandos que fallan no cambian nada.

Note: El mensaje de `chmod` dice qué parte de la orden no entendió. Revisá la letra de quién (`u`, `g`, `o`, `a`), la operación (`+`, `-`, `=`) y el permiso (`r`, `w`, `x`). El texto exacto del mensaje depende de la versión de `chmod` de tu sistema: lo que importa es leer qué te dice. El segundo error es el de siempre: revisá el nombre con `ls`.

---

## Errores frecuentes: trabajos y kill

Tres errores típicos al controlar trabajos: indicar un trabajo que no existe, escribir `kill` sin decir a quién y pedir `fg` sin tener nada para traer:

```consola
estudiante@equipo:~/practica/permisos$ kill %5
bash: kill: %5: no such job
estudiante@equipo:~/practica/permisos$ kill
kill: usage: kill [-s sigspec | -n signum | -sigspec] pid | jobspec ... or kill -l [sigspec]
estudiante@equipo:~/practica/permisos$ fg
bash: fg: current: no such job
estudiante@equipo:~/practica/permisos$ exit
exit
```

- `kill %5`: no hay trabajo 5.
- `kill`: sin argumentos, muestra cómo se usa.
- `fg`: no hay ningún trabajo para traer a primer plano.

Note: En los tres casos no pasó nada grave: no se mandó ninguna señal a nadie. El número del trabajo hay que mirarlo en `jobs` antes de usarlo. Si ves «no such job», corré `jobs`: probablemente el trabajo ya terminó.

---

## Consignas

Se hacen en tu Ubuntu, en una carpeta propia dentro de tu carpeta de práctica, con archivos y programas que creás vos en cada consigna.

1. Predecir cómo queda `ls -l` después de una serie de `chmod`.
2. Provocar tres errores de permisos y de trabajos y diagnosticarlos.
3. Explicar con un ejemplo propio por qué `./archivo` falla antes de `chmod u+x`.
4. Implementar un archivo ejecutable que corra en segundo plano y terminarlo con una señal.
5. Explicar con tus palabras qué señal manda cada tecla y cada `kill`.

Note: Cada consigna dice qué entregar. Todo se hace en archivos tuyos y con `sleep`: nunca con `sudo`, nunca con `kill` sobre algo que no hayas iniciado vos en esa consigna y nunca con `chmod -R`. Si algo sale distinto a lo esperado, escribí qué esperabas y qué pasó: esa diferencia es lo que más enseña.

---

## Cierre

Hoy leíste los permisos de un archivo, los cambiaste con `chmod`, y controlaste procesos con trabajos y señales.

- `ls -l` muestra tipo, permisos (propietario, grupo, otros), dueño y grupo.
- `chmod` cambia permisos en forma simbólica (`u+x`) o con tres cifras (`755`).
- Un proceso es un programa en ejecución, con su PID; `ps` los lista y `jobs` muestra los de tu terminal.
- `&`, Ctrl-C, Ctrl-Z, `bg` y `fg` mueven un trabajo; `kill` manda señales: `TERM` por defecto y `KILL` solo como último recurso.

Note: Con esto cerrás lo que hace falta para el siguiente subtema: guardar comandos en un archivo, ejecutarlo y usar variables y condiciones. Antes de seguir, comprobá que podés crear un archivo, hacerlo ejecutable y correrlo sin mirar esta presentación.
