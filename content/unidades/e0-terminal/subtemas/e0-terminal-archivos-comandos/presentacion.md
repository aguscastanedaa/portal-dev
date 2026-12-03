# Archivos y programas: mirar, crear, mover y borrar

Ya sabés ubicarte y moverte entre directorios. Ahora vas a trabajar con lo que hay adentro: los archivos.

Al terminar vas a poder:

- averiguar qué clase de archivo es y leer su contenido;
- crear, copiar, mover y borrar archivos y directorios;
- nombrar varios archivos a la vez con un patrón;
- explicar cómo el shell encuentra el programa de cada comando.

A diferencia del subtema anterior, acá sí se modifican archivos: siempre dentro de una carpeta de práctica tuya.

Note: **Por qué importa:** es lo que vas a repetir todos los días: ordenar un proyecto, copiar una configuración, borrar lo que sobra. Y entender qué programa responde a cada comando te ahorra horas cuando algo «no funciona».

**Qué necesitás saber:** lo del subtema anterior: terminal, shell, rutas absolutas y relativas, `pwd`, `ls` y `cd`.

**Tiempo previsto:** unos 100 minutos entre presentación, lectura y consignas.

> [!OJO]
> En la terminal, borrar no pasa por una papelera. Practicá solo en la carpeta que vas a crear.

---

## Archivos y programas

Un {{t:archivo}} es información guardada con un nombre: un texto, una foto, una canción. Adentro de un directorio hay archivos y otros directorios.

Algunos archivos son un {{t:programa}}: instrucciones que la computadora sabe ejecutar. Cuando escribís `ls`, el shell busca un programa con ese nombre y lo ejecuta. Otros archivos son datos, como un documento: no se ejecutan, se leen.

Esa diferencia ordena todo el subtema. Para trabajar con un archivo te conviene saber qué clase de cosa es. Y para entender un comando te conviene saber dónde está el programa que lo cumple.

> [!MODELO]
> Un directorio es un cajón. Los archivos son lo que guardás adentro: algunos son papeles para leer y otros son herramientas para usar.

Note: Un programa también es un archivo: se guarda con un nombre en un directorio, como cualquier otro. Un mismo directorio mezcla las dos cosas. El explorador de archivos las distingue con íconos; en la terminal vas a aprender a preguntarlo. Las dos preguntas del subtema son: ¿qué clase de archivo es este? y ¿dónde está el programa de este comando?

---

## Qué clase de archivo es: `file`

El nombre de un archivo puede engañar. `file` dice qué es mirando su contenido, no su nombre: un archivo de texto llamado `texto.png` sigue siendo texto. Un {{t:archivo-de-texto}} tiene solo letras, números y símbolos que se pueden leer; otros archivos son programas ya preparados para la computadora, y no se leen con los ojos.

```bash
file /usr/lib/os-release
file /usr
```

- `file`: «decime qué es».
- `/usr/lib/os-release` y `/usr`: lo que se quiere averiguar, como una {{t:ruta-absoluta}}.

```salida
/usr/lib/os-release: ASCII text
/usr: directory
```

> [!EJEMPLO]
> `ASCII text` es un archivo de texto común. `directory` es un directorio: en Linux, también es una clase de archivo.

Note: Con un programa la respuesta es larga:

```bash
file /usr/bin/bash
```

```salida
/usr/bin/bash: ELF 64-bit LSB pie executable, x86-64, version 1 (SYSV), dynamically linked, [...]
```

No hace falta entender cada palabra: te alcanza con ver que dice `executable`. Es el programa de bash, el shell.

Cuando dudes de un archivo, preguntale a `file` antes de abrirlo: es seguro, porque solo mira.

**Probalo vos:** `file /usr/bin/bash` y comprobá que la salida dice `executable`.

---

## Leer un archivo de texto: `cat`

Para ver el contenido de un archivo de texto, `cat` lo muestra entero en la terminal, sin abrir ninguna ventana ni programa de edición. Es lo que usás cuando el archivo es corto y querés verlo de una vez, por ejemplo para comprobar qué hizo un comando.

```bash
cat /usr/lib/os-release
```

- `cat`: «mostrá el contenido».
- `/usr/lib/os-release`: el archivo. Tiene datos de esta instalación de Ubuntu.

```salida
PRETTY_NAME="Ubuntu 26.04.1 LTS"
NAME="Ubuntu"
VERSION_ID="26.04"
VERSION="26.04.1 LTS (Resolute Raccoon)"
[...]
```

La versión y el nombre pueden ser otros en tu instalación.

Note: Mostró las primeras cuatro líneas de trece. Para un archivo largo, `cat` pasa por la pantalla de un tirón y solo ves el final: para eso hay otra herramienta, que vemos en la próxima diapositiva.

`cat` solo muestra: no cambia el archivo. Es seguro usarlo sobre cualquier archivo de texto.

`cat` está pensado para texto: por eso conviene preguntar antes con `file`.

---

## Leer de a poco: `less`

`less` muestra un archivo de a una pantalla, para que lo leas a tu ritmo en lugar de ver pasar todo de golpe. Funciona como el visor de `man`, así que ya conocés sus teclas: la barra espaciadora avanza y `q` sale.

```bash
less /usr/lib/os-release
```

- `less`: «mostrame el archivo de a poco».
- `/usr/lib/os-release`: el archivo.

Es una vista interactiva. Al terminar el archivo, abajo aparece `(END)`. Con un archivo largo, `less` evita que el texto se te escape: avanzás cuando querés y salís cuando terminás.

```salida
PRETTY_NAME="Ubuntu 26.04.1 LTS"
NAME="Ubuntu"
[...]
/usr/lib/os-release (END)
```

Note: Al salir con `q` volvés al prompt. `less` no modifica el archivo: es solo para leer.

Regla práctica: archivo corto, `cat`; archivo largo, `less`. Elegir bien evita perder lo que importa entre cientos de líneas.

**Probalo vos:** abrí `less /usr/lib/os-release` y salí con `q`.

---

## Un recorrido por el sistema

Ahora que podés mirar, conviene saber dónde mirar. Linux sigue en general una convención compartida, el Filesystem Hierarchy Standard, que da a cada directorio principal un propósito. No tenés que memorizarla: sirve para saber dónde mirar cuando buscás algo.

Cuatro para reconocer:

- `/etc`: la configuración del sistema.
- `/usr/bin`: la mayoría de los comandos de usuario, es decir, programas.
- `/home`: los directorios personales.
- `/tmp`: archivos temporales.

```bash
ls /usr
```

```salida
bin  games  include  lib  lib64  libexec  local  sbin  share  src
```

Note: Los propósitos salen del estándar (la sección 3 y la 4); tu Ubuntu puede tener más directorios que los nombrados. La lista exacta de `/usr` cambia entre instalaciones.

`/usr/bin` aparecerá de nuevo cuando veamos cómo el shell encuentra programas. Por ahora, ubicalo: ahí viven muchos de los comandos que ya usaste.

No hace falta explorar todo: mirar un directorio ajeno con `ls` es seguro, y los detalles se aprenden al necesitarlos.

---

## Tu carpeta de práctica: `mkdir`

Hasta acá solo mirabas. Para crear tus propios archivos necesitás un lugar donde equivocarte sin riesgo. `mkdir` crea un directorio nuevo, vacío, con el nombre que le des. Vas a crear uno solo para practicar, y todo lo que sigue ocurre adentro.

```bash
cd
mkdir practica
ls
cd practica
```

- `cd`: a tu directorio personal.
- `mkdir practica`: «creá un directorio llamado `practica`». No muestra nada.
- `ls`: comprobá que existe.
- `cd practica`: entrá. No muestra nada.

```salida
practica
```

Note: Desde ahora, cada práctica empieza en `practica`. Si te perdés, `cd` y `cd practica` te devuelven.

Un directorio recién creado está vacío: `ls` no muestra nada hasta que le pongas algo.

Si el nombre ya existe, `mkdir` no lo pisa: avisa con un error. Lo vas a ver en «Errores».

---

## Crear un archivo vacío: `touch`

`touch` crea un archivo vacío si no existe. Es la forma más rápida de tener archivos con los que practicar: no necesitás un editor ni escribir nada adentro. Acepta varios nombres a la vez, uno por argumento.

```bash
touch uno.txt
ls
touch uno.txt dos.txt
ls
```

- `touch uno.txt`: «creá `uno.txt`». No muestra nada.
- `touch uno.txt dos.txt`: dos argumentos, dos archivos. `uno.txt` ya existía: no se pierde nada.

```salida
uno.txt
dos.txt  uno.txt
```

> [!OJO]
> El `.txt` es solo parte del nombre: Linux no lo necesita. Pero ayuda a las personas a recordar qué es.

Note: `touch` sobre un archivo que ya existe no lo vacía ni lo borra: lo deja como estaba. Por eso fue seguro repetir `uno.txt`.

Un archivo vacío no tiene qué leer: `cat uno.txt` no mostraría nada.

Los nombres pueden llevar o no una terminación: `sinextension` también es un nombre válido para un archivo.

---

## Copiar: `cp`

`cp` copia un archivo. Recibe dos argumentos y el orden importa: primero el origen, después el destino.

```bash
cp /usr/lib/os-release version.txt
cat version.txt
```

- `cp`: «copiá».
- `/usr/lib/os-release`: el origen, un archivo del sistema que solo se lee.
- `version.txt`: el destino, un archivo nuevo en tu directorio actual.

```salida
PRETTY_NAME="Ubuntu 26.04.1 LTS"
NAME="Ubuntu"
[...]
```

Copiar archivos del sistema es seguro: el original no cambia. La copia es tuya y la podés modificar. Además, la copia es independiente: si después cambiás o borrás una, la otra sigue igual.

Note: `cat` mostró lo mismo que antes: la copia tiene el contenido del original.

Si el destino es un directorio, la copia conserva su nombre y queda adentro. Por ejemplo, `cp version.txt carpeta` pondría `version.txt` dentro de `carpeta`.

**Para llevarte:** en `cp origen destino`, lo primero se lee, lo segundo se escribe.

---

## Mover y renombrar: `mv`

`mv` mueve un archivo a otro lugar. El mismo comando también lo renombra: si el destino es un nombre nuevo en el mismo directorio, solo cambia el nombre.

```bash
mkdir carpeta
cp version.txt copia.txt
mv copia.txt carpeta
mv dos.txt segundo.txt
mv uno.txt carpeta/primero.txt
ls
ls carpeta
```

- `mv copia.txt carpeta`: mover a un directorio. No muestra nada.
- `mv dos.txt segundo.txt`: renombrar. No muestra nada.
- `mv uno.txt carpeta/primero.txt`: mover y renombrar a la vez. No muestra nada.

```salida
carpeta  segundo.txt  version.txt
copia.txt  primero.txt
```

Note: Después de `mv`, el nombre anterior ya no existe: no queda una copia. En eso se diferencia de `cp`.

Cada línea del ejemplo funciona porque el último argumento es el destino. Si es un directorio que existe, el archivo entra en él; si no, es un nombre nuevo.

Para el shell, mover y renombrar son lo mismo: ponerle otra ruta a un archivo.

---

## Borrar: `rm`

`rm` borra archivos. Es definitivo: en Linux no hay papelera ni comando para deshacer lo que borraste. Por eso es el comando más peligroso de los que vas a usar hoy, y el que más conviene escribir despacio.

```bash
rm segundo.txt
ls
```

- `rm`: «borrá».
- `segundo.txt`: el archivo a borrar. No muestra nada si salió bien.

```salida
carpeta  version.txt
```

> [!OJO]
> `rm` no pasa por una papelera: no hay forma sencilla de deshacerlo. Antes de borrar, comprobá con `ls` que el nombre es el que querés.

Note: El libro que vas a leer (The Linux Command Line) lo dice claramente: Linux no tiene un comando para recuperar archivos borrados con `rm`, y parte de que sabés lo que hacés.

Hábito: escribir `ls` primero y `rm` después, sobre el mismo nombre. Así lo mirás antes de perderlo.

Y borrar solo lo que creaste vos, en tu carpeta de práctica. Un archivo que no es tuyo puede ser parte del sistema.

---

## Borrar un directorio: `rm -r`

`rm` solo borra archivos. Con un directorio, avisa y no hace nada. Para borrar un directorio con todo su contenido se usa la {{t:opcion}} `-r`.

```bash
rm carpeta
rm -r carpeta
ls
```

- `rm carpeta`: no funciona con un directorio, y lo dice.
- `rm -r carpeta`: «borrá, y entrá a lo de adentro». Borra `carpeta` y todo lo que contiene. No muestra nada.

```salida
rm: cannot remove 'carpeta': Is a directory
version.txt
```

> [!OJO]
> `rm -r` borra todo lo de adentro sin preguntar. Revisá con `ls carpeta` qué hay antes de usarlo.

Note: `-r` significa «recursivo» (la ayuda de `rm` dice «remove directories and their contents recursively»): repite la acción en cada directorio de adentro, hasta el final.

El error `Is a directory` es una ayuda, no un fallo: te frena antes de borrar algo grande sin querer.

El orden correcto es primero mirar, después borrar: `ls carpeta` y recién entonces `rm -r carpeta`.

---

## Comodines: `*` y `?`

Con muchos archivos, escribir cada nombre es lento. Un {{t:comodin}} es un símbolo que el shell reemplaza por todos los nombres que coinciden con un patrón. `*` reemplaza cualquier cantidad de caracteres; `?`, exactamente uno. Así una sola línea alcanza a varios archivos.

```bash
touch a1.txt a2.txt a3.txt nota.md
ls *.txt
ls a?.txt
ls nota.*
```

- `*.txt`: todos los nombres que terminan en `.txt`.
- `a?.txt`: `a`, un carácter cualquiera y `.txt`.
- `nota.*`: `nota.` seguido de lo que sea.

```salida
a1.txt  a2.txt  a3.txt  version.txt
a1.txt  a2.txt  a3.txt
nota.md
```

Note: El que reemplaza es el shell, antes de que el comando se ejecute: `ls` nunca vio el asterisco. Con `echo` se ve:

```bash
echo *.txt
echo /usr/s*
```

```salida
a1.txt a2.txt a3.txt version.txt
/usr/sbin /usr/share /usr/src
```

`echo /usr/s*` muestra que los comodines también sirven en rutas de otros directorios. Si ningún nombre coincide, el comando recibe el patrón tal cual: `ls *.zip` falla con `cannot access '*.zip'`.

---

## Comodines con cuidado

Un comodín con `rm` borra todo lo que coincide, sin preguntar, y vos no ves la lista que armó el shell. Un error de escritura puede borrar mucho más de lo que querías.

```bash
rm a*.txt
ls
```

- `a*.txt`: borra `a1.txt`, `a2.txt` y `a3.txt`. No muestra nada.
- `ls`: lo que queda.

```salida
nota.md  version.txt
```

> [!ERROR]
> Escribir un espacio de más: `rm * .txt` borra todo lo que hay en el directorio y después se queja de que no existe `.txt`.

Note: El patrón `a*.txt` no tocó `nota.md` ni `version.txt`: no empiezan con `a`. En cambio, con `rm * .txt` (un espacio de más) el shell entiende dos argumentos: `*`, que son todos los nombres, y `.txt`. Borra todo y se queja de que `.txt` no existe: `rm: cannot remove '.txt': No such file or directory`.

Receta segura, la del libro de lectura: antes de `rm` con un comodín, escribí `ls` con el mismo patrón. Si la lista es la que esperabas, repetí la línea cambiando `ls` por `rm`.

Con la flecha hacia arriba recuperás la línea anterior y solo cambiás el comando.

---

## ¿Comando interno o programa? `type`

No todos los comandos son un programa separado. Algunos son parte del propio shell: un {{t:comando-interno}}. Se ejecutan sin buscar ningún archivo. `type` dice cuál es cuál.

```bash
type cd
type ls
```

- `type`: «decime qué es este comando».
- `cd`, `ls`: los comandos a consultar.

```salida
cd is a shell builtin
ls is /usr/bin/ls
```

> [!MODELO]
> Un comando interno es una habilidad del shell mismo. Un programa es una herramienta aparte que el shell va a buscar.

Note: `cd` es interno: no existe un programa llamado `cd` (`/usr/bin/cd` no existe). `pwd` y `echo` también son internos, aunque además existan como programas en `/usr/bin`.

Si ya usaste un comando, `type` puede decir `hashed`: el shell recordó dónde estaba el programa. La ruta entre paréntesis es la misma.

---

## ¿Dónde está el programa? `which`

Cuando un comando es un programa, hay un archivo en algún directorio. `which` muestra cuál. Es otra forma de responder a la pregunta del principio. Pensalo como preguntar «¿en qué cajón está esta herramienta?»: la respuesta es una ruta absoluta.

```bash
which ls
which cd
```

- `which`: «¿dónde está este programa?».
- `ls`, `cd`: los comandos a buscar.

```salida
/usr/bin/ls
```

`which ls` muestra la ruta. `which cd` no muestra nada: no hay un archivo para `cd`, porque es un comando interno.

Note: Es lo que `type ls` ya había mostrado: la ruta del programa. `which` solo responde por programas; `type` responde por las dos clases. Si querés una sola herramienta, usá `type`.

También sirve para probar si un programa está disponible: si `which nombre` no muestra nada, el shell no lo encuentra como programa.

Después de ver la ruta de `ls`, mirá su directorio: `/usr/bin`. Es uno de los lugares donde el shell busca, y la próxima diapositiva dice por qué.

---

## `PATH`: la lista de lugares

Al escribir `ls`, no escribís la ruta completa. El shell mira una lista de directorios, llamada {{t:path}}, y busca un programa con ese nombre en cada uno, en orden. Cuando lo encuentra, lo ejecuta. Esa lista es la respuesta a la pregunta de cómo sabe el shell dónde están los programas.

```bash
echo $PATH
```

- `echo`: «mostrá».
- `$PATH`: el signo `$` pide el contenido de `PATH`: la lista.

```salida
/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:[...]
```

Los directorios se separan con `:`. Acá están `/usr/bin` y `/bin`, donde estaba `ls`.

> [!MODELO]
> El shell lee la lista de izquierda a derecha, como quien busca una llave en varios cajones: abre uno, mira, sigue con el próximo.

Note: La salida completa es más larga. En WSL, `PATH` también incluye carpetas de Windows (empiezan con `/mnt/c`), y se omiten acá porque dependen de cada computadora.

Si ningún directorio de la lista tiene el programa, el shell responde `command not found`: es lo que viste con `asdfg`.

En tu computadora la lista puede ser más larga o distinta. Lo importante es la idea: una lista ordenada de directorios, separados por `:`.

---

## Ejecutar por la ruta

Escribir el nombre de un comando y escribir la ruta completa de su programa pueden dar el mismo resultado. Con la ruta, el shell no consulta `PATH`: va directo al archivo, y no importa qué haya en la lista.

```bash
echo Hola
/usr/bin/echo Hola
```

- `echo Hola`: el shell busca `echo` y lo encuentra: es un comando interno.
- `/usr/bin/echo Hola`: con la {{t:ruta-absoluta}}, ejecuta el programa de ese archivo.

```salida
Hola
Hola
```

> [!EJEMPLO]
> `echo` existe de las dos formas: como comando interno y como programa en `/usr/bin`. Con la ruta elegís el programa.

Note: Dos respuestas iguales muestran que la ruta y el nombre llegan al mismo resultado. Si el programa no está en `PATH`, la ruta es la única manera de ejecutarlo.

Así se entiende por qué un programa «instalado» a veces no responde: está en un directorio que `PATH` no incluye. Se resuelve escribiendo su ruta, o agregando ese directorio a la lista, algo que se ve más adelante.

---

## El recorrido completo

Cuando escribís un comando, el {{t:shell}} lee la línea y mira la primera palabra. Si es un comando interno, lo cumple él mismo. Si no, recorre `PATH`, busca un programa con ese nombre y lo ejecuta, pasándole los argumentos.

**comando** → **¿interno?** → **¿está en `PATH`?** → **programa** → **respuesta**

Los archivos que nombrás en los argumentos se buscan desde el {{t:directorio-de-trabajo}}, o con la ruta completa.

> [!MODELO]
> Dos búsquedas distintas: el shell busca el programa del comando en `PATH`, y el programa busca sus archivos en el directorio de trabajo.

Note: Con un ejemplo: en `cp /usr/lib/os-release version.txt`, el shell encuentra `cp` en `PATH`; después `cp` lee `/usr/lib/os-release` con su ruta absoluta y escribe `version.txt` en el directorio actual.

Si algo falla, el recorrido dice dónde mirar: ¿el nombre del comando existe en `PATH`? (`which`), ¿el archivo está donde creo? (`ls`), ¿escribí bien la ruta? (`pwd`).

Y para un comando interno, la ayuda se pide con `help`:

```bash
help cd
```

```salida
cd: cd [-L|[-P [-e]]] [-@] [dir]
    Change the shell working directory.
[...]
```

Es la ayuda que faltaba en el subtema anterior: `man cd` no existía.

---

## Ejemplo guiado: crear, copiar, mover y borrar

Antes de cada `ls`, decí en voz alta qué va a mostrar. Después comparalo. Empezás en `practica`, con `version.txt` adentro.

```bash
touch vacio.txt
cp vacio.txt version.txt
cat version.txt
```

- `touch vacio.txt`: un archivo vacío. No muestra nada.
- `cp vacio.txt version.txt`: ¿qué le pasa a `version.txt`?
- `cat version.txt`: predicción y control.

```bash
cp /usr/lib/os-release version.txt
mv vacio.txt version.txt
cat version.txt
```

- `cp /usr/lib/os-release version.txt`: lo vuelve a llenar. No muestra nada.
- `mv vacio.txt version.txt`: ¿y ahora?
- `cat version.txt`: predicción y control.

Note: En los dos `cat`, no apareció nada: `cp` y `mv` pisan en silencio un archivo que ya existe. No avisan ni preguntan.

Las tres preguntas:

1. ¿Qué nombre tiene el destino?
2. ¿Ya existe ese nombre?
3. ¿Qué pasa con el contenido que tenía?

Si una predicción falla, dibujá dos cajas, «origen» y «destino», y seguí el contenido de cada una.

---

## Lectura

- {{ref:ms-disponible}}
- {{ref:tlcl-cap4}}
- {{ref:tlcl-cap3}}
- {{ref:tlcl-cap5}}
- Opcional: {{ref:tlcl-cap4-practica}}

La clase de Missing Semester es de la edición 2026. Las fuentes están en inglés.

Note: **Qué buscar al leer:** cómo explican {{t:path}} y la diferencia entre el programa de un comando y su archivo de datos; y qué dicen sobre cuidarse al usar `rm` con comodines.

Podés saltear lo que use ideas que acá no se vieron: la clase nombra muchos programas más, y el libro incluye temas que este subtema no pide.

No copies los comandos sin predecir antes qué van a mostrar. El prompt y los nombres pueden verse distintos que en las fuentes.

---

## Cuándo copiar, mover o borrar

Los tres comandos hacen cosas parecidas con resultados muy distintos, y elegir bien depende de qué querés conservar. `cp` deja los dos archivos. `mv` deja uno solo, en otro lugar o con otro nombre. `rm` no deja ninguno.

Antes de elegir, preguntate qué pasaría si te equivocás. Con `cp`, podés borrar la copia. Con `mv`, podés volver a mover. Con `rm`, no hay vuelta atrás.

> [!EJEMPLO]
> Querés probar un cambio en un archivo importante: copialo y probá en la copia. Querés ordenarlo: movelo. Querés sacarlo del medio: borrá solo si estás seguro.

Note: La regla útil es de menos a más riesgoso: copiar primero, mover después, borrar al final. Y en cualquier caso, `ls` antes.

Un nombre nuevo siempre es seguro. Un nombre que ya existe se pisa sin avisar, tanto con `cp` como con `mv`: elegí nombres que no uses.

El explorador de archivos también sirve para estas tareas. En la terminal ganás en repetir y compartir la receta exacta.

---

## Errores: lo que no existe y lo que falta

Dos errores muy comunes: nombrar un archivo que no existe y olvidar un argumento.

```consola
estudiante@equipo:~/practica$ rm noexiste.txt
rm: cannot remove 'noexiste.txt': No such file or directory
estudiante@equipo:~/practica$ cp version.txt
cp: missing destination file operand after 'version.txt'
Try 'cp --help' for more information.
```

- `rm noexiste.txt`: no hay un archivo con ese nombre en este directorio.
- `cp version.txt`: falta el destino.

> [!ERROR]
> Leer el mensaje por encima y probar otra cosa. El mensaje dice qué parte falla: `noexiste.txt` no existe, o falta el destino.

Note: Cuando falta algo, el error nombra lo que falta: `missing destination file operand`. Tradúcelo: «falta el operando de destino», es decir, el segundo argumento.

El mismo error sale con `mv version.txt` y con `ls Version.txt` (mayúscula): mirá primero `ls` y `pwd`.

El mensaje ofrece una pista: `Try 'cp --help'`. Ya sabés usarla.

---

## Errores: un directorio no es un archivo

Hay comandos para archivos y comandos para directorios. Usar uno con la clase equivocada da error.

```consola
estudiante@equipo:~/practica$ mkdir ../practica
mkdir: ../practica: File exists
estudiante@equipo:~/practica$ cd version.txt
bash: cd: version.txt: Not a directory
```

- `mkdir ../practica`: ese nombre ya existe; `mkdir` no lo pisa.
- `cd version.txt`: `cd` solo entra en directorios.

> [!ERROR]
> Pensar que «File exists» habla solo de archivos: también cuenta un directorio. Y que `cd` puede abrir un archivo: no, para eso está `cat`.

Note: Con `rm carpeta` pasó lo mismo, al revés: `Is a directory`. Cada mensaje te dice qué clase de cosa encontró el comando.

Cuando dudes, `file nombre` responde qué es.

Hábito ante cualquier error: leé el mensaje completo, identificá qué nombre nombra, preguntá con `ls`, `pwd` o `file` qué hay y recién después corregí.

---

## Consignas

Son cinco:

1. Predecir lo que muestra una secuencia de comandos.
2. Romper y diagnosticar tres errores distintos.
3. Explicar con tus palabras qué hace `mv` y cómo se encuentran los programas.
4. Armar y ordenar tu carpeta de práctica.
5. Clasificar comandos con `type` y archivos con `file`.

Están debajo del visor.

Note: Se resuelven fuera del portal, en Ubuntu. Creá y borrá solo adentro de `practica`, y borrá únicamente lo que creaste en esa misma consigna.

Anotá la predicción antes de ejecutar: la comparación es lo que enseña. Guardá lo que escribiste y lo que respondió el {{t:shell}}.

---

## Cierre

1. `file` dice qué es un archivo; `cat` y `less` lo leen.
2. `mkdir`, `touch`, `cp`, `mv` y `rm` crean, copian, mueven y borran.
3. `cp` y `mv` pisan sin avisar; `rm` no tiene vuelta atrás.
4. Un comodín lo reemplaza el {{t:shell}}, antes de ejecutar el comando.
5. Un comando es interno o un programa; `PATH` dice dónde se busca.

Note: Sigue otro subtema de la unidad, con más herramientas para combinar comandos. Antes, asegurate de poder predecir qué hace cada línea de este subtema.
