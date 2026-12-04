# Guardar valores, automatizar comandos y decidir con el shell

Ya sabés ejecutar comandos, combinarlos con tuberías y controlar los programas que corren. Ahora vas a hacer que el shell recuerde datos, repita trabajo por vos y tome decisiones simples.

Al terminar vas a poder:

- guardar un valor con un nombre y usarlo en tus comandos;
- distinguir lo que ve solo tu shell de lo que reciben los programas que lanzás;
- guardar comandos en un archivo, ejecutarlo y pasarle datos;
- hacer que el shell decida y repita según lo que encuentre.

> [!OJO]
> Todo se practica con archivos que creás en tu carpeta de práctica. Ningún ejemplo borra nada, ninguno toca archivos de configuración del shell y toda repetición termina sola.

Note: **Por qué importa:** casi cualquier tarea que repetís en la terminal se puede guardar en un archivo y ejecutar de una vez. Y casi todo programa que usás lee algún dato que el shell le pasa: saber cómo se guarda y cómo se pasa ahorra horas de búsqueda.

**Qué necesitás saber:** de los subtemas anteriores, crear archivos con `echo`, `>` y `>>`, dar permiso de ejecución con `chmod u+x`, correr con `./`, leer el código de salida con `echo $?`, y que `$PATH` es la lista de carpetas donde el shell busca programas.

---

## Guardar un valor con nombre

Hasta ahora cada dato lo escribiste cada vez que lo necesitabas. Una {{t:variable}} es un nombre al que el shell asocia un valor guardado: lo definís una vez y lo usás cuantas veces quieras. Se crea con `nombre=valor`, sin espacios alrededor del `=`, y se usa escribiendo un `$` delante del nombre.

```consola
estudiante@equipo:~/practica$ mkdir entorno
estudiante@equipo:~/practica$ cd entorno
estudiante@equipo:~/practica/entorno$ saludo=Hola
estudiante@equipo:~/practica/entorno$ echo $saludo
Hola
estudiante@equipo:~/practica/entorno$ echo "$saludo, mundo"
Hola, mundo
estudiante@equipo:~/practica/entorno$ saludo=Chau
estudiante@equipo:~/practica/entorno$ echo $saludo
Chau
```

- `mkdir entorno` y `cd entorno`: la carpeta de esta práctica.
- `saludo=Hola`: crea la variable `saludo` con el valor `Hola`; no muestra nada.
- `echo $saludo`: el shell cambia `$saludo` por su valor antes de ejecutar `echo`.
- `echo "$saludo, mundo"`: la variable también se puede usar dentro de un texto entre comillas.
- `saludo=Chau`: asignar de nuevo reemplaza el valor.

Note: El `$` se escribe al usar la variable, no al crearla. El shell reemplaza `$saludo` por su valor antes de ejecutar el comando: `echo` nunca ve el `$`. Lo que guardás así vive en tu shell: no lo ve ninguna otra terminal.

---

## Comillas simples y dobles

Cuando el valor tiene espacios hay que protegerlo con comillas, y el tipo de comillas importa también al usar la variable:

```consola
estudiante@equipo:~/practica/entorno$ nombre="Ana Pérez"
estudiante@equipo:~/practica/entorno$ echo "Hola, $nombre"
Hola, Ana Pérez
estudiante@equipo:~/practica/entorno$ echo 'Hola, $nombre'
Hola, $nombre
```

- `nombre="Ana Pérez"`: las comillas hacen que dos palabras sean un único valor.
- `echo "Hola, $nombre"`: entre comillas dobles, el shell reemplaza `$nombre` por su valor.
- `echo 'Hola, $nombre'`: entre comillas simples, el texto se queda tal cual, con el `$`.

Note: Regla práctica: comillas dobles cuando querés que el valor se use, comillas simples cuando querés el texto literal. Por eso, a partir de acá, `$nombre` se escribe casi siempre con comillas dobles.

---

## Guardar la salida de un comando

Un valor también puede ser lo que muestra un comando. Se escribe `$(comando)`, y el shell lo reemplaza por la salida de ese comando:

```consola
estudiante@equipo:~/practica/entorno$ cantidad=$(ls | wc -l)
estudiante@equipo:~/practica/entorno$ echo "Hay $cantidad archivos"
Hay 0 archivos
estudiante@equipo:~/practica/entorno$ touch uno.txt dos.txt
estudiante@equipo:~/practica/entorno$ echo "Sigue valiendo $cantidad"
Sigue valiendo 0
estudiante@equipo:~/practica/entorno$ cantidad=$(ls | wc -l)
estudiante@equipo:~/practica/entorno$ echo "Ahora hay $cantidad archivos"
Ahora hay 2 archivos
```

- `cantidad=$(ls | wc -l)`: ejecuta `ls | wc -l` y guarda el número que muestra. La carpeta está vacía: es 0.
- `touch uno.txt dos.txt`: crea dos archivos vacíos; la variable sigue valiendo 0.
- `cantidad=$(ls | wc -l)` otra vez: se recalcula y ahora vale 2.

Note: El valor se calcula una sola vez, en el momento de asignar: si la carpeta cambia después, la variable conserva el valor viejo hasta que la vuelvas a asignar, como se vio con «Sigue valiendo 0».

---

## Variables de entorno

Algunas variables las deja ya creadas el sistema, y los programas que lanzás las reciben. Una {{t:variable-de-entorno}} es una variable que el shell le pasa a cada programa que lanza.

```consola
estudiante@equipo:~/practica/entorno$ echo $HOME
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
```

- `echo $HOME` y `echo $USER`: tu carpeta personal y tu nombre de usuario.
- `printenv USER`: muestra el valor de una variable de entorno, sin `$`.
- `printenv saludo`: no muestra nada y termina con 1: `saludo` es una variable de tu shell, pero no de entorno.
- `echo $PATH`: la lista de carpetas donde el shell busca programas, que viste en el subtema 2. También es una variable de entorno.

Note: Por convención las variables de entorno se escriben en mayúsculas. `printenv` sin argumentos las lista todas; la lista es larga y cambia de un equipo a otro. En Ubuntu sobre WSL2 tu `PATH` suele ser más largo que este y sumar carpetas de Windows.

---

## export: pasar una variable a otros programas

`saludo` existe en tu shell, pero no llega a los programas que lanzás. Con `export` la variable pasa a ser de entorno. Para comprobarlo se usa `bash -c`, que arranca otro shell (un proceso hijo del tuyo), ejecuta el texto que le pasás y termina:

```consola
estudiante@equipo:~/practica/entorno$ color=azul
estudiante@equipo:~/practica/entorno$ bash -c 'echo "color: [$color]"'
color: []
estudiante@equipo:~/practica/entorno$ export color
estudiante@equipo:~/practica/entorno$ bash -c 'echo "color: [$color]"'
color: [azul]
estudiante@equipo:~/practica/entorno$ printenv color
azul
```

- `color=azul`: una variable común.
- `bash -c 'echo "color: [$color]"'`: el hijo no la ve, y los corchetes muestran que está vacía.
- `export color`: la convierte en variable de entorno.
- El mismo `bash -c`: ahora el hijo sí la recibe.
- `printenv color`: confirma que está en el entorno.

Note: Un programa que lanzás es un proceso hijo del shell. Recibe una copia del entorno al nacer: lo que ya estaba exportado. Lo que cambie adentro no vuelve al padre.

---

## Un valor solo para un comando, y borrar una variable

Hay dos formas más de controlar qué ve un programa:

```consola
estudiante@equipo:~/practica/entorno$ MENSAJE=hola bash -c 'echo "mensaje: $MENSAJE"'
mensaje: hola
estudiante@equipo:~/practica/entorno$ echo "afuera: [$MENSAJE]"
afuera: []
estudiante@equipo:~/practica/entorno$ unset color
estudiante@equipo:~/practica/entorno$ echo "color: [$color]"
color: []
estudiante@equipo:~/practica/entorno$ bash -c 'echo "color: [$color]"'
color: []
```

- `MENSAJE=hola bash -c '...'`: una asignación delante de un comando vale solo para ese comando.
- `echo "afuera: [$MENSAJE]"`: en tu shell la variable nunca existió.
- `unset color`: borra la variable.
- `echo "color: [$color]"` y el `bash -c`: ni el shell ni sus hijos la ven más.

Note: Poner la asignación delante del comando es la forma más prolija de cambiar algo para una sola ejecución. `unset` borra la variable de tu shell y, por lo tanto, también de lo que lance después.

---

## Un script: comandos guardados en un archivo

Escribir los mismos comandos una y otra vez cansa. Un {{t:script}} es un archivo de texto con comandos, uno por línea, que el shell ejecuta en orden.

```consola
estudiante@equipo:~/practica/entorno$ echo 'echo Hola desde un script' > hola.sh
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
```

- `echo ... > hola.sh` y `echo ... >> hola.sh`: arman el archivo, una línea cada vez.
- `cat hola.sh`: muestra el contenido: dos comandos.
- `./hola.sh`: falla con «Permission denied»: falta el permiso `x`, como en el subtema anterior.
- `chmod u+x hola.sh` y otra vez `./hola.sh`: ahora ejecuta las dos líneas, en orden.

Note: No hace falta un editor para armar archivos cortos: con `echo` y `>>` alcanza, y es lo que usamos acá. Un script puede llevar cualquier comando que ya conozcas, incluidas las tuberías y las redirecciones. Los archivos de script suelen llevar la extensión `.sh`.

---

## La primera línea: #!/bin/bash y los comentarios

La primera línea de un script suele ser el {{t:shebang}}: `#!` seguido de la ruta del programa que debe ejecutarlo, como `#!/bin/bash`.

```consola
estudiante@equipo:~/practica/entorno$ echo '#!/bin/bash' > saludo.sh
estudiante@equipo:~/practica/entorno$ echo '# Muestra un saludo' >> saludo.sh
estudiante@equipo:~/practica/entorno$ echo 'echo Hola, soy un script' >> saludo.sh
estudiante@equipo:~/practica/entorno$ cat saludo.sh
#!/bin/bash
# Muestra un saludo
echo Hola, soy un script
estudiante@equipo:~/practica/entorno$ chmod u+x saludo.sh
estudiante@equipo:~/practica/entorno$ ./saludo.sh
Hola, soy un script
```

- `echo '#!/bin/bash' > saludo.sh`: comillas simples, para que el texto quede tal cual.
- `echo '# Muestra un saludo' >> saludo.sh`: una línea que empieza con `#` es un comentario: el shell la ignora.
- `echo 'echo Hola, soy un script' >> saludo.sh`: el comando.
- `chmod u+x saludo.sh` y `./saludo.sh`: lo ejecuta.

Note: El script anterior también corrió sin shebang: lo ejecutó el propio bash. Pero el shebang dice con qué programa tiene que correr el archivo, así que el resultado no depende de quién lo lance: ponelo siempre. Los comentarios sirven para explicar por qué hacés algo, no qué hace cada línea.

---

## El script es un proceso aparte

Un script corre como proceso hijo del shell que lo lanza. Eso tiene dos consecuencias: lo que cambia adentro no afecta a tu terminal, y el script devuelve un código de salida, como cualquier comando.

```consola
estudiante@equipo:~/practica/entorno$ echo '#!/bin/bash' > cambia.sh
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
```

- `cambia.sh` guarda `nombre=Script`, lo muestra y termina con `exit 3`.
- `nombre=Terminal`: una variable de tu shell con el mismo nombre.
- `./cambia.sh`: adentro vale `Script`.
- `echo $?`: muestra 3, el número que le pusimos a `exit`.
- `echo "afuera: $nombre"`: en tu shell sigue valiendo `Terminal`.

Note: `exit` seguido de un número termina el script con ese código de salida; sin él, el código es el del último comando que corrió. Lo que ves acá es la misma regla del hijo que no cambia al padre, ahora con un archivo.

---

## Pasarle datos a un script

Un script recibe los argumentos que escribís después de su nombre. Adentro, `$1` es el primero, `$2` el segundo, y `$#` dice cuántos son.

```consola
estudiante@equipo:~/practica/entorno$ echo '#!/bin/bash' > args.sh
estudiante@equipo:~/practica/entorno$ echo 'echo "Primero: [$1]"' >> args.sh
estudiante@equipo:~/practica/entorno$ echo 'echo "Cantidad: $#"' >> args.sh
estudiante@equipo:~/practica/entorno$ chmod u+x args.sh
estudiante@equipo:~/practica/entorno$ ./args.sh uno dos tres
Primero: [uno]
Cantidad: 3
estudiante@equipo:~/practica/entorno$ ./args.sh
Primero: []
Cantidad: 0
```

- `./args.sh uno dos tres`: `$1` vale `uno` y `$#` vale 3.
- `./args.sh` sin nada: `$1` está vacío y `$#` vale 0.

Note: Los corchetes alrededor de `$1` hacen visible que está vacío. Un script que usa `$1` sin comprobar si llegó puede fallar o hacer algo inesperado: por eso en las próximas diapositivas aprendés a preguntar antes de actuar.

---

## Decidir: if usa códigos de salida

Un {{t:condicional}} hace que el shell ejecute ciertos comandos solo si se cumple una condición. En el shell, `if` ejecuta un comando y mira su código de salida: si es 0, sigue con lo que va después de `then`.

```consola
estudiante@equipo:~/practica/entorno$ if true; then echo "se cumple"; fi
se cumple
estudiante@equipo:~/practica/entorno$ if false; then echo "no se imprime"; fi
estudiante@equipo:~/practica/entorno$ if ls hola.sh > /dev/null; then echo "hola.sh existe"; fi
hola.sh existe
```

- `if true; then echo "se cumple"; fi`: `true` es un comando que siempre termina con 0. Se ejecuta el `echo`.
- `if false; then ...; fi`: `false` siempre termina con 1. No pasa nada.
- `if ls hola.sh > /dev/null; then ...; fi`: `ls` termina con 0 si el archivo existe.

Note: La forma es `if comando; then comandos; fi`. El `fi` cierra el `if`. Es el código de salida del subtema 3, ahora usado para decidir: el mismo 0 de «salió bien» es el «sí» del condicional.

---

## Preguntar con [ ]: archivos y carpetas

Casi siempre se pregunta con `[ ... ]`, un comando que termina con 0 si lo que hay adentro es verdad y con 1 si no. Los espacios son obligatorios:

```consola
estudiante@equipo:~/practica/entorno$ [ -f hola.sh ]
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
```

- `[ -f hola.sh ]`: ¿es un archivo común? Sí: 0.
- `[ -f noexiste ]`: no existe: 1.
- `[ -d . ]`: ¿es una carpeta? `.` es la carpeta actual: 0.
- `[ -s uno.txt ]`: ¿existe y no está vacío? El archivo está vacío: 1.
- Dentro de un `if`: `if [ -f hola.sh ]; then ...; fi`.

Note: `[` es un comando (hay otro equivalente, `test`), y el `]` del final es parte de la sintaxis. Por eso `[-f hola.sh]` pegado falla: el shell buscaría un comando llamado `[-f`. Después de `[` y antes de `]` va siempre un espacio.

---

## Comparar textos y números

Para comparar textos se usan `=` y `!=`; para números, `-eq` (igual), `-ne` (distinto), `-lt` (menor), `-gt` (mayor), `-le` (menor o igual) y `-ge` (mayor o igual):

```consola
estudiante@equipo:~/practica/entorno$ a=5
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
```

- `[ "$a" -gt 3 ]`: 5 es mayor que 3: 0.
- `[ "$a" -eq 7 ]`: 5 no es 7: 1.
- `[ "$nombre" = "Ana" ]`: el texto coincide: 0.
- `[ "$nombre" != "Ana" ]`: ¿es distinto de «Ana»? No: 1.

Note: Las comillas dobles alrededor de la variable son importantes: si la variable está vacía, sin comillas la comparación se rompe porque queda sin valor. Los operadores con letras son para números; `=` y `!=` son para textos. Mezclarlos da resultados raros.

---

## if y else dentro de un script

Un script puede decidir qué hacer con lo que recibe. Este chequea si existe el archivo que se le pasa:

```consola
estudiante@equipo:~/practica/entorno$ echo '#!/bin/bash' > chequeo.sh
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
```

- Las seis primeras `echo` arman el archivo, con `if`, `else` y `fi` en líneas separadas.
- `cat chequeo.sh`: el contenido tal como quedó.
- `./chequeo.sh hola.sh`: el archivo existe, el `if` se cumple.
- `./chequeo.sh nada.txt`: no existe: se ejecuta lo que sigue al `else`.

Note: `else` marca qué hacer si la condición no se cumple. Los dos espacios de adelante en las líneas de adentro son solo para leer mejor; el shell los ignora. Probalo con más nombres de archivo, existentes y no.

---

## Encadenar con && y ||

Dos operadores unen comandos según el código de salida. `a && b` ejecuta `b` solo si `a` terminó con 0. `a || b` ejecuta `b` solo si `a` terminó con un código distinto de 0.

```consola
estudiante@equipo:~/practica/entorno$ [ -f hola.sh ] && echo "hola.sh existe"
hola.sh existe
estudiante@equipo:~/practica/entorno$ [ -f nada.txt ] && echo "nada.txt existe"
estudiante@equipo:~/practica/entorno$ echo $?
1
estudiante@equipo:~/practica/entorno$ [ -f nada.txt ] || echo "nada.txt no existe"
nada.txt no existe
estudiante@equipo:~/practica/entorno$ [ -d datos ] || mkdir datos
estudiante@equipo:~/practica/entorno$ [ -d datos ] && echo "datos existe"
datos existe
```

- `[ -f hola.sh ] && echo ...`: `hola.sh` existe, el código es 0 y el `echo` corre.
- `[ -f nada.txt ] && echo ...`: no existe, el código es 1 y el `echo` no corre. `echo $?` muestra ese 1.
- `[ -f nada.txt ] || echo ...`: falló, así que el `echo` de después sí corre.
- `[ -d datos ] || mkdir datos`: crea la carpeta solo si no estaba. El segundo comando confirma que existe.

Note: Es una forma corta de un `if` con un solo comando adentro; sirve para líneas sueltas en la terminal y en scripts. El código de salida de toda la cadena es el del último comando que se ejecutó. Cuando hay que hacer varias cosas o tomar dos caminos, el `if` con `else` se lee mejor.

---

## Repetir: for

Un {{t:bucle}} repite comandos. `for variable in lista; do comandos; done` ejecuta los comandos una vez por cada elemento de la lista, y en cada vuelta la variable vale ese elemento:

```consola
estudiante@equipo:~/practica/entorno$ for n in 1 2 3; do echo "vuelta $n"; done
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
```

- `for n in 1 2 3; do ...; done`: tres vueltas, con `n` valiendo 1, 2 y 3.
- `{1..3}`: el shell genera los números del 1 al 3.
- `for color in rojo verde azul; ...`: la lista puede ser cualquier palabra.

Note: La lista es finita, así que el bucle siempre termina. En este portal usamos solo `for` y nunca repeticiones sin fin: un bucle que no termina te deja la terminal ocupada hasta que apretes Ctrl-C.

---

## for sobre archivos

La lista también puede salir de un comodín, que el shell reemplaza por los nombres que coinciden:

```consola
estudiante@equipo:~/practica/entorno$ echo hola > uno.txt
estudiante@equipo:~/practica/entorno$ for f in *.txt; do echo "$f"; done
dos.txt
uno.txt
estudiante@equipo:~/practica/entorno$ for f in *.zip; do echo "$f"; done
*.zip
estudiante@equipo:~/practica/entorno$ for f in *.txt; do echo "$f: $(wc -l < "$f") líneas"; done
dos.txt: 0 líneas
uno.txt: 1 líneas
```

- `echo hola > uno.txt`: ahora `uno.txt` tiene una línea.
- `for f in *.txt; do echo "$f"; done`: una vuelta por cada archivo `.txt`, en orden alfabético.
- `for f in *.zip; ...`: no hay ninguno y el shell deja el patrón escrito: `*.zip` es lo que recibe la variable.
- El último: `$(wc -l < "$f")` cuenta las líneas de cada archivo.

Note: Cuando un comodín no coincide con nada, el shell no avisa: la variable recibe el patrón tal cual. Por eso, en un script con `for` sobre comodines, conviene comprobar con `[ -f "$f" ]` que el elemento sea un archivo real antes de usarlo.

---

## Ejemplo guiado: revisar archivos

Juntá todo: un script con `for`, `if` y variables que revisa cada archivo de texto de la carpeta y dice si está vacío. Solo lee: no cambia ningún archivo.

```consola
estudiante@equipo:~/practica/entorno$ echo '#!/bin/bash' > revisar.sh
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
```

- Las ocho `echo` arman el script, con el `if` dentro del `for`.
- `chmod u+x revisar.sh`: le da permiso.
- `./revisar.sh`: para cada `.txt` pregunta con `[ -s ... ]` si tiene contenido y dice una cosa u otra.

Note: Mirá cómo se anidan las partes: el `if` está adentro del `for`, y cada uno cierra con su propia palabra (`fi` y `done`). Para pensar un script, escribí primero con palabras qué querés que haga, y después traducí cada frase a un comando que ya conocés.

---

## Lectura

Antes de las consignas, leé las fuentes. Son gratuitas y están en inglés:

- {{ref:tlcl-entorno}}
- {{ref:tlcl-scripts}}
- {{ref:tlcl-if}}
- {{ref:tlcl-for}}
- {{ref:ms-shell}}
- {{ref:ms-entorno}}

Note: El libro explica más que esta presentación: no te frenes en lo que ya practicaste. Todo lo que muestren con archivos de inicio del shell (`.bashrc`), carpetas como `~/bin`, editores de texto o programas que consumen mucho procesador: leelo, pero no lo ejecutes; no se usa en este portal.

---

## Cuándo conviene un script y cuándo no

| Situación | Qué conviene |
|---|---|
| Un comando que usás una vez | Escribirlo en la terminal |
| Una secuencia que repetís | Un script, con shebang y permiso de ejecución |
| Un valor que usás varias veces en una sesión | Una variable, con comillas al usarla |
| Un valor que otro programa tiene que recibir | `export`, o asignarlo delante de ese comando |
| Algo que querés que dure entre sesiones | No va en una variable: guardalo en un archivo |

> [!OJO]
> Existen archivos de inicio del shell, como `.bashrc`, que dejan variables fijas en cada terminal nueva. Un error ahí afecta a toda tu terminal, así que en este portal no se tocan. Y probá un script nuevo primero con comandos que solo leen (`ls`, `cat`, `echo`) antes de ponerle uno que cambie archivos.

Note: Un script crece de a poco: empezá con dos líneas que funcionen, ejecutalo, agregá una, ejecutalo otra vez. Si algo falla, sabés cuál fue el último cambio. Y poné nombres de variable que se entiendan: `cantidad` dice más que `c`.

---

## Errores frecuentes: variables

Tres tropiezos típicos con las variables:

```consola
estudiante@equipo:~/practica/entorno$ animal = gato
bash: animal: command not found
estudiante@equipo:~/practica/entorno$ nombre=Ana Pérez
bash: Pérez: command not found
estudiante@equipo:~/practica/entorno$ echo "[$noexiste]"
[]
estudiante@equipo:~/practica/entorno$ echo $?
0
```

- `animal = gato`: con espacios, el shell busca un comando llamado `animal`.
- `nombre=Ana Pérez`: sin comillas, el shell ejecuta `Pérez` con `nombre=Ana` solo para ese comando.
- `echo "[$noexiste]"`: una variable que no existe da vacío, sin error y con código 0.

Note: El tercer caso es el más traicionero: un error de tipeo en el nombre no avisa, y el resultado sale vacío. Si ves un vacío donde esperabas un valor, revisá el nombre con `echo` o con `printenv`. Los dos primeros mensajes son del shell: dicen qué «comando» no encontró.

---

## Errores frecuentes: scripts y corchetes

Cinco errores que se ven mucho al empezar:

```consola
estudiante@equipo:~/practica/entorno$ echo 'echo hola' > nuevo.sh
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
```

- `./nuevo.sh` sin permiso: «Permission denied». Falta `chmod u+x`.
- `hola.sh` sin `./`: el shell lo busca en `PATH` y no lo encuentra.
- `[-f hola.sh]` pegado: el shell busca un comando llamado `[-f`.
- `[ -f hola.sh` sin el `]` final: «missing `]'».
- `[ $vacia = x ]` con la variable vacía: «unary operator expected».

Note: Los mensajes de bash son claros: leelos de izquierda a derecha, primero el nombre del programa o de la línea, después el problema. El último se evita con las comillas dobles: `[ "$vacia" = x ]`. El texto exacto puede variar un poco con la versión del shell.

---

## Consignas

Se hacen en tu Ubuntu, en una carpeta propia dentro de tu carpeta de práctica, con archivos que creás vos en cada consigna.

1. Predecir qué muestran una serie de variables, comillas y `export`.
2. Provocar tres errores de variables y de scripts y diagnosticarlos.
3. Explicar con ejemplos propios la diferencia entre una variable y una variable de entorno, y entre comillas simples y dobles.
4. Implementar un script que reciba el nombre de una carpeta, compruebe que existe y cuente sus archivos.
5. Predecir lo que muestra un script con `for` y `if`, y compararlo con la ejecución.

Note: Cada consigna dice qué entregar. Todo se hace en archivos tuyos, con comandos que solo leen o que escriben dentro de tu carpeta de práctica: nunca archivos de inicio del shell, nunca `sudo`, nunca repeticiones sin fin. Si algo sale distinto a lo esperado, anotá qué esperabas y qué pasó: esa diferencia es lo que más enseña.

---

## Cierre

Hoy guardaste valores con nombre, distinguiste lo que ve tu shell de lo que reciben los programas, escribiste scripts y los hiciste decidir y repetir.

- `nombre=valor` crea una variable; `$nombre` la usa; con comillas dobles se protege el valor.
- `export` la convierte en variable de entorno; un proceso hijo recibe una copia y no puede cambiar la de su padre.
- Un script es un archivo con comandos, con shebang, permiso `x` y `./` para ejecutarlo; recibe argumentos en `$1`, `$2` y `$#`.
- `if [ ... ]; then ...; fi` decide con el código de salida; `for x in lista; do ...; done` repite una vez por elemento.

Note: Con esto cerrás la unidad de la terminal: ya podés moverte, combinar programas, controlar procesos y automatizar. Antes de seguir, comprobá que podés escribir un script de tres líneas, darle permiso y ejecutarlo sin mirar esta presentación.
