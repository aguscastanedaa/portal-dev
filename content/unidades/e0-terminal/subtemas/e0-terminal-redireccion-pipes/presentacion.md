# Salida, error y entrada: guardar y combinar comandos

Hasta ahora cada comando mostraba su resultado en la pantalla y ahí quedaba. Ahora vas a decidir adónde va esa salida, y a combinar comandos para que uno trabaje con lo que produjo otro.

Al terminar vas a poder:

- distinguir los resultados de un comando de sus mensajes de error;
- guardar la salida o el error en un archivo, y leer desde un archivo;
- combinar comandos para que uno use lo que produjo otro;
- leer con qué código terminó un comando.

Como en el subtema anterior, se crean y se pisan archivos: siempre dentro de tu carpeta de práctica.

Note: **Por qué importa:** con esto un comando deja de ser un acto aislado. Guardás lo que produjo para revisarlo después, descartás el ruido y armás herramientas nuevas juntando las que ya tenés.

**Qué necesitás saber:** crear, copiar, mover y borrar archivos, `cat`, `ls` con comodines y moverte por los directorios, del subtema anterior.

**Tiempo previsto:** unos 100 minutos entre presentación, lectura y consignas.

> [!OJO]
> Guardar una salida en un archivo que ya existe lo pisa sin avisar. Usá nombres nuevos.

---

## Dos salidas: resultados y errores

Cuando un programa trabaja, produce dos clases de texto. Los resultados que se pidieron van a la {{t:salida-estandar}}. Los mensajes de error van al {{t:error-estandar}}. Son dos canales distintos, aunque por defecto los dos terminan en la {{t:terminal}}.

Por eso en la pantalla se ven mezclados. Ya viste errores como «No such file or directory»; acá se ve una salida y un error juntos:

```bash
ls /usr /noexiste
```

- `ls`: «listá».
- `/usr`: existe, así que su lista va a la salida.
- `/noexiste`: no existe, así que el mensaje va al error.

```salida
ls: cannot access '/noexiste': No such file or directory
/usr:
bin  games  include  lib  lib64  libexec  local  sbin  share  src
```

> [!MODELO]
> Es como un caño con dos salidas. Por una sale lo que pediste (los resultados) y por la otra, los avisos de que algo falló (los errores). Ahora las dos descargan en la misma pileta, la pantalla, y por eso se ven mezclados; más adelante vas a poder llevar cada salida a un lugar distinto.

Note: En la pantalla no se nota la diferencia, pero existe, y todo lo que sigue depende de ella: se puede mandar cada canal a un lugar distinto.

Fijate que, en este caso, el error salió primero aunque `/noexiste` se escribió segundo: el orden en la pantalla no sigue el de los argumentos.

---

## Guardar la salida: `>`

Una {{t:redireccion}} cambia adónde va una salida. Con `>` y el nombre de un archivo, la salida estándar se escribe en el archivo en vez de mostrarse. Si el archivo no existe, se crea. Es la forma de quedarte con un resultado que, de otro modo, se perdería cuando limpiás la pantalla.

```bash
echo Hola > saludo.txt
ls
cat saludo.txt
```

- `echo Hola > saludo.txt`: «mostrá `Hola`, pero en `saludo.txt`». No muestra nada.
- `ls`: ahora el archivo existe.
- `cat saludo.txt`: leé lo que guardó.

```salida
saludo.txt
Hola
```

Note: El que interpreta el `>` es el shell, no `echo`: `echo` solo escribe en su salida, sin saber que ya no es la pantalla. Por eso funciona con cualquier comando.

Antes tenías que copiar el resultado de la pantalla a mano. Ahora el archivo lo guarda sin errores de copia, y lo podés leer cuando quieras.

**Probalo vos:** `echo Hola > saludo.txt` en `practica`, y `cat saludo.txt`.

---

## `>` pisa lo que había

Si el archivo ya existe, `>` borra su contenido anterior y escribe el nuevo. No pregunta ni avisa. Es útil para empezar de cero con un archivo, y peligroso cuando no te acordabas de que ya tenía algo.

```bash
echo Chau > saludo.txt
cat saludo.txt
```

- `echo Chau > saludo.txt`: mismo archivo, texto nuevo. No muestra nada.
- `cat saludo.txt`: ¿qué quedó?

```salida
Chau
```

> [!OJO]
> `Hola` ya no está: `>` reemplaza. Es el mismo problema de `cp` y `mv` con un nombre que ya existe.

Note: Es lo mismo que viste en el subtema anterior con `cp` y `mv`: un nombre existente se pisa en silencio. El libro que vas a leer (The Linux Command Line) lo señala: el operador `>` crea o pisa el archivo sin avisar.

La pregunta antes de escribir `>` es siempre la misma: ¿ese archivo ya existe y me importa su contenido? Con `ls` lo averiguás.

---

## Agregar al final: `>>`

`>>` también guarda la salida en un archivo, pero si el archivo existe, agrega al final en lugar de pisar. Sirve para ir sumando resultados de varios comandos en un solo archivo, una línea por vez.

```bash
echo Uno >> lista.txt
echo Dos >> lista.txt
echo Tres >> lista.txt
cat lista.txt
```

- `echo Uno >> lista.txt`: crea `lista.txt` con `Uno`, porque no existía. No muestra nada.
- `echo Dos >> lista.txt` y `echo Tres >> lista.txt`: agregan una línea cada uno.
- `cat lista.txt`: leé el resultado.

```salida
Uno
Dos
Tres
```

Note: Con `>>`, un archivo nuevo se crea y uno existente crece. Es la forma segura de ir juntando resultados, por ejemplo para un registro: cada comando agrega su línea.

Una sola `>` y una doble `>>` se parecen, y el error de escribir una por otra es de los más comunes: la primera pisa, la segunda suma.

Para comprobar cuántas líneas tiene un archivo, `wc -l` las cuenta:

```bash
wc -l lista.txt
```

```salida
3 lista.txt
```

---

## El error no entra en `>`

`>` solo redirige la salida estándar. El error es otro canal, y sigue yendo a la pantalla.

```bash
ls /noexiste > salida.txt
cat salida.txt
```

- `ls /noexiste > salida.txt`: el mensaje de error no es salida: se ve igual en pantalla. `salida.txt` se crea.
- `cat salida.txt`: ¿qué tiene?

```salida
ls: cannot access '/noexiste': No such file or directory
```

El mensaje que aparece es el del error, mostrado por el primer comando. `cat salida.txt` no muestra nada: el archivo existe, pero está vacío.

> [!ERROR]
> Creer que `>` guarda todo lo que `ls` muestra. Guarda solo la salida: el error se escapa hacia la pantalla.

Note: El archivo `salida.txt` se creó aunque no hubo nada que guardar. Para el shell, crear el archivo es parte de preparar la redirección, y eso ocurre antes de ejecutar el comando.

Cuando un archivo con la salida de un comando sale vacío, probablemente falló: mirá la pantalla, ahí está el error.

---

## Guardar el error: `2>`

Cada canal tiene un número: 1 para la salida estándar y 2 para el error estándar. `2>` redirige el error, igual que `>` redirige la salida.

```bash
ls /noexiste 2> errores.txt
cat errores.txt
```

- `ls /noexiste 2> errores.txt`: el error va al archivo. No muestra nada.
- `cat errores.txt`: ahí está el mensaje.

```salida
ls: cannot access '/noexiste': No such file or directory
```

Se pueden redirigir los dos canales a archivos distintos:

```bash
ls /usr /noexiste > resultado.txt 2> errores2.txt
```

Note: Con esa línea no aparece nada en la pantalla: la lista de `/usr` quedó en `resultado.txt` y el mensaje en `errores2.txt`. Con `cat` podés mirar cada uno por separado.

`>` es la abreviatura de `1>`: el número 1 se puede omitir porque es el canal más usado.

Separar resultados de errores sirve para revisar cada cosa a su ritmo: por ejemplo, un registro de errores que revisás después.

---

## Los dos juntos: `&>`

Para guardar la salida y el error en un solo archivo, `&>` los manda a los dos al mismo lugar. Es útil cuando no querés decidir de antemano qué fue resultado y qué fue aviso: queda todo junto, en el orden en que llegó.

```bash
ls /usr /noexiste &> todo.txt
cat todo.txt
```

- `&>`: «salida y error, a este archivo». No muestra nada.
- `cat todo.txt`: el error y la lista, juntos.

```salida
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
```

> [!EJEMPLO]
> Las fuentes de lectura escriben lo mismo de otra forma, con `2>&1`:
>
> ```bash
> ls /usr /noexiste > todo2.txt 2>&1
> ```
>
> Se lee: «guardá la salida en `todo2.txt` y mandá el error (2) adonde va la salida (1)». Dejó `todo2.txt` con el mismo contenido que `&>` dejó en `todo.txt`.

Note: En el archivo, la lista queda con un nombre por línea, no en columnas: las columnas son solo para la pantalla, y `ls` las deja cuando su salida va a un archivo.

Probamos las dos formas con este comando y los dos archivos quedaron iguales; el orden importa en `2>&1`. Se lee de izquierda a derecha: primero la salida va al archivo y después el error va adonde va la salida, o sea, al archivo. Escrito al revés (`2>&1 > todo3.txt`), el error va adonde la salida iba antes, la pantalla, y solo la lista llega al archivo.

Para recordar: `&>` es la forma corta de bash, y `2>&1` es la que vas a ver en la mayoría de los libros y los tutoriales.

---

## Descartar lo que no querés ver: `/dev/null`

`/dev/null` es un archivo especial que descarta todo lo que se escribe en él. Redirigir un canal ahí lo hace desaparecer.

```bash
ls /usr /noexiste 2> /dev/null
```

- `2> /dev/null`: «el error, a ningún lado». Descarta el mensaje.

```salida
/usr:
bin  games  include  lib  lib64  libexec  local  sbin  share  src
```

> [!EJEMPLO]
> Querés listar varias carpetas y no te interesan las que no existen: mandás el error a `/dev/null` y solo ves lo que salió bien.

Note: Es útil para silenciar avisos conocidos, pero tiene un costo: si todo falla, no ves nada y no sabés por qué. Usalo cuando sepas qué estás descartando.

`/dev/null` está en el directorio `/dev`. Como cualquier archivo, se nombra con su ruta absoluta.

---

## La entrada estándar: `<`

Muchos programas leen de la {{t:entrada-estandar}}, que por defecto es el teclado. `<` hace que lea de un archivo en su lugar, en vez de escribir a mano lo que necesita. Con `wc -l`, que ya conocés, se ve bien la diferencia.

```bash
wc -l lista.txt
wc -l < lista.txt
```

- `wc -l lista.txt`: con el nombre como argumento, `wc` abre el archivo.
- `wc -l < lista.txt`: sin argumento, `wc` lee su entrada, que viene de `lista.txt`.

```salida
3 lista.txt
3
```

Note: La diferencia aparece en lo que muestra: con el nombre, `wc` lo imprime junto al número; con `<`, `wc` nunca supo el nombre del archivo y solo cuenta.

`cat < lista.txt` muestra las tres líneas, igual que `cat lista.txt`: por defecto, un programa que no recibe archivos lee de la entrada.

`<` es el espejo de `>`: una lee desde un archivo y la otra escribe en uno.

---

## La tubería: `|`

Una {{t:tuberia}} conecta la salida estándar de un comando con la entrada estándar del siguiente. Así el resultado de uno se usa de inmediato en el otro, sin guardarlo en un archivo.

```bash
ls /usr | wc -l
```

- `ls /usr`: lista el directorio.
- `|`: «lo que sale de acá, entra allá».
- `wc -l`: cuenta cuántas líneas recibió.

```salida
10
```

> [!MODELO]
> Una tubería es una cañería entre dos comandos: lo que el primero vierte por su salida, el segundo lo recibe por su entrada.

Note: Cuando la salida de `ls` va a una tubería, `ls` escribe un nombre por línea, y por eso `wc -l` cuenta diez nombres: los de `/usr`. Es el comportamiento del archivo de la diapositiva anterior.

Con una tubería no se crea ningún archivo en el medio: los datos pasan de un programa a otro. Es lo que hace potente a la terminal: cada programa hace una cosa, y se combinan.

---

## Filtros: `sort`

Un {{t:filtro}} lee texto de la entrada, lo transforma o selecciona y lo escribe en la salida. `sort` es el más simple: ordena las líneas alfabéticamente.

Preparás un archivo con frutas repetidas, usando `>>`:

```bash
echo banana >> frutas.txt
echo manzana >> frutas.txt
echo banana >> frutas.txt
echo pera >> frutas.txt
echo manzana >> frutas.txt
echo banana >> frutas.txt
sort frutas.txt
```

- Las seis primeras agregan una fruta por línea. No muestran nada.
- `sort frutas.txt`: las líneas, ordenadas.

```salida
banana
banana
banana
manzana
manzana
pera
```

Note: `sort` no cambia `frutas.txt`: escribe el resultado en su salida. Para guardarlo, usás `>` con un archivo nuevo.

`sort -r` invierte el orden. La opción `-r` es de `sort`, no de `rm`: cada comando define las suyas.

Los filtros funcionan con un archivo como argumento o con la entrada: por eso se pueden poner en una tubería.

---

## Filtros: `uniq`

`uniq` junta líneas repetidas que estén una al lado de la otra. Con la opción `-c`, además cuenta cuántas eran.

```bash
sort frutas.txt | uniq
sort frutas.txt | uniq -c
```

- `sort frutas.txt | uniq`: ordena y después quita repetidas.
- `-c`: agrega el recuento delante de cada línea.

```salida
banana
manzana
pera
      3 banana
      2 manzana
      1 pera
```

> [!EJEMPLO]
> Con `sort` y `uniq -c` armaste un contador de frutas: tres, dos y una.

Note: `uniq` solo junta repetidas vecinas: `uniq frutas.txt`, sin ordenar antes, deja pasar `banana` tres veces. Por eso va después de `sort`: ordenar deja juntas las iguales.

Las dos tuberías muestran el mismo orden, que es alfabético: eso viene de `sort`.

La opción `-c` es de `uniq`: cada comando define las suyas.

---

## Buscar líneas: `grep`

`grep` muestra solo las líneas que contienen un texto. Es un filtro de selección: no cambia las líneas, elige cuáles pasan. Sirve para encontrar lo que importa en un archivo largo sin leerlo entero.

```bash
grep an frutas.txt
grep pera frutas.txt
```

- `grep an frutas.txt`: las líneas que contienen `an`.
- `grep pera frutas.txt`: las que contienen `pera`.

```salida
banana
manzana
banana
manzana
banana
pera
```

Note: `an` aparece en `banana` y en `manzana`, no en `pera`. El primer comando muestra cinco líneas; el segundo, una.

Es la forma rápida de encontrar lo que importa en un archivo largo, sin leerlo entero. El primer argumento es lo que se busca, y el segundo, dónde. Si hay un archivo, busca ahí; si no, lee la entrada, y por eso va bien después de una tubería.

Si ninguna línea coincide, `grep` no muestra nada. Más adelante vas a ver que eso también deja un número.

---

## El principio: `head`

`head` muestra las primeras líneas. Con `-n` y un número se elige cuántas. Es la forma de quedarte con unos pocos resultados de una lista larga.

```bash
head -n 2 frutas.txt
ls /usr | head -n 3
```

- `head -n 2 frutas.txt`: las dos primeras líneas del archivo.
- `ls /usr | head -n 3`: las tres primeras líneas del resultado de otro comando.

```salida
banana
manzana
bin
games
include
```

Note: El primer comando mostró dos líneas, y el segundo, tres. Sirve para mirar un archivo largo sin leerlo entero, o para quedarte con los primeros resultados de otro comando. Mirar el principio es una forma rápida de saber qué contiene un archivo sin abrirlo. Existe también `tail`, que muestra el final en lugar del principio; acá no lo usamos.

La opción `-n` lleva un número como argumento: `-n 2` son dos palabras que viajan juntas.

---

## Armar una tubería paso a paso

Se pueden conectar más de dos comandos: cada `|` pasa la salida del anterior al siguiente. El truco es construirla de a un paso y mirar el resultado de cada uno.

```bash
ls /usr | sort -r | head -n 3
sort frutas.txt | uniq -c | sort -r | head -n 1
```

- `ls /usr | sort -r | head -n 3`: lista, ordena al revés y se queda con tres.
- `sort frutas.txt | uniq -c | sort -r | head -n 1`: cuenta frutas, ordena de mayor a menor y se queda con la primera.

```salida
src
share
sbin
      3 banana
```

> [!MODELO]
> Una línea de montaje: cada comando hace una tarea sobre lo que recibe y lo pasa. Si falla algo, se prueba hasta el eslabón anterior.

Note: Para depurar, ejecutá la tubería hasta el primer `|` y mirá; después hasta el segundo, y así. El resultado de cada tramo es la entrada del siguiente.

En la segunda, el segundo `sort -r` ordena por el número que puso `uniq -c`, por eso la fruta más repetida queda arriba.

---

## `>` o `|`: un archivo o un comando

Se parecen, pero no son lo mismo. `>` escribe la salida en un archivo. `|` la pasa a otro comando.

```bash
ls /usr > usr.txt
ls /usr | wc -l
```

- `ls /usr > usr.txt`: el resultado queda guardado. No muestra nada.
- `ls /usr | wc -l`: el resultado se cuenta, sin guardar nada.

```salida
10
```

> [!ERROR]
> Escribir `>` donde iba `|`: `ls /usr > wc` no cuenta nada, crea un archivo llamado `wc` con la lista adentro.

Note: Con `>` el destino tiene que ser un archivo; con `|`, un comando. Si confundís uno con otro, el shell no se queja: crea un archivo con el nombre del comando.

Si querés los dos efectos, primero guardás con `>` y después usás el archivo con otro comando. Las tuberías no guardan nada.

---

## El código de salida: `$?`

Cuando un comando termina, deja un número: su {{t:codigo-de-salida}}. Un 0 quiere decir que salió bien; cualquier otro número, que algo falló. `$?` es el código del último comando.

```bash
ls /usr
echo $?
ls /noexiste
echo $?
```

- `echo $?`: mostrá el código del comando anterior.
- Con `ls /usr`, el código es 0.
- Con `ls /noexiste`, es 2.

```salida
bin  games  include  lib  lib64  libexec  local  sbin  share  src
0
ls: cannot access '/noexiste': No such file or directory
2
```

Note: El código es la forma en que un comando dice cómo le fue sin escribirlo en la pantalla: lo leen otros programas. Vos lo ves con `echo $?`.

Que el error de `ls` sea 2 no tiene un significado general: lo que vale siempre es que 0 es éxito y todo lo demás, falla.

No hace falta memorizar los números: lo importante es distinguir cero de distinto de cero.

---

## Leer `$?` con cuidado

`$?` siempre habla del último comando, y `echo $?` es también un comando. Por eso un segundo `echo $?` muestra el código del primero.

```bash
grep banana frutas.txt
echo $?
grep zzz frutas.txt
echo $?
echo $?
```

- `grep banana frutas.txt`: encuentra líneas, y el código es 0.
- `grep zzz frutas.txt`: no encuentra ninguna, y el código es 1.
- El último `echo $?` muestra el código del anterior `echo`, que funcionó.

```salida
banana
banana
banana
0
1
0
```

> [!OJO]
> Un comando que no muestra nada puede haber salido bien o mal. `grep zzz` no mostró nada y terminó con 1: «no encontré».

Note: `grep` usa el 1 para «no hubo coincidencias» y el 2 para errores, como un archivo que no existe; que no encuentre algo no es un fallo, es una respuesta.

Si querés el código de un comando, escribí `echo $?` inmediatamente después, sin nada en el medio.

---

## El recorrido completo

El {{t:shell}} lee la línea entera antes de ejecutar nada: separa los comandos, prepara las redirecciones y las tuberías, y recién entonces lanza cada programa. Los programas no saben adónde van sus salidas.

**línea** → **el shell** (redirecciones y tuberías) → **programas** → **salida, error y código**

Con un ejemplo: `ls /usr /noexiste &> todo.txt` hace que el shell abra `todo.txt` y conecte los dos canales de `ls` a ese archivo, antes de ejecutarlo.

> [!MODELO]
> El shell es quien tiende las cañerías y los cables. Los programas solo escriben en «su salida» y leen de «su entrada».

Note: Por eso `>` funciona con cualquier comando, aunque nunca se pensó para él: ninguno necesita saber nada. Es también la razón por la que el archivo de una redirección se crea aunque el comando falle: el shell lo prepara antes.

Si algo falla, el recorrido te dice dónde mirar: ¿el archivo se creó? (`ls`), ¿qué mostró la pantalla? (el error), ¿con qué código terminó? (`echo $?`).

---

## Ejemplo guiado: archivo, tubería y código

Antes de cada `cat` y de cada `echo $?`, decí en voz alta qué va a mostrar. Después comparalo. Empezás en `practica`.

```bash
echo uno > a.txt
echo dos >> a.txt
echo tres > a.txt
cat a.txt
ls /noexiste 2> e.txt
cat a.txt e.txt | wc -l
echo $?
```

- `echo uno > a.txt` y `echo dos >> a.txt`: ¿qué tiene `a.txt` hasta acá?
- `echo tres > a.txt`: ¿y ahora?
- `cat a.txt`: predicción y control.
- `ls /noexiste 2> e.txt`: el error va al archivo. No muestra nada.
- `cat a.txt e.txt | wc -l`: cuenta las líneas de los dos archivos juntos.
- `echo $?`: el código del último comando.

Note: Las tres preguntas:

1. ¿Esa redirección pisa o agrega?
2. ¿Qué canal va al archivo?
3. ¿De qué comando es el código que veo?

Si una predicción falla, dibujá una caja por archivo y anotá qué entra en cada paso. Al terminar, borrá los archivos que creaste solo si sabés que ya no los necesitás.

---

## Lectura

- {{ref:ms-bash}}
- {{ref:tlcl-cap6}}
- {{ref:tlcl-cap27-salida}}

La clase de Missing Semester es de la edición 2026. Las fuentes están en inglés.

Note: **Qué buscar al leer:** cómo llaman a la entrada, la salida y el error estándar, y qué diferencia explican entre `>` y `|`; y cómo muestran el código de salida.

Podés saltear lo que use ideas que acá no se vieron: la clase sigue con temas que este subtema no pide, y el capítulo de código de salida también.

No copies los comandos sin predecir antes qué van a mostrar. Los textos y los nombres pueden verse distintos que en las fuentes.

---

## Cuándo redirigir y cuándo usar una tubería

Redirigí con `>` o `>>` cuando querés conservar un resultado para después. Usá una tubería cuando el resultado es solo un paso hacia otro comando y no hace falta guardarlo.

Usá `2>` o `&>` cuando los errores importan: para revisarlos, o para que no ensucien lo que importa. Usá `/dev/null` solo cuando estés seguro de que no los necesitás.

> [!EJEMPLO]
> Tenés una lista larga de frutas. Para guardarla ordenada: `sort frutas.txt > ordenadas.txt`. Para saber cuántas distintas hay: `sort frutas.txt | uniq | wc -l`.

Note: Un criterio práctico: si más tarde vas a necesitar el resultado, guardalo. Si solo es un paso, usá la tubería y no dejés archivos sueltos.

Una tubería es una sola línea, fácil de copiar y compartir. Un archivo intermedio deja rastro: sirve para revisar lo que pasó entre un paso y otro.

---

## Errores: `>` pisa y el error se escapa

Dos errores de redirección muy comunes: leer y escribir el mismo archivo, y esperar que `>` guarde el error.

```consola
estudiante@equipo:~/practica$ cat frutas.txt > frutas.txt
estudiante@equipo:~/practica$ cat frutas.txt
estudiante@equipo:~/practica$ cat noexiste.txt > salida.txt
cat: noexiste.txt: No such file or directory
```

- `cat frutas.txt > frutas.txt`: el archivo queda vacío. No muestra nada.
- `cat frutas.txt`: no muestra nada: el archivo está vacío.
- `cat noexiste.txt > salida.txt`: el error aparece en pantalla.

> [!ERROR]
> Leer de un archivo y escribir en el mismo en la misma línea. El shell vacía el archivo antes de que `cat` lo lea.

Note: Pasa por el recorrido: el shell prepara la redirección antes de ejecutar el comando, y abrir el archivo con `>` lo vacía. Cuando `cat` empieza, ya no hay nada que leer.

Para transformar un archivo usá un nombre distinto: `sort frutas.txt > ordenadas.txt`.

Y si falta un resultado, mirá la pantalla: probablemente el error se mostró ahí.

---

## Errores: la tubería no lleva el error

Una tubería pasa solo la salida estándar. El error sigue yendo a la pantalla, y el código de salida es el del último comando.

```consola
estudiante@equipo:~/practica$ ls /noexiste | wc -l
ls: cannot access '/noexiste': No such file or directory
0
estudiante@equipo:~/practica$ echo $?
0
estudiante@equipo:~/practica$ wc -l < noexiste.txt
bash: noexiste.txt: No such file or directory
```

- `ls /noexiste | wc -l`: el error se ve en pantalla; `wc` recibió cero líneas.
- `echo $?`: es 0: `wc` terminó bien, aunque `ls` falló.
- `wc -l < noexiste.txt`: el shell no puede abrir el archivo.

> [!OJO]
> Un 0 al final de una tubería no dice que todo haya salido bien: dice cómo terminó el último comando.

Note: La última línea es un error del shell y no de `wc`: el mensaje empieza con `bash:`. Cuando falta el archivo de una redirección, el shell ni siquiera ejecuta el comando.

Método ante cualquier error: leé el mensaje completo, preguntá quién lo escribió (el shell o el comando) y recién después corregí.

---

## Consignas

Son cinco:

1. Predecir lo que contiene un archivo después de varias redirecciones.
2. Romper y diagnosticar tres errores distintos.
3. Explicar la diferencia entre `>` y `|` y entre `>` y `2>`.
4. Armar una tubería que cuente algo.
5. Averiguar el código de salida de varios comandos.

Están debajo del visor.

Note: Se resuelven fuera del portal, en Ubuntu. Trabajá adentro de `practica`, con nombres de archivo nuevos, y borrá únicamente lo que creaste en esa misma consigna.

Anotá la predicción antes de ejecutar: la comparación es lo que enseña. Guardá lo que escribiste y lo que respondió el {{t:shell}}.

---

## Cierre

1. La salida y el error son dos canales; por defecto, los dos van a la pantalla.
2. `>` pisa, `>>` agrega, `2>` guarda el error y `&>` guarda los dos.
3. `<` lee de un archivo; `|` pasa la salida de un comando a otro.
4. Los filtros `sort`, `uniq`, `grep` y `head` se combinan con tuberías.
5. El código de salida 0 es éxito, y `$?` es el del último comando.

Note: Sigue otro subtema de la unidad. Antes, asegurate de poder predecir adónde va cada salida de una línea con redirecciones y tuberías.
