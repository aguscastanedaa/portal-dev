# Moverte por tu computadora escribiendo

Al terminar vas a poder:

- saber en qué carpeta estás;
- mirar qué hay y moverte a otra, escribiendo órdenes;
- pedir ayuda cuando no recuerdes cómo.

Todo lo que hacés acá es de mirar: no se cambia ningún archivo.

Note: **Por qué importa:** es la forma de trabajo de las etapas siguientes y la que usa la documentación que vas a leer.

**Qué necesitás saber:** usar carpetas y archivos, haber trabajado con un editor y haber hecho un commit desde él. No hace falta saber programar.

**Tiempo previsto:** unos 75 minutos entre presentación, lectura y consignas.

---

## Un botón y una frase

En tu editor hacés un commit apretando un botón. Eso es una {{t:interfaz-grafica}}.

También podés pedir cosas escribiendo una orden con palabras: un {{t:comando}}.

Note: Pensá en el botón de commit y en los enlaces de una web. Con botones elegís entre lo que alguien dibujó en la pantalla.

Escribiendo podés:

- pedir cosas que no tienen botón;
- repetirlas tal cual;
- copiarlas para pedir ayuda.

---

## Dónde vas a practicar: Ubuntu dentro de Windows

Vas a practicar en {{t:ubuntu}}. Es una versión de Linux.

{{t:wsl}} es la parte de Windows que permite usarlo sin reiniciar la computadora.

Note: Abrí Ubuntu desde el menú Inicio de Windows. *(Este paso todavía no se probó en esta computadora.)*

Seguís desarrollando en Windows: Ubuntu es tu lugar de práctica. Las carpetas de Ubuntu son otras que las de Windows.

Lo que se escribe en esta presentación es para la ventana de Ubuntu, no para PowerShell.

---

## La terminal

La ventana que se abre es una {{t:terminal}}. Ahí escribís un {{t:comando}}, apretás `Enter` y leés la respuesta debajo.

```bash
echo Hola
```

- `echo`: «mostrá este texto».
- `Hola`: el texto a mostrar.

```salida
Hola
```

Note: El texto que ya aparece a la izquierda del cursor se explica más adelante. Por ahora, ignoralo.

La flecha hacia arriba recupera el comando anterior.

En la terminal, copiar y pegar suele usar otras teclas: `Ctrl+Shift+C` y `Ctrl+Shift+V`.

El panel de terminal de tu editor es otra ventana del mismo tipo. Según cómo esté configurado, puede no abrir Ubuntu.

*(Las teclas para copiar y pegar y el panel del editor todavía no se probaron en esta computadora.)*

---

## El shell: quien interpreta lo que escribís

La {{t:terminal}} muestra texto. El programa que lee tu {{t:comando}} y lo hace cumplir es el {{t:shell}}. En Ubuntu se llama bash.

```bash
asdfg
```

- `asdfg`: una orden que no existe, escrita a propósito.

```salida
asdfg: command not found
```

Note: Leé el error: `command not found` quiere decir «no se encontró la orden». Quien responde es el shell: no conoce nada con ese nombre. No se rompió nada.

**Modelo mental:** la terminal es la ventana; el shell, quien contesta adentro.

En Windows podés tener PowerShell, que es otro shell, y Git Bash, que también es bash pero no está dentro de Ubuntu.

---

## Comando y argumentos

La primera palabra dice qué hacer. Cada dato que viene después es un {{t:argumento}}: con qué hacerlo. Los espacios separan.

```bash
echo Hola mundo
```

- `echo`: «mostrá este texto».
- `Hola` y `mundo`: dos argumentos.

```salida
Hola mundo
```

```bash
echo Hola      mundo
```

- Los espacios de más no cambian nada: siguen siendo dos argumentos.

```salida
Hola mundo
```

Note: Entre comillas, el {{t:shell}} trata todo como un solo argumento y respeta los espacios.

```bash
echo "Hola      mundo"
```

- `"Hola      mundo"`: un solo argumento, con sus espacios.

```salida
Hola      mundo
```

**Para llevarte:** un espacio nunca es decorativo en un comando. Vuelve en «Errores: los espacios».

---

## Siempre estás parado en una carpeta

En la {{t:terminal}}, cada carpeta se llama {{t:directorio}}.

El {{t:shell}} siempre está «parado» en uno: el {{t:directorio-de-trabajo}}.

Note: En el explorador de archivos siempre estás mirando alguna carpeta, y tu editor trabaja sobre la carpeta que abriste.

Acá pasa lo mismo, pero no hay una ventana que lo dibuje: lo tenés que preguntar.

Los comandos actúan sobre ese lugar si no les decís otro.

---

## ¿Dónde estoy? `pwd` y la ruta

`pwd` muestra dónde estás como una {{t:ruta}}: la lista de directorios para llegar, separados por `/`.

La primera `/` es el {{t:directorio-raiz}}, del que cuelga todo.

```bash
pwd
```

- `pwd`: «mostrame el {{t:directorio-de-trabajo}}».

```salida
/home/estudiante
```

El último nombre es tu usuario de Ubuntu. Acá se muestra `estudiante` como ejemplo: el tuyo va a ser otro.

Note: `/home/estudiante` se lee de izquierda a derecha: raíz, adentro `home`, adentro `estudiante`.

**Modelo mental:** un árbol con una sola raíz.

En Windows las rutas suelen empezar con una letra, como `C:`, y usan `\`. En Linux no hay letras de unidad y se usa `/`.

---

## Mirar qué hay: `ls`

`ls` lista lo que hay en un {{t:directorio}}. Sin {{t:argumento}}, en el {{t:directorio-de-trabajo}}; con una {{t:ruta}}, en ese lugar.

```bash
ls /
```

- `ls`: «listá».
- `/`: el {{t:directorio-raiz}}.

```salida
bin   dev  home  lib    lost+found  mnt  proc  run   snap  sys  usr
boot  etc  init  lib64  media       opt  root  sbin  srv   tmp  var
```

La lista exacta depende de la instalación, y las columnas, del ancho de la ventana.

Note: Mirar no cambia nada: podés listar cualquier lugar sin moverte.

No hace falta saber para qué sirve cada nombre de la raíz. Ubicá `home`, `usr` y `mnt`, que vuelven a aparecer.

Los colores ayudan a distinguir tipos de elementos.

---

## Moverte: `cd` con una ruta absoluta

`cd` cambia el {{t:directorio-de-trabajo}}.

Una {{t:ruta}} que empieza con `/` es una {{t:ruta-absoluta}}: dice el camino completo desde la raíz y sirve estés donde estés.

```bash
cd /usr
```

- `cd`: «andá a».
- `/usr`: desde la raíz, el directorio `usr`. No muestra nada.

```bash
pwd
```

- Confirmá dónde quedaste.

```salida
/usr
```

```bash
ls
```

- Sin argumento: lista donde estás.

```salida
bin  games  include  lib  lib64  libexec  local  sbin  share  src
```

Note: Que `cd` no responda nada es buena señal: en general, sin mensaje no hubo error.

`Tab` completa nombres: escribí `cd /usr/sha` y apretá `Tab`. Si no completa, revisá lo escrito: o puede haber más de una posibilidad.

---

## Rutas relativas: desde donde estás

Una {{t:ruta}} que no empieza con `/` es una {{t:ruta-relativa}}: se cuenta desde el {{t:directorio-de-trabajo}}.

El mismo texto puede funcionar en un lugar y fallar en otro.

```bash
cd share
pwd
```

- `cd share`: estando en `/usr`, «entrá a `share`, que está acá». No muestra nada.
- `pwd`: quedaste en `/usr/share`.

```salida
/usr/share
```

```bash
cd /
cd share
```

- `cd /`: volvé a la raíz. No muestra nada.
- `cd share`: mismo comando, otro punto de partida. En la raíz no hay `share`.

```salida
bash: cd: share: No such file or directory
```

Note: El error dice «no existe ese archivo o directorio».

Antes de repetir el comando, hacete dos preguntas: ¿dónde estoy? (`pwd`) y ¿qué hay acá? (`ls`).

**Analogía:** «la segunda puerta a la izquierda» solo sirve si sabés desde dónde se cuenta.

---

## Subir y quedarte: `..` y `.`

El {{t:directorio-padre}} es el que contiene al actual. `.` es el {{t:directorio}} actual.

Los dos se usan dentro de una {{t:ruta-relativa}}.

```bash
cd /usr/share
cd ..
pwd
```

- `cd /usr/share`: el punto de partida. No muestra nada.
- `cd ..`: subí un nivel. No muestra nada.
- `pwd`: estás en `/usr`.

```salida
/usr
```

```bash
cd ./share
pwd
```

- `cd ./share`: «desde acá (`.`), entrá a `share`». Igual que `cd share`. No muestra nada.
- `pwd`: otra vez en `/usr/share`.

```salida
/usr/share
```

```bash
cd ../lib
pwd
```

- `cd ../lib`: subí un nivel y entrá a `lib`. No muestra nada.
- `pwd`: comprobalo.

```salida
/usr/lib
```

Note: Seguí una ruta de a un tramo: `../lib` es «subir» y después «entrar a `lib`».

En la raíz, `cd ..` no sube más: seguís en `/`.

El `.` casi no se necesita con `cd`. Conviene reconocerlo porque aparece en instrucciones que vas a leer.

---

## Tu casa: `~`

Cada usuario tiene un {{t:directorio-personal}}. `cd` sin argumentos te lleva ahí, y `~` es su abreviatura.

```bash
cd
pwd
```

- `cd`: sin argumento, «andá a mi directorio personal». No muestra nada.
- `pwd`: esa es tu casa.

```salida
/home/estudiante
```

```bash
echo ~
```

- El shell reemplaza `~` por la ruta antes de que `echo` la muestre.

```salida
/home/estudiante
```

Note: `cd ~` hace lo mismo que `cd`.

Guardá acá tus trabajos de práctica. Desde Ubuntu, las carpetas de Windows aparecen bajo `/mnt` (por ejemplo, `/mnt/c`): Microsoft recomienda guardar tus trabajos del lado de Linux y no ahí.

Si abrís Ubuntu desde PowerShell, `wsl ~` te deja en tu casa. *(Todavía no se probó en una ventana de PowerShell.)*

---

## El prompt: el cartel antes del cursor

El texto que el {{t:shell}} muestra cuando espera un {{t:comando}} es el {{t:prompt}}.

En Ubuntu dice quién sos, en qué equipo y en qué {{t:directorio}} estás.

```consola
estudiante@equipo:~$ cd /usr
estudiante@equipo:/usr$ cd
estudiante@equipo:~$
```

- `cd /usr`: mirá cómo cambia el cartel. El final pasa de `~` a `/usr`.
- `cd`: volvé. El final vuelve a ser `~`.

`estudiante` y `equipo` son de ejemplo: en tu máquina van a ser otros.

Note: Se lee por partes: usuario, `@`, nombre del equipo, dos puntos, directorio de trabajo y `$`.

Todo cambia según la máquina, y se puede configurar.

Cuando una guía muestra `$` delante de un comando, el `$` no se escribe: representa al prompt.

---

## Opciones: cambiar cómo responde un comando

Una {{t:opcion}} empieza con `-` y cambia cómo trabaja un {{t:comando}}.

`ls` no muestra un {{t:archivo-oculto}} (su nombre empieza con punto). Con `-a`, sí.

```consola
estudiante@equipo:~$ ls /etc/skel
estudiante@equipo:~$ ls -a /etc/skel
.  ..  .bash_logout  .bashrc  .profile
```

- `ls /etc/skel`: listá lo que se ve en `/etc/skel`. No muestra nada.
- `-a`: «mostrá todo», incluidos los ocultos.

Note: «No muestra nada» no es lo mismo que «está vacío».

Reconocé `.` y `..` en la lista: son los de la diapositiva sobre subir y quedarte.

Las opciones largas empiezan con `--`:

```consola
estudiante@equipo:~$ ls --all /etc/skel
.  ..  .bash_logout  .bashrc  .profile
```

- `--all`: la forma larga de `-a`.

Cada comando tiene las suyas: no las supongas, buscalas en la ayuda.

---

## Pedir ayuda: `--help`

Muchos comandos explican su uso con la {{t:opcion}} `--help`: es su {{t:ayuda}}.

En la línea de uso, lo que está entre corchetes es optativo, y los puntos suspensivos indican que se puede repetir.

```consola
estudiante@equipo:~$ ls --help
List directory contents.
Ignore files and directories starting with a '.' by default

Usage: ls [OPTION]... [FILE]...
[…]
```

- `--help`: «explicame cómo se usa `ls`».

Son las primeras líneas; la salida completa tiene 171.

Note: No se lee entera: buscá la línea `Usage` y después la opción que te interesa.

`cd` también la tiene (`cd --help`), con palabras que todavía no vimos: alcanza con las primeras líneas.

No todo comando la ofrece: `echo --help` imprime `--help`.

Mirá siempre la ayuda de tu propio sistema. En este Ubuntu, `ls` es el de uutils, y su ayuda puede diferir de la de un libro o una guía.

---

## El manual: `man`

`man` abre el {{t:manual}} de un comando, más extenso que `--help`.

Se avanza con la barra espaciadora y se sale con `q`.

```bash
man ls
```

- `man`: «abrí el manual».
- `ls`: de este comando.

Es una vista interactiva; acá van las primeras líneas.

```salida
LS(1)                       General Commands Manual                       LS(1)

NAME
[…]
```

```bash
man cd
```

- En esta instalación no hay una página para `cd`.

```salida
No manual entry for cd
```

Note: Según la instalación, `man cd` puede mostrar una página distinta o ninguna. En este Ubuntu no hay.

Lo que importa es saber que `cd` es parte del {{t:shell}} y se consulta con `cd --help`.

Si parece que la {{t:terminal}} «se trabó», probablemente estés dentro de `man`: apretá `q`.

Las páginas están en inglés en esta instalación. Practicá leer solo el nombre, la sinopsis y la opción que buscás.

---

## El recorrido completo

Vos escribís en la {{t:terminal}}. El {{t:shell}} lee la línea, la separa en {{t:comando}} y argumentos, y lo hace cumplir en el {{t:directorio-de-trabajo}}. La terminal muestra la respuesta.

**vos** → **terminal** → **shell** → **comando** → **respuesta en la terminal**

Note: Con un ejemplo:

```bash
ls -a /etc/skel
```

- `ls`: el comando, que lista.
- `-a`: la {{t:opcion}}, que incluye los ocultos.
- `/etc/skel`: un {{t:argumento}} con la ruta del lugar que se lista.

```salida
.  ..  .bash_logout  .bashrc  .profile
```

**Algo que ya conocés:** git también se puede usar como comando, y entonces actúa según el directorio de trabajo en el que estés parado.

---

## Ejemplo guiado: ida y vuelta

Antes de cada `pwd`, decí en voz alta qué va a mostrar. Después comparalo.

```bash
cd
cd /usr/share
pwd
```

- `cd`: empezá en tu casa. No muestra nada.
- `cd /usr/share`: salto con una {{t:ruta-absoluta}}. No muestra nada.
- `pwd`: predicción y control.

```salida
/usr/share
```

```bash
cd ../lib
pwd
```

- `cd ../lib`: paso al vecino con una {{t:ruta-relativa}}. No muestra nada.
- `pwd`: predicción y control.

```salida
/usr/lib
```

```bash
cd
pwd
```

- `cd`: vuelta a casa. No muestra nada.
- `pwd`: control final.

```salida
/home/estudiante
```

Note: En cada paso, tres preguntas:

1. ¿Desde dónde parto?
2. ¿La ruta es absoluta o relativa?
3. ¿Dónde voy a quedar?

Si una predicción falla, no sigas: dibujá el árbol (`/`, `usr`, `share`, `lib`, `home`) y marcá tu posición.

---

## Lectura

- {{ref:missing-semester}}
- {{ref:tlcl-cap2}}
- Opcional: {{ref:tlcl-cap1}}

La clase de Missing Semester es de la edición 2026. Las dos fuentes están en inglés.

Note: **Qué buscar al leer:** cómo definen {{t:shell}} y {{t:terminal}}, y cómo explican la {{t:ruta-absoluta}} y la {{t:ruta-relativa}}.

Podés saltear lo que use ideas que acá no se vieron.

No copies los comandos sin predecir antes qué van a mostrar.

El formato del {{t:prompt}} y la ayuda de tu sistema pueden verse distintos que en las fuentes.

---

## Cuándo escribir y cuándo hacer clic

Escribir conviene cuando querés repetir, explicar o seguir una instrucción exacta. La {{t:interfaz-grafica}}, cuando explorás algo visual.

Usá la {{t:ruta-absoluta}} para instrucciones y la {{t:ruta-relativa}} para moverte cerca.

Note: No es una competencia: usás las dos.

Un instructivo con rutas absolutas funciona desde cualquier lugar.

Una ruta relativa es más corta y sigue valiendo si el conjunto de directorios se muda junto, pero depende de dónde estés.

En los dos casos, la decisión se justifica por el punto de partida.

---

## Errores: las mayúsculas

En Linux, `usr` y `Usr` son nombres distintos, y `ls` y `Ls` también. Windows, en cambio, no los distingue.

```consola
estudiante@equipo:~$ cd /Usr
bash: cd: /Usr: No such file or directory
estudiante@equipo:~$ Ls
Ls: command not found
```

- `cd /Usr`: con U mayúscula, ese directorio no existe.
- `Ls`: con L mayúscula, esa orden no existe.

Note: Son dos mensajes distintos: uno habla de un {{t:directorio}} que no está; el otro, de una orden desconocida.

A veces Ubuntu agrega sugerencias de instalar algo:

```consola
estudiante@equipo:~$ Pwd
Command 'Pwd' not found, did you mean:
  command 'pwd' from deb coreutils-from-gnu (0.0.0~ubuntu25)
  command 'pwd' from deb coreutils-from-uutils (0.0.0~ubuntu25)
Try: sudo apt install <deb name>
```

- `Pwd`: con P mayúscula, esa orden no existe.

No instales nada: revisá primero cómo escribiste.

**Hábito:** completar con `Tab` evita estos errores.

---

## Errores: los espacios

El espacio separa. Si falta, el {{t:shell}} lee una sola palabra; si sobra dentro de una {{t:ruta}}, lee dos argumentos.

```consola
estudiante@equipo:~$ cd..
cd..: command not found
estudiante@equipo:~$ cd /usr/ share
bash: cd: too many arguments
```

- `cd..`: sin espacio, busca una orden llamada «cd..».
- `cd /usr/ share`: con un espacio de más, `cd` recibe dos argumentos.

Note: Volvé a la regla de comando y argumentos, y contá las palabras de cada línea.

Hay nombres con espacios (en Windows son comunes), y entonces se usan comillas.

**Método ante cualquier error:** leé el mensaje completo, identificá qué parte nombra y recién después corregí.

---

## Consignas

Son cinco:

1. Predecir un recorrido.
2. Romper y diagnosticar.
3. Explicar el {{t:prompt}}.
4. Armar un recorrido propio.
5. Averiguar una {{t:opcion}} con la ayuda.

Están debajo del visor.

Note: Se resuelven fuera del portal, en Ubuntu, sin crear ni modificar archivos.

Anotá la predicción antes de ejecutar: la comparación es lo que enseña.

Guardá lo que escribiste y lo que respondió el {{t:shell}}.

---

## Cierre

1. La {{t:terminal}} muestra; el {{t:shell}} interpreta.
2. Siempre estás en un {{t:directorio}}.
3. Con `/` al principio, la ruta es absoluta; sin `/`, es relativa.
4. `..`, `.` y `~` acortan caminos.
5. Ante la duda: `pwd`, `ls`, `--help` y `man`.

Note: Sigue «Explorar el sistema, crear, mover y borrar archivos», donde vas a empezar a modificar cosas.

Antes, asegurate de poder decir siempre dónde estás y adónde te lleva una {{t:ruta}}.
