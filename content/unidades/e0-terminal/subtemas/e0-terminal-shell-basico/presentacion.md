# Moverte por tu computadora escribiendo

Hasta ahora usaste botones, menús y ventanas. En este subtema aprendés otra forma de pedirle cosas a la computadora: escribiendo.

Al terminar vas a poder:

- saber en qué carpeta estás;
- mirar qué hay y moverte a otra, escribiendo órdenes;
- pedir ayuda cuando no recuerdes cómo.

Todo lo que hacés acá es de mirar: no se cambia ningún archivo.

Note: **Por qué importa:** es la forma de trabajo de las etapas siguientes y la que usa la documentación que vas a leer. Cuando una guía te pide escribir una línea y ver qué responde la computadora, da por sentado que sabés dónde estás parado y qué significa lo que escribís.

**Qué necesitás saber:** usar carpetas y archivos, haber trabajado con un editor y haber hecho un commit desde él. No hace falta saber programar.

**Tiempo previsto:** unos 100 minutos entre presentación, lectura y consignas.

---

## Un botón y una frase

En tu editor hacés un commit apretando un botón. Eso es una {{t:interfaz-grafica}}: lo que ves y tocás en la pantalla. Es cómoda, pero solo ofrece lo que alguien dibujó de antemano: si no hay un botón para lo que necesitás, no lo podés pedir.

La alternativa es pedir las cosas con palabras. Escribís una orden y la computadora la cumple: un {{t:comando}}. Un comando puede mostrar un texto, decirte dónde estás o llevarte a otra carpeta.

Escribiendo podés:

- pedir cosas que no tienen botón;
- repetir un pedido tal cual, letra por letra;
- copiar lo que escribiste para que otra persona te ayude o para dejarlo en un instructivo.

> [!EJEMPLO]
> Un compañero te pregunta cómo llegar a una carpeta. Con botones, tenés que describir clics y esperar que su pantalla se vea igual que la tuya. Con una línea escrita, se la mandás y la copia.

Note: Pensá en el botón de commit y en los enlaces de una web: con botones elegís entre lo que alguien dibujó en la pantalla, y nada más.

Las dos formas no compiten: seguís usando botones para lo visual. Lo que cambia es que vas a poder pedir también lo que no tiene botón, y dejar escrito exactamente qué pediste.

> [!OJO]
> Escribir exige precisión. Una letra de más o de menos ya es otro pedido. No es un defecto: es lo que permite repetir y compartir un comando sin ambigüedad.

---

## Dónde vas a practicar: Ubuntu dentro de Windows

Vas a practicar en {{t:ubuntu}}. Linux es un sistema operativo, como Windows: el programa que maneja los archivos y los demás programas de la computadora. Ubuntu es una de sus versiones.

{{t:wsl}} es la parte de Windows que permite usar Ubuntu dentro de tu propia computadora, sin reiniciarla.

Seguís desarrollando en Windows. Ubuntu es tu lugar de práctica: lo que se escribe en esta presentación es para su ventana, no para otras ventanas de texto que tengas en Windows. Para abrirla, buscá Ubuntu en el menú Inicio.

> [!OJO]
> Las carpetas de Ubuntu son otras que las de Windows: son dos lugares distintos, con sus propios archivos.

Note: Se abre desde el menú Inicio de Windows: buscá «Ubuntu» y hacé clic. Si tu computadora ya tiene Ubuntu en WSL, no hay que instalar nada para este subtema.

Las dos lecturas de este subtema usan este tipo de ventana de texto, así que lo que practiques acá te sirve para entenderlas. Practicá siempre en la ventana de Ubuntu: es donde los comandos de esta presentación dan los resultados que ves acá.

---

## La terminal

La ventana que se abre es una {{t:terminal}}: un lugar donde se conversa por turnos con la computadora. Escribís un {{t:comando}}, apretás `Enter` y leés la respuesta debajo. Después queda esperando el siguiente.

Es solo texto: no hay botones, ni íconos, ni ventanas que se abran. Todo lo que pasa se ve como líneas que escribís y líneas que te devuelven. Probalo con `echo`, un comando inofensivo que sirve para ver qué recibe: repite en pantalla lo que le des.

```bash
echo Hola
```

- `echo`: «mostrá este texto».
- `Hola`: el texto a mostrar.

```salida
Hola
```

> [!MODELO]
> Pensá en un chat: escribís una línea, la mandás con `Enter`, te contestan, y recién entonces escribís la siguiente.

Note: El texto que ya aparece a la izquierda del cursor se explica más adelante. Por ahora, ignoralo.

La flecha hacia arriba recupera el comando anterior: sirve para repetirlo o corregirlo sin escribirlo de nuevo.

En la terminal de Ubuntu, copiar y pegar usa otras teclas: `Ctrl+Shift+C` y `Ctrl+Shift+V`.

El panel de terminal de tu editor es otra ventana del mismo tipo. Según cómo esté configurado, puede no abrir Ubuntu: si lo que escribís no se comporta como acá, fijate qué terminal abrió.

**Probalo vos:** escribí `echo Hola Ubuntu` y comprobá que muestra `Hola Ubuntu`.

---

## El shell: quien interpreta lo que escribís

La {{t:terminal}} solo muestra texto. Alguien tiene que leer lo que escribiste, entender qué querés y cumplirlo: ese programa es el {{t:shell}}. En Ubuntu se llama bash.

El shell hace de intermediario: vos le hablás a él, y él se ocupa de hacer cumplir lo que pediste y de devolver la respuesta a la terminal. Si no entiende, también te avisa:

```bash
asdfg
```

- `asdfg`: una orden que no existe, escrita a propósito.

```salida
asdfg: command not found
```

> [!MODELO]
> La terminal es la ventana; el shell, quien contesta adentro. Cambiar de ventana no cambia a quien contesta.

Note: Leé el error: `command not found` quiere decir «no se encontró la orden». Quien responde es el shell: no conoce nada con ese nombre. No se rompió nada: un error en la terminal es información, no un daño.

En Windows podés tener PowerShell, que es otro shell, y Git Bash, que también es bash pero no está dentro de Ubuntu. Los tres pueden verse parecidos, y por eso conviene saber en cuál estás: el mismo texto puede dar respuestas distintas.

---

## Comando y argumentos

La primera palabra dice qué hacer. Cada dato que viene después es un {{t:argumento}}: con qué hacerlo. Los espacios separan una palabra de otra.

```bash
echo Hola mundo
```

- `echo`: «mostrá este texto».
- `Hola` y `mundo`: dos argumentos.

```salida
Hola mundo
```

Por eso importa cuántas palabras escribís y cómo las separás: el shell corta la línea en palabras, y la primera es siempre el comando. Los espacios de más no cambian nada: siguen siendo dos argumentos.

```bash
echo Hola      mundo
```

```salida
Hola mundo
```

> [!EJEMPLO]
> `echo uno dos tres` recibe tres argumentos y muestra `uno dos tres`.

Si dos palabras tienen que viajar juntas como un solo dato, hay que avisarlo con comillas: se ven en la explicación ampliada.

Note: Entre comillas, el {{t:shell}} trata todo como un solo argumento y respeta los espacios.

```bash
echo "Hola      mundo"
```

- `"Hola      mundo"`: un solo argumento, con sus espacios.

```salida
Hola      mundo
```

Cada comando decide cuántos argumentos acepta y qué hace con ellos. Más adelante vas a ver comandos que sin argumento hacen una cosa y con uno hacen otra.

**Para llevarte:** un espacio nunca es decorativo en un comando. Vuelve en «Errores: los espacios».

---

## Siempre estás parado en una carpeta

En la {{t:terminal}}, cada carpeta se llama {{t:directorio}}: es el mismo concepto que ya conocés, con otro nombre. Adentro puede haber archivos y otros directorios.

El {{t:shell}} siempre está «parado» en uno: el {{t:directorio-de-trabajo}}. Es el lugar desde el que se interpreta todo lo que escribís mientras no digas otro. Un directorio puede contener a otros, y así sucesivamente, hasta formar un árbol: lo vas a ver en la próxima diapositiva.

> [!MODELO]
> Es como la carpeta que tenés abierta en el explorador de archivos, o la que abriste en tu editor para trabajar. La diferencia es que acá no hay una ventana que la dibuje: la tenés que preguntar.

Note: Un comando que no recibe un lugar actúa sobre el directorio de trabajo. Por eso, antes de pedir algo, conviene saber en cuál estás: el mismo comando da resultados distintos según dónde estés parado. Si un comando no hace lo que esperabas, una de las primeras preguntas es siempre dónde estabas.

Las diapositivas que siguen muestran cómo preguntar dónde estás y cómo cambiar de lugar. Mientras tanto, quedate con la idea: siempre hay un «acá», y es el que usan los comandos.

---

## ¿Dónde estoy? `pwd` y la ruta

`pwd` muestra dónde estás, escrito como una {{t:ruta}}: la lista de directorios para llegar, separados por `/`. Se lee de izquierda a derecha, de lo más general a lo más particular: cada nombre es un directorio dentro del anterior. Es una forma exacta de nombrar un lugar, como la barra de direcciones de un explorador de archivos.

La primera `/` es el {{t:directorio-raiz}}, del que cuelga todo.

```bash
pwd
```

- `pwd`: «mostrame el {{t:directorio-de-trabajo}}».

```salida
/home/estudiante
```

El último nombre es tu usuario de Ubuntu. Acá se muestra `estudiante` como ejemplo: el tuyo va a ser otro.

> [!MODELO]
> Un árbol con una sola raíz. `/home/estudiante` es el camino que baja desde la raíz hasta una rama.

Note: `/home/estudiante` se lee así: la raíz, adentro `home`, adentro `estudiante`. Cada `/` después de un nombre separa un nivel del siguiente.

En Windows las rutas suelen empezar con una letra, como `C:`, y usan `\`. En Linux no hay letras de unidad: todo cuelga de una sola raíz y se usa `/`.

**Probalo vos:** abrí Ubuntu y escribí `pwd`. Compará con la salida de arriba: ¿qué parte cambia?

---

## Mirar qué hay: `ls`

`ls` lista lo que hay en un {{t:directorio}}. Sin {{t:argumento}}, lo hace en el {{t:directorio-de-trabajo}}; con una {{t:ruta}}, en ese lugar. Es lo mismo que abrir una carpeta en el explorador de archivos para ver qué tiene, pero en forma de texto y sin entrar en ella. Por eso es lo primero que se usa para orientarse.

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

> [!OJO]
> `ls` solo mira: no cambia nada. Podés listar cualquier lugar sin miedo a romperlo.

Note: No hace falta saber para qué sirve cada nombre de la raíz. Ubicá tres, que vuelven a aparecer: `home`, que guarda los directorios personales; `usr`, donde vas a practicar; y `mnt`, donde Ubuntu muestra las carpetas de Windows.

Los colores, si tu terminal los muestra, ayudan a distinguir tipos de elementos, pero el texto dice lo mismo sin ellos.

**Probalo vos:** compará el resultado de `ls /` con el de arriba. Si falta o sobra algún nombre, es normal.

---

## Moverte: `cd` con una ruta absoluta

`cd` cambia el {{t:directorio-de-trabajo}}: te mueve a otro lugar. Hasta ahora solo mirabas; con `cd` cambiás dónde estás parado.

Una {{t:ruta}} que empieza con `/` es una {{t:ruta-absoluta}}: dice el camino completo desde la raíz, y por eso sirve estés donde estés: el resultado es siempre el mismo, y es la forma segura de escribir una instrucción para otra persona.

```bash
cd /usr
```

- `cd`: «andá a».
- `/usr`: desde la raíz, el directorio `usr`. No muestra nada.

```bash
pwd
```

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

> [!MODELO]
> Una ruta absoluta es una dirección completa, con calle y número: se entiende desde cualquier esquina.

Note: Que `cd` no responda nada es buena señal: en general, sin mensaje no hubo error. Por eso conviene confirmar con `pwd`: no lo hagas por desconfianza, sino para fijar la costumbre de saber dónde estás.

`Tab` completa nombres: escribí `cd /usr/sha` y apretá `Tab`. Si no completa, revisá lo escrito: o puede haber más de una posibilidad.

**Probalo vos:** `cd /usr`, `pwd` y `ls`. Después `cd /` y `pwd`: ¿dónde quedaste?

---

## Rutas relativas: desde donde estás

Una {{t:ruta}} que no empieza con `/` es una {{t:ruta-relativa}}: se cuenta desde el {{t:directorio-de-trabajo}}. Es más corta que una absoluta, pero depende de dónde estés parado.

Por eso el mismo texto puede funcionar en un lugar y fallar en otro.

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

> [!ERROR]
> Usar una ruta relativa sin fijarte dónde estás. Si el comando falla, el problema muchas veces no es el comando: es el lugar desde el que lo escribiste.

Note: El error dice «no existe ese archivo o directorio». Antes de repetir el comando, hacete dos preguntas: ¿dónde estoy? (`pwd`) y ¿qué hay acá? (`ls`).

La misma idea sirve con `ls`: estando en la raíz, `ls usr` lista `usr`, porque `usr` se cuenta desde `/`. Estando en `/usr`, el mismo comando fallaría.

**Analogía:** «la segunda puerta a la izquierda» solo sirve si sabés desde dónde se cuenta.

---

## Subir y quedarte: `..` y `.`

El {{t:directorio-padre}} es el que contiene al actual, y su nombre en una ruta es `..`. El {{t:directorio}} actual se escribe `.`.

Los dos se usan dentro de una {{t:ruta-relativa}}, y sirven con cualquier comando que reciba un lugar. Como analogía: subir con `..` se parece al botón «subir un nivel» que tienen muchos exploradores de archivos.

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

```salida
/usr/share
```

```bash
cd ../lib
pwd
```

- `cd ../lib`: subí un nivel y entrá a `lib`. No muestra nada.

```salida
/usr/lib
```

Note: Seguí una ruta de a un tramo: `../lib` es «subir» y después «entrar a `lib`».

Se puede subir más de un nivel: desde `/usr/share`, `cd ../..` te deja en `/`. Y `..` también vale para mirar: desde ahí, `ls ..` lista lo que hay en `/usr`.

En la raíz, `cd ..` no sube más: seguís en `/`. El `.` casi no se necesita con `cd`: conviene reconocerlo porque aparece en instrucciones que vas a leer.

**Probalo vos:** `cd /usr/share`, `cd ../..` y `pwd`.

---

## Tu casa: `~`

Cada usuario tiene un {{t:directorio-personal}}: el lugar de Ubuntu que es tuyo, donde se guardan tus cosas. `cd` sin argumentos te lleva ahí, y `~` es su abreviatura. Es el lugar al que siempre podés volver con `cd`. Escribir `~` es más corto que la ruta completa, y funciona igual aunque tu usuario se llame distinto.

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

> [!MODELO]
> Es el «inicio» de tu usuario: así como en Windows tenés una carpeta de usuario, en Ubuntu tenés la tuya.

Note: `cd ~` hace lo mismo que `cd`: son dos formas de pedir lo mismo.

Guardá acá tus trabajos de práctica. Desde Ubuntu, las carpetas de Windows aparecen bajo `/mnt` (por ejemplo, `/mnt/c`): Microsoft recomienda guardar tus trabajos del lado de Linux y no ahí.

Si abrís Ubuntu desde PowerShell, `wsl ~` te deja en tu casa.

---

## El prompt: el cartel antes del cursor

El texto que el {{t:shell}} muestra cuando espera un {{t:comando}} es el {{t:prompt}}. Te dice quién sos, en qué equipo y en qué {{t:directorio}} estás, así que no hace falta escribir `pwd` a cada rato: mirás el prompt y ya sabés dónde estás parado.

```consola
estudiante@equipo:~$ cd /usr
estudiante@equipo:/usr$ cd
estudiante@equipo:~$
```

- `cd /usr`: mirá cómo cambia el cartel. El final pasa de `~` a `/usr`.
- `cd`: volvé. El final vuelve a ser `~`.

`estudiante` y `equipo` son de ejemplo: en tu máquina van a ser otros.

> [!MODELO]
> El prompt es el cartel «usted está aquí» de un mapa: te dice dónde estás parado cada vez que el shell espera.

Note: Se lee por partes: usuario, `@`, nombre del equipo, dos puntos, directorio de trabajo y `$`.

Todo cambia según la máquina, y se puede configurar: el tuyo puede verse más corto o más largo. Cuando una guía muestra `$` delante de un comando, el `$` no se escribe: representa al prompt.

**Probalo vos:** mirá tu prompt ahora y después de un `cd /usr`. ¿Qué parte cambió y cuál no?

---

## Opciones: cambiar cómo responde un comando

Una {{t:opcion}} empieza con `-` y cambia cómo trabaja un {{t:comando}}. Sin ella, el comando hace lo habitual; con ella, lo hace de otra manera. Es como una casilla o un menú de una ventana: la tarea es la misma, pero elegís cómo se hace.

`ls` no muestra un {{t:archivo-oculto}}: uno cuyo nombre empieza con punto. Con la opción `-a`, sí. Suelen guardar configuración, y por eso no estorban en la lista común.

```consola
estudiante@equipo:~$ ls /etc/skel
estudiante@equipo:~$ ls -a /etc/skel
.  ..  .bash_logout  .bashrc  .profile
```

- `ls /etc/skel`: listá lo que se ve en `/etc/skel`. No muestra nada.
- `-a`: «mostrá todo», incluidos los ocultos.

> [!OJO]
> «No muestra nada» no es lo mismo que «está vacío»: puede haber archivos ocultos.

Note: Reconocé `.` y `..` en la lista: son los de la diapositiva sobre subir y quedarte. Aparecen porque `-a` muestra todo, y esos dos nombres existen en cada directorio.

Las opciones largas empiezan con `--`:

```consola
estudiante@equipo:~$ ls --all /etc/skel
.  ..  .bash_logout  .bashrc  .profile
```

- `--all`: la forma larga de `-a`.

Cada comando tiene las suyas: no las supongas, buscalas en la ayuda. Una opción que sirve en un comando puede no existir en otro, o hacer algo distinto.

---

## Pedir ayuda: `--help`

Muchos comandos explican su uso con la {{t:opcion}} `--help`: es su {{t:ayuda}}. No hace falta memorizar un comando: alcanza con saber cómo preguntarle. La respuesta resume para qué sirve y qué opciones tiene.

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

> [!MODELO]
> `Usage: ls [OPTION]... [FILE]...` se lee: `ls`, opcionalmente alguna opción (y se pueden poner varias), y opcionalmente algún lugar (y se pueden poner varios).

Note: No se lee entera: buscá la línea `Usage` y después la opción que te interesa.

`cd` también la tiene (`cd --help`), con palabras que todavía no vimos: alcanza con las primeras líneas. No todo comando la ofrece: `echo --help` imprime `--help`.

Mirá siempre la ayuda de tu propio sistema. En este Ubuntu, `ls` es el de uutils, y su ayuda puede diferir de la de un libro o una guía.

---

## El manual: `man`

`man` abre el {{t:manual}} de un comando, más extenso que `--help`. Está pensado para consultar: explica qué hace el comando y cada una de sus opciones.

Se avanza con la barra espaciadora y se sale con `q`. Cuando `--help` te queda corta, el manual es el paso siguiente.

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

> [!OJO]
> Si la terminal parece «trabada» después de abrir un manual, probablemente sigas adentro: apretá `q`.

Note: Según la instalación, `man cd` puede mostrar una página distinta o ninguna. En este Ubuntu no hay.

Lo que importa es saber que `cd` es parte del {{t:shell}} y se consulta con `cd --help`.

Las páginas están en inglés en esta instalación. Practicá leer solo el nombre, la sinopsis y la opción que buscás: no hace falta entender todo para sacar lo que necesitás.

---

## El recorrido completo

Vos escribís en la {{t:terminal}}. El {{t:shell}} lee la línea, la separa en {{t:comando}} y argumentos, y lo hace cumplir en el {{t:directorio-de-trabajo}}. La terminal muestra la respuesta.

**vos** → **terminal** → **shell** → **comando** → **respuesta en la terminal**

Con todo lo que viste, ya podés leer cualquier línea que mire un lugar: se lee de izquierda a derecha: primero qué hacer, después cómo (las opciones) y por último sobre qué (el lugar o el dato).

> [!MODELO]
> Es el mismo recorrido de siempre, solo que ahora ves cada paso: quien escribe, quien interpreta y quien actúa.

Cada pieza tiene su error típico: si escribiste mal, el shell no entiende; si estás en otro lugar, la ruta no existe; si falta un espacio, las palabras se pegan.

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

Si algo falla, el recorrido te dice dónde mirar: ¿lo escribí bien?, ¿el shell lo entendió?, ¿estoy en el lugar que creo?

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

```bash
cd ../lib
pwd
```

- `cd ../lib`: paso al vecino con una {{t:ruta-relativa}}. No muestra nada.
- `pwd`: predicción y control.

```bash
cd
pwd
```

- `cd`: vuelta a casa. No muestra nada.
- `pwd`: control final.

Note: Las salidas, para comparar con tus predicciones:

```salida
/usr/share
```

```salida
/usr/lib
```

```salida
/home/estudiante
```

En cada paso, tres preguntas:

1. ¿Desde dónde parto?
2. ¿La ruta es absoluta o relativa?
3. ¿Dónde voy a quedar?

Si una predicción falla, no sigas: dibujá el árbol (`/`, `usr`, `share`, `lib`, `home`) y marcá tu posición. Predecir antes de mirar es lo que entrena el modelo mental.

---

## Lectura

- {{ref:missing-semester}}
- {{ref:tlcl-cap2}}
- Opcional: {{ref:tlcl-cap1}}

La clase de Missing Semester es de la edición 2026. Las dos fuentes están en inglés.

Note: **Qué buscar al leer:** cómo definen {{t:shell}} y {{t:terminal}}, y cómo explican la {{t:ruta-absoluta}} y la {{t:ruta-relativa}}.

Podés saltear lo que use ideas que acá no se vieron. No copies los comandos sin predecir antes qué van a mostrar.

El formato del {{t:prompt}} y la ayuda de tu sistema pueden verse distintos que en las fuentes. Si algo no coincide con lo que ves en tu pantalla, puede ser la versión: no un error tuyo.

---

## Cuándo escribir y cuándo hacer clic

Escribir conviene cuando querés repetir, explicar o seguir una instrucción exacta. La {{t:interfaz-grafica}} conviene cuando explorás algo visual, como mirar una imagen o recorrer muchas carpetas sin saber qué buscás.

Ninguna de las dos formas es mejor: cada una sirve para una tarea. Usá la {{t:ruta-absoluta}} para instrucciones: funciona desde cualquier lugar. Usá la {{t:ruta-relativa}} para moverte cerca: es más corta, pero depende de dónde estés. Si dudás, preguntate dos cosas: ¿alguien más va a repetir esto? y ¿estoy cerca del lugar al que voy?

> [!EJEMPLO]
> Para un instructivo que otra persona va a seguir, escribís `cd /usr/share`. Para ir de `/usr/share` a su vecino `lib`, te alcanza con `cd ../lib`.

Note: No es una competencia: usás las dos. Un instructivo con rutas absolutas funciona desde cualquier lugar. Una ruta relativa es más corta y sigue valiendo si un conjunto de directorios se muda junto, pero depende de dónde estés.

En los dos casos, la decisión se justifica por el punto de partida: pregúntate siempre «¿desde dónde se cuenta esto?».

---

## Errores: las mayúsculas

En Linux, `usr` y `Usr` son nombres distintos, y `ls` y `Ls` también. Windows, en cambio, no los distingue: por eso este error sorprende a quien viene de ahí. Lo mismo vale para los nombres de directorios: `Usr` y `usr` serían dos cosas distintas.

```consola
estudiante@equipo:~$ cd /Usr
bash: cd: /Usr: No such file or directory
estudiante@equipo:~$ Ls
Ls: command not found
```

- `cd /Usr`: con U mayúscula, ese directorio no existe.
- `Ls`: con L mayúscula, esa orden no existe.

> [!ERROR]
> Escribir un nombre con otra mayúscula. El mensaje no dice «mayúscula»: dice que no existe. Si el nombre se ve bien, mirá las letras una por una.

Note: Son dos mensajes distintos: uno habla de un {{t:directorio}} que no está; el otro, de una orden desconocida. A veces Ubuntu agrega sugerencias de instalar algo:

```consola
estudiante@equipo:~$ Pwd
Command 'Pwd' not found, did you mean:
  command 'pwd' from deb coreutils-from-gnu (0.0.0~ubuntu25)
  command 'pwd' from deb coreutils-from-uutils (0.0.0~ubuntu25)
Try: sudo apt install <deb name>
```

- `Pwd`: con P mayúscula, esa orden no existe.

No instales nada: revisá primero cómo escribiste. **Hábito:** completar con `Tab` evita estos errores.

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

Contar las palabras de la línea es la forma más rápida de encontrar este error.

> [!ERROR]
> Pegar o separar palabras sin querer. El mensaje describe lo que el shell entendió, no lo que vos quisiste decir: leelo como una pista de cómo cortó tu línea.

Note: Volvé a la regla de comando y argumentos, y contá las palabras de cada línea: eso es lo que contó el shell. Hay nombres con espacios (en Windows son comunes), y entonces se usan comillas.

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

Note: Se resuelven fuera del portal, en Ubuntu, sin crear ni modificar archivos. Anotá la predicción antes de ejecutar: la comparación es lo que enseña. Guardá lo que escribiste y lo que respondió el {{t:shell}}, así podés mostrar cómo llegaste a cada respuesta. No hay una única forma correcta de resolverlas, pero sí una forma de comprobarlas: cada resultado se contrasta con lo que mostró el sistema.

---

## Cierre

1. La {{t:terminal}} muestra; el {{t:shell}} interpreta.
2. Siempre estás en un {{t:directorio}}.
3. Con `/` al principio, la ruta es absoluta; sin `/`, es relativa.
4. `..`, `.` y `~` acortan caminos.
5. Ante la duda: `pwd`, `ls`, `--help` y `man`.

Note: Sigue «Explorar el sistema, crear, mover y borrar archivos», donde vas a empezar a modificar cosas. Antes, asegurate de poder decir siempre dónde estás y adónde te lleva una {{t:ruta}}: es la base de todo lo que viene, y la parte que más se nota cuando falta.
