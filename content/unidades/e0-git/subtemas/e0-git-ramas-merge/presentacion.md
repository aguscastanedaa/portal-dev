# Versiones paralelas de un proyecto: probar sin romper lo que anda

Ya sabés crear un repositorio, guardar cambios y mirar la historia. Acá vas a trabajar con versiones paralelas del mismo proyecto: probar algo sin tocar lo que ya funciona y, cuando sale bien, juntarlo con lo demás.

Al terminar vas a poder:

- crear versiones paralelas de un proyecto y moverte entre ellas;
- ver en un dibujo cómo se separó y cómo se juntó la historia;
- juntar el trabajo de dos versiones, incluso cuando chocan;
- cancelar una unión a mitad de camino y borrar lo que ya no usás.

Todavía no vas a compartir nada con otras personas ni a usar servidores: eso es del subtema siguiente.

Note: **Por qué importa:** casi todo el trabajo real con Git ocurre en versiones paralelas. Permiten probar una idea sin miedo, porque lo que ya funciona queda intacto, y trabajar en varias cosas a la vez.

**Qué necesitás saber:** el subtema anterior (`git init`, `git status`, `git add`, `git commit`, `git log`, `git diff` y `git restore`) y, de la terminal, `echo` con `>` y `>>`, `cat` y `ls`. Se da por hecho que tu identidad ya está configurada (subtema 6); si no, ponela solo en cada repositorio con `git config user.name` y `git config user.email`, sin `--global`.

**Tiempo previsto:** unos 100 minutos entre presentación, lectura y consignas.

> [!OJO]
> Todo se practica en repositorios nuevos dentro de tu carpeta de práctica. Nunca lo hagas en una carpeta con trabajo importante.

---

## Probar algo sin romper lo que ya anda

Tenés la receta de tu pan en un repositorio, con commits que funcionan. Querés probar una masa distinta. Hay dos caminos malos:

- Cambiar los archivos de siempre: mezclás lo probado con algo que quizás no sale bien.
- Copiar la carpeta: volvés a las copias a mano del primer subtema.

Lo que querés es una versión paralela dentro del mismo repositorio, con su propia historia, que puedas abandonar o sumar cuando decidas.

> [!MODELO]
> Dos versiones paralelas avanzan cada una con sus commits, sin tocarse, hasta que decidís juntarlas.

Note: Git resuelve esto con algo muy barato: no copia archivos, solo agrega un nombre más que apunta a un commit. Por eso crear una versión paralela lleva un instante y no ocupa casi espacio.

Lo que sigue define el nombre de esa idea y el resto de las palabras que hacen falta, una por una. Probalo vos: antes de seguir, pensá en un proyecto tuyo donde te hubiera servido probar una idea sin tocar lo que ya funcionaba.

---

## Qué es una rama

Una {{t:rama}} es una línea de historia dentro de un repositorio: un nombre que apunta a un commit y que se mueve al commit nuevo cada vez que guardás uno estando en ella. {{t:head}} es la marca con que Git señala en cuál rama estás parado.

```consola
estudiante@equipo:~/practica$ mkdir ramas
estudiante@equipo:~/practica$ cd ramas
estudiante@equipo:~/practica/ramas$ git init -q
estudiante@equipo:~/practica/ramas$ echo "Pan casero" > receta.txt
estudiante@equipo:~/practica/ramas$ echo "Ideas para probar" > notas.txt
estudiante@equipo:~/practica/ramas$ git add receta.txt notas.txt
estudiante@equipo:~/practica/ramas$ git commit -m "Agrega la receta y las notas"
[master (root-commit) 912bf9f] Agrega la receta y las notas
 2 files changed, 2 insertions(+)
 create mode 100644 notas.txt
 create mode 100644 receta.txt
estudiante@equipo:~/practica/ramas$ git branch
* master
estudiante@equipo:~/practica/ramas$ git log --oneline
912bf9f (HEAD -> master) Agrega la receta y las notas
```

- `git init -q`, `echo`, `git add`, `git commit`: un repositorio con un commit y dos archivos.
- `git branch`: lista las ramas; el `*` marca la actual. Hay una sola, `master`.
- `git log --oneline`: el commit trae `(HEAD -> master)`: HEAD está sobre `master`.

Note: Una rama no es una copia de los archivos: es un nombre. El `*` de `git branch` y el `HEAD ->` de `git log` dicen lo mismo: dónde estás. Los hashes que ves acá son los de esta ejecución; los tuyos serán otros.

El nombre `master` es el que puso Git al crear el repositorio; en la próxima diapositiva lo cambiamos.

---

## El nombre de la rama inicial

Al crear un repositorio, Git elige un nombre para la primera rama. En esta máquina fue `master`, como avisaba el mensaje largo de `git init` del subtema anterior, que también mencionaba `git branch -m`. Hoy casi todos los proyectos usan `main`.

```consola
estudiante@equipo:~/practica/ramas$ git branch -m main
estudiante@equipo:~/practica/ramas$ git branch
* main
estudiante@equipo:~/practica/ramas$ git status
On branch main
nothing to commit, working tree clean
estudiante@equipo:~/practica/ramas$ git log --oneline
912bf9f (HEAD -> main) Agrega la receta y las notas
```

- `git branch -m main`: renombra la rama actual. No muestra nada si sale bien.
- `git branch` y `git status`: ahora dicen `main`.
- `git log --oneline`: `(HEAD -> main)`.

Note: Renombrar solo cambia el nombre: los commits y los archivos siguen igual. Si tu Git ya crea `main` desde el principio, este paso no hace falta. A partir de acá usamos `main`.

El aviso de `git init` decía que `master` cambiará a `main` en una versión futura de Git; por eso conviene acostumbrarse a `main`.

---

## Crear una rama

`git branch nombre` crea una rama nueva que apunta al mismo commit donde estás. Crearla no te mueve: seguís en la misma.

```consola
estudiante@equipo:~/practica/ramas$ git branch pruebas
estudiante@equipo:~/practica/ramas$ git branch
* main
  pruebas
estudiante@equipo:~/practica/ramas$ git log --oneline
912bf9f (HEAD -> main, pruebas) Agrega la receta y las notas
```

- `git branch pruebas`: crea la rama `pruebas`.
- `git branch`: ahora hay dos y el `*` sigue en `main`.
- `git log --oneline`: el commit tiene dos nombres, `main` y `pruebas`, y `HEAD` sigue en `main`.

Note: Las dos ramas apuntan al mismo commit, por eso todavía no hay diferencias. Elegí nombres cortos, sin espacios, que digan para qué sirve la rama; más adelante vemos qué pasa con uno inválido.

---

## Cambiar de rama

`git switch nombre` te mueve a otra rama, y `git switch -c nombre` la crea y te mueve en un solo paso.

```consola
estudiante@equipo:~/practica/ramas$ git switch pruebas
Switched to branch 'pruebas'
estudiante@equipo:~/practica/ramas$ git branch
  main
* pruebas
estudiante@equipo:~/practica/ramas$ git status
On branch pruebas
nothing to commit, working tree clean
estudiante@equipo:~/practica/ramas$ git switch main
Switched to branch 'main'
estudiante@equipo:~/practica/ramas$ git switch -c salsa
Switched to a new branch 'salsa'
estudiante@equipo:~/practica/ramas$ git branch
  main
  pruebas
* salsa
estudiante@equipo:~/practica/ramas$ git switch main
Switched to branch 'main'
estudiante@equipo:~/practica/ramas$ git checkout pruebas
Switched to branch 'pruebas'
estudiante@equipo:~/practica/ramas$ git switch main
Switched to branch 'main'
```

- `git switch pruebas`: ahora estás en `pruebas`.
- `git status`: lo confirma con `On branch pruebas`.
- `git switch -c salsa`: crea `salsa` y entra.
- `git checkout pruebas`: en material más viejo vas a ver `checkout`; en este caso hace lo mismo que `switch`.

Note: `git checkout` es un comando más antiguo que hace muchas cosas distintas; `git switch` se agregó para la tarea de cambiar de rama y por eso es más claro. Si una guía dice `git checkout nombre`, ya sabés qué quiere decir. `git switch main` te lleva siempre de vuelta a la rama principal. Probalo vos: andá y volvé entre tus ramas y mirá `git branch` cada vez.

---

## Cada rama tiene su propio trabajo

Los commits van a la rama donde estás parado, y al cambiar de rama Git cambia también los archivos de la carpeta para que coincidan con esa rama.

```consola
estudiante@equipo:~/practica/ramas$ git switch pruebas
Switched to branch 'pruebas'
estudiante@equipo:~/practica/ramas$ echo "Harina" > ingredientes.txt
estudiante@equipo:~/practica/ramas$ git add ingredientes.txt
estudiante@equipo:~/practica/ramas$ git commit -m "Agrega los ingredientes"
[pruebas 760347b] Agrega los ingredientes
 1 file changed, 1 insertion(+)
 create mode 100644 ingredientes.txt
estudiante@equipo:~/practica/ramas$ ls
ingredientes.txt  notas.txt  receta.txt
estudiante@equipo:~/practica/ramas$ git switch main
Switched to branch 'main'
estudiante@equipo:~/practica/ramas$ ls
notas.txt  receta.txt
```

- `git switch pruebas`, luego `echo`, `git add` y `git commit`: un archivo nuevo, guardado en `pruebas`.
- `ls` en `pruebas`: están los tres archivos.
- `git switch main` y `ls`: `ingredientes.txt` ya no aparece.

Note: El archivo no se borró: está guardado en el commit de `pruebas`, y vuelve a aparecer cuando volvés a esa rama. Esto asusta la primera vez, pero es el comportamiento esperado: la carpeta siempre muestra la rama en la que estás.

---

## Qué tiene cada rama

`git log` acepta el nombre de una rama y muestra la historia de esa rama. Para que se note la diferencia, `main` recibe un commit propio:

```consola
estudiante@equipo:~/practica/ramas$ echo "Horno fuerte" >> receta.txt
estudiante@equipo:~/practica/ramas$ git commit -am "Agrega la temperatura"
[main a3969bf] Agrega la temperatura
 1 file changed, 1 insertion(+)
estudiante@equipo:~/practica/ramas$ git log --oneline main
a3969bf (HEAD -> main) Agrega la temperatura
912bf9f (salsa) Agrega la receta y las notas
estudiante@equipo:~/practica/ramas$ git log --oneline pruebas
760347b (pruebas) Agrega los ingredientes
912bf9f (salsa) Agrega la receta y las notas
```

- `echo "Horno fuerte" >> receta.txt` y `git commit -am`: un cambio guardado en `main`.
- `git log --oneline main`: la historia de `main`.
- `git log --oneline pruebas`: la de `pruebas`.

Note: Las dos historias comparten el primer commit y después se separan: `main` tiene «Agrega la temperatura» y `pruebas` tiene «Agrega los ingredientes». El nombre entre paréntesis del primer commit, `salsa`, es la rama que creaste antes, que sigue apuntando ahí.

---

## Ver todas las ramas juntas

Para ver la forma de la historia, `git log --oneline --graph --all` la dibuja: `--graph` agrega líneas que muestran cómo se separan los commits y `--all` incluye todas las ramas, no solo la actual.

```consola
estudiante@equipo:~/practica/ramas$ git log --oneline --graph --all
* a3969bf (HEAD -> main) Agrega la temperatura
| * 760347b (pruebas) Agrega los ingredientes
|/  
* 912bf9f (salsa) Agrega la receta y las notas
```

- `*`: un commit.
- `|` y `/`: líneas que muestran la separación.
- Entre paréntesis, el nombre de cada rama, y `HEAD ->` marca la actual.

Note: Leelo de abajo hacia arriba, de lo más viejo a lo más nuevo: el primer commit tiene dos descendientes, uno en `main` y otro en `pruebas`. Es la forma típica de dos versiones paralelas. Este comando es tu mejor herramienta para entender dónde estás; usalo seguido.

---

## Cambios sin guardar al cambiar de rama

Los cambios que todavía no guardaste viajan con vos cuando cambiás de rama, siempre que Git pueda hacerlo sin pisar nada. Si no puede, se niega.

```consola
estudiante@equipo:~/practica/ramas$ git switch pruebas
Switched to branch 'pruebas'
estudiante@equipo:~/practica/ramas$ echo "Probar con levadura" >> notas.txt
estudiante@equipo:~/practica/ramas$ git switch main
M	notas.txt
Switched to branch 'main'
estudiante@equipo:~/practica/ramas$ git status -s
 M notas.txt
estudiante@equipo:~/practica/ramas$ echo "Sal" >> receta.txt
estudiante@equipo:~/practica/ramas$ git switch pruebas
error: Your local changes to the following files would be overwritten by checkout:
	receta.txt
Please commit your changes or stash them before you switch branches.
Aborting
estudiante@equipo:~/practica/ramas$ git restore receta.txt notas.txt
estudiante@equipo:~/practica/ramas$ git status -s
```

- `echo ... >> notas.txt` en `pruebas`, y `git switch main`: el cambio viaja. `M notas.txt` dice que el archivo está modificado.
- `git status -s`: el cambio sigue sin guardar, ahora en `main`.
- `echo "Sal" >> receta.txt` y `git switch pruebas`: `receta.txt` es distinto en las dos ramas y Git se niega.
- `git restore`: descarta esos dos cambios de prueba.

Note: El error dice «would be overwritten by checkout»: cambiar de rama pisaría tu cambio sin guardar. La salida menciona una opción que no vemos acá; las salidas que sí conocés son guardar el cambio con un commit o descartarlo con `git restore`. Descartar no tiene vuelta atrás: en este caso eran cambios de prueba. Antes de cambiar de rama, `git status` te avisa si hay algo sin guardar.

---

## Fusionar: el avance rápido

Una {{t:fusion}} junta en la rama actual los commits de otra. `git merge nombre` trae a la rama donde estás lo que hizo `nombre`. Si la rama actual no tuvo commits propios desde que se separaron, Git hace un {{t:avance-rapido}}: solo mueve el nombre de la rama actual hasta el último commit de la otra.

```consola
estudiante@equipo:~/practica/ramas$ git switch -c servir
Switched to a new branch 'servir'
estudiante@equipo:~/practica/ramas$ echo "Servir tibio" >> receta.txt
estudiante@equipo:~/practica/ramas$ git commit -am "Agrega como servir"
[servir 0774e7e] Agrega como servir
 1 file changed, 1 insertion(+)
estudiante@equipo:~/practica/ramas$ git switch main
Switched to branch 'main'
estudiante@equipo:~/practica/ramas$ git merge servir
Updating a3969bf..0774e7e
Fast-forward
 receta.txt | 1 +
 1 file changed, 1 insertion(+)
estudiante@equipo:~/practica/ramas$ git log --oneline --graph --all
* 0774e7e (HEAD -> main, servir) Agrega como servir
* a3969bf Agrega la temperatura
| * 760347b (pruebas) Agrega los ingredientes
|/  
* 912bf9f (salsa) Agrega la receta y las notas
```

- `git switch -c servir`, `echo` y `git commit -am`: una rama nueva con un commit.
- `git switch main` y `git merge servir`: la fusión trae el commit a `main`.
- `Fast-forward` en la salida: fue un avance rápido.
- `git log --oneline --graph --all`: la historia sigue en línea recta.

Note: En un avance rápido no se crea ningún commit nuevo, y la historia queda como si se hubiera trabajado siempre en `main`. Por eso `main` y `servir` apuntan al mismo commit. Siempre fusionás hacia la rama donde estás: primero `git switch` a la que recibe, después `git merge` de la que trae.

---

## Fusionar historias que se separaron

Si las dos ramas avanzaron por separado, no alcanza con mover un nombre: Git crea un {{t:commit-de-fusion}}, que junta las dos historias y tiene dos commits anteriores.

```consola
estudiante@equipo:~/practica/ramas$ git merge -m "Fusiona las pruebas" pruebas
Merge made by the 'ort' strategy.
 ingredientes.txt | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 ingredientes.txt
estudiante@equipo:~/practica/ramas$ git log --oneline --graph --all
*   0f863b2 (HEAD -> main) Fusiona las pruebas
|\  
| * 760347b (pruebas) Agrega los ingredientes
* | 0774e7e (servir) Agrega como servir
* | a3969bf Agrega la temperatura
|/  
* 912bf9f (salsa) Agrega la receta y las notas
```

- `git merge -m "..." pruebas`: fusiona `pruebas` en `main` y guarda el commit de fusión con ese mensaje.
- `Merge made by the 'ort' strategy`: Git juntó los cambios solo; `ingredientes.txt` entró en `main`.
- `git log --oneline --graph --all`: el dibujo muestra las dos líneas que se juntan arriba en el commit de fusión.

Note: Los dos archivos cambiados eran distintos (`pruebas` agregó un archivo y `main` tocó otros), así que Git los combinó sin ayuda. Con `-m` el mensaje va en la misma línea; los ejemplos lo usan siempre para no depender de ningún programa extra. Mirá cómo el dibujo ahora tiene forma de rombo: se separó y se volvió a juntar.

---

## Borrar una rama ya fusionada

Una rama fusionada ya cumplió su trabajo. `git branch --merged` lista las ramas cuyo contenido ya está en la actual, y `git branch -d nombre` borra una.

```consola
estudiante@equipo:~/practica/ramas$ git branch --merged
* main
  pruebas
  salsa
  servir
estudiante@equipo:~/practica/ramas$ git branch -d pruebas
Deleted branch pruebas (was 760347b).
estudiante@equipo:~/practica/ramas$ git branch -d salsa
Deleted branch salsa (was 912bf9f).
estudiante@equipo:~/practica/ramas$ git branch -d servir
Deleted branch servir (was 0774e7e).
estudiante@equipo:~/practica/ramas$ git branch
* main
```

- `git branch --merged`: `pruebas`, `salsa` y `servir` ya están en `main`.
- `git branch -d pruebas`: borra la rama. Dice el hash donde apuntaba.
- Los otros dos `-d`: igual.
- `git branch`: queda solo `main`.

Note: Borrar una rama borra el nombre, no los commits: los de una rama fusionada siguen en la historia de `main`. Si la rama no estuviera fusionada, `-d` se niega y avisa; esa protección es la razón de usar `-d` y no la opción en mayúscula que Git menciona en ese aviso, que borra sin preguntar y no se usa en este curso. `salsa` tenía el mismo commit que `main` y por eso también cuenta como fusionada.

---

## Cuando dos ramas cambian la misma línea

Git junta solo cuando puede, como en las diapositivas anteriores. Si las dos ramas cambiaron la misma línea del mismo archivo, no puede elegir por vos: hay un {{t:conflicto}}.

```consola
estudiante@equipo:~/practica/ramas$ echo "Pan casero" > titulo.txt
estudiante@equipo:~/practica/ramas$ git add titulo.txt
estudiante@equipo:~/practica/ramas$ git commit -m "Agrega el titulo"
[main 0c10f61] Agrega el titulo
 1 file changed, 1 insertion(+)
 create mode 100644 titulo.txt
estudiante@equipo:~/practica/ramas$ git switch -c dulce
Switched to a new branch 'dulce'
estudiante@equipo:~/practica/ramas$ echo "Pan dulce" > titulo.txt
estudiante@equipo:~/practica/ramas$ git commit -am "Titulo dulce"
[dulce 2a36f65] Titulo dulce
 1 file changed, 1 insertion(+), 1 deletion(-)
estudiante@equipo:~/practica/ramas$ git switch main
Switched to branch 'main'
estudiante@equipo:~/practica/ramas$ echo "Pan salado" > titulo.txt
estudiante@equipo:~/practica/ramas$ git commit -am "Titulo salado"
[main 7a354ae] Titulo salado
 1 file changed, 1 insertion(+), 1 deletion(-)
estudiante@equipo:~/practica/ramas$ git merge dulce
Auto-merging titulo.txt
CONFLICT (content): Merge conflict in titulo.txt
Automatic merge failed; fix conflicts and then commit the result.
estudiante@equipo:~/practica/ramas$ git status
On branch main
You have unmerged paths.
  (fix conflicts and run "git commit")
  (use "git merge --abort" to abort the merge)

Unmerged paths:
  (use "git add <file>..." to mark resolution)
	both modified:   titulo.txt

no changes added to commit (use "git add" and/or "git commit -a")
```

- Se guarda `titulo.txt` en `main`, y se crea `dulce`, que lo cambia a «Pan dulce».
- De vuelta en `main`, se lo cambia a «Pan salado».
- `git merge dulce`: `CONFLICT (content)` y «Automatic merge failed».
- `git status`: `both modified: titulo.txt` y qué hacer a continuación.

Note: Un conflicto no es un error ni rompe nada: es Git pidiéndote que decidas. La fusión queda a medias, y `git status` te cuenta en qué estado y qué hacer: arreglar el archivo y guardar, o cancelar la fusión (se ve más adelante). Los cambios de ambas ramas siguen guardados.

---

## Leer los marcadores

Para mostrarte el choque, Git escribió dentro del archivo los dos textos separados por unas líneas especiales: los {{t:marcadores-de-conflicto}}.

```consola
estudiante@equipo:~/practica/ramas$ cat titulo.txt
<<<<<<< HEAD
Pan salado
=======
Pan dulce
>>>>>>> dulce
```

- `<<<<<<< HEAD`: empieza la versión de la rama actual (`main`).
- `=======`: separa las dos versiones.
- `>>>>>>> dulce`: termina la versión de la otra rama, `dulce`.

Note: Entre `<<<<<<< HEAD` y `=======` está lo que dice `main`: «Pan salado». Entre `=======` y `>>>>>>> dulce` está lo que dice `dulce`: «Pan dulce». Mientras esas líneas estén en el archivo, el conflicto no está resuelto: los marcadores son parte del texto, no una instrucción para Git.

---

## Resolver: dejar el archivo como debe quedar

Resolver es decidir cómo debe quedar el archivo y borrar los marcadores: te podés quedar con una versión, con la otra o con una mezcla. Acá elegimos una mezcla y reescribimos el archivo entero:

```consola
estudiante@equipo:~/practica/ramas$ echo "Pan dulce y salado" > titulo.txt
estudiante@equipo:~/practica/ramas$ cat titulo.txt
Pan dulce y salado
```

- `echo "Pan dulce y salado" > titulo.txt`: reemplaza todo el contenido, marcadores incluidos.
- `cat titulo.txt`: confirma que no quedó ninguna marca.

Note: En un proyecto real abrirías el archivo con un editor de texto, como nano, que viene instalado en Ubuntu, y borrarías a mano las tres líneas de marcas dejando lo que querés. Acá reescribimos con `echo` para no sumar un programa más; el uso de nano no se practica ni se probó en este texto. Lo importante es el resultado: un archivo con el texto final y sin `<<<<<<<`, `=======` ni `>>>>>>>`.

---

## Terminar la fusión

Con el archivo arreglado, falta decirle a Git que ya está resuelto y cerrar la fusión.

```consola
estudiante@equipo:~/practica/ramas$ git add titulo.txt
estudiante@equipo:~/practica/ramas$ git status
On branch main
All conflicts fixed but you are still merging.
  (use "git commit" to conclude merge)

Changes to be committed:
	modified:   titulo.txt

estudiante@equipo:~/practica/ramas$ git commit -m "Resuelve el titulo"
[main 6341b4a] Resuelve el titulo
estudiante@equipo:~/practica/ramas$ git log --oneline --graph
*   6341b4a (HEAD -> main) Resuelve el titulo
|\  
| * 2a36f65 (dulce) Titulo dulce
* | 7a354ae Titulo salado
|/  
* 0c10f61 Agrega el titulo
*   0f863b2 Fusiona las pruebas
|\  
| * 760347b Agrega los ingredientes
* | 0774e7e Agrega como servir
* | a3969bf Agrega la temperatura
|/  
* 912bf9f Agrega la receta y las notas
```

- `git add titulo.txt`: marca el archivo como resuelto.
- `git status`: «All conflicts fixed but you are still merging».
- `git commit -m "..."`: cierra la fusión con un commit de fusión.
- `git log --oneline --graph`: el dibujo muestra el rombo de `dulce` y `main`.

Note: El orden es siempre el mismo: arreglar el archivo, `git add` y `git commit`. Si te olvidás del `git add`, el commit se niega, como vemos más adelante. Después de resolver, la rama `dulce` ya está fusionada y se puede borrar con `git branch -d dulce`.

---

## Abortar una fusión

Si te trabás o te arrepentís a mitad de un conflicto, `git merge --abort` vuelve todo al estado anterior a la fusión.

```consola
estudiante@equipo:~/practica/ramas$ git switch -c otra
Switched to a new branch 'otra'
estudiante@equipo:~/practica/ramas$ echo "Pan integral" > titulo.txt
estudiante@equipo:~/practica/ramas$ git commit -am "Titulo integral"
[otra ed38bfa] Titulo integral
 1 file changed, 1 insertion(+), 1 deletion(-)
estudiante@equipo:~/practica/ramas$ git switch main
Switched to branch 'main'
estudiante@equipo:~/practica/ramas$ echo "Pan de maiz" > titulo.txt
estudiante@equipo:~/practica/ramas$ git commit -am "Titulo de maiz"
[main 1293bd4] Titulo de maiz
 1 file changed, 1 insertion(+), 1 deletion(-)
estudiante@equipo:~/practica/ramas$ git merge otra
Auto-merging titulo.txt
CONFLICT (content): Merge conflict in titulo.txt
Automatic merge failed; fix conflicts and then commit the result.
estudiante@equipo:~/practica/ramas$ git merge --abort
estudiante@equipo:~/practica/ramas$ git status
On branch main
nothing to commit, working tree clean
estudiante@equipo:~/practica/ramas$ cat titulo.txt
Pan de maiz
```

- Una rama nueva, `otra`, y dos cambios distintos de `titulo.txt`, uno en cada rama: otro conflicto.
- `git merge otra`: conflicto.
- `git merge --abort`: no muestra nada si sale bien.
- `git status` y `cat`: el árbol limpio y el archivo como estaba en `main`.

Note: Abortar no pierde commits: solo deshace lo que la fusión empezó a hacer en tu carpeta. Es la salida segura mientras la fusión sigue a medias. Después de cerrar el commit de fusión, abortar ya no se puede, porque la fusión está terminada.

---

## Ejemplo guiado: de una rama a la fusión

Juntá todo en un repositorio nuevo: un diario con una rama para la entrada del martes.

```consola
estudiante@equipo:~/practica$ mkdir diario
estudiante@equipo:~/practica$ cd diario
estudiante@equipo:~/practica/diario$ git init -q
estudiante@equipo:~/practica/diario$ git branch -m main
estudiante@equipo:~/practica/diario$ echo "Lunes: empece el curso" > diario.txt
estudiante@equipo:~/practica/diario$ git add diario.txt
estudiante@equipo:~/practica/diario$ git commit -m "Primera entrada"
[main (root-commit) 260afdf] Primera entrada
 1 file changed, 1 insertion(+)
 create mode 100644 diario.txt
estudiante@equipo:~/practica/diario$ git switch -c martes
Switched to a new branch 'martes'
estudiante@equipo:~/practica/diario$ echo "Martes: practique ramas" >> diario.txt
estudiante@equipo:~/practica/diario$ git commit -am "Segunda entrada"
[martes d2320ac] Segunda entrada
 1 file changed, 1 insertion(+)
estudiante@equipo:~/practica/diario$ git switch main
Switched to branch 'main'
estudiante@equipo:~/practica/diario$ git merge martes
Updating 260afdf..d2320ac
Fast-forward
 diario.txt | 1 +
 1 file changed, 1 insertion(+)
estudiante@equipo:~/practica/diario$ git branch -d martes
Deleted branch martes (was d2320ac).
estudiante@equipo:~/practica/diario$ git log --oneline
d2320ac (HEAD -> main) Segunda entrada
260afdf Primera entrada
```

- `git init -q`, `git branch -m main`, primer commit: el punto de partida.
- `git switch -c martes`, `echo`, `git commit -am`: el trabajo se hace en una rama.
- `git switch main` y `git merge martes`: se trae a `main` (avance rápido).
- `git branch -d martes`: la rama se borra, ya fusionada.
- `git log --oneline`: la historia queda con las dos entradas.

Note: Este es el ciclo de todos los días: crear una rama, hacer commits, volver a `main`, fusionar y borrar. Salió un avance rápido porque `main` no cambió mientras trabajabas; si hubiera cambiado, habría un commit de fusión, y si hubiera tocado las mismas líneas, un conflicto. Tus hashes serán otros.

---

## Lectura

Antes de las consignas, leé las fuentes oficiales. Son gratuitas y están en inglés. Las tres son del libro Pro Git, capítulo 3:

- {{ref:pg-ramas}}
- {{ref:pg-fusion}}
- {{ref:pg-gestion}}

Note: Leelas en ese orden. En esas páginas vas a ver `git checkout` donde acá usamos `git switch`, y la rama principal con el nombre `master`; es el mismo comando y el mismo concepto. La lectura de fusión incluye `git mergetool`, un programa para resolver conflictos que no usamos. Si algo no coincide con tu pantalla, probablemente sea la versión de Git.

---

## Cuándo usar ramas y cuándo no

Una rama conviene cuando lo que vas a hacer puede salir mal o tarda varios commits, o cuando trabajás en dos cosas a la vez. No hace falta para un cambio de una línea que ya sabés que está bien.

- Una rama por tema, con un nombre que lo diga.
- Fusionar y borrar cuando el tema terminó.
- Antes de fusionar, `git status` y `git log --oneline --graph --all`.

> [!OJO]
> Una fusión ya terminada no se deshace con lo que vimos hasta ahora. Por eso conviene mirar antes de fusionar, y usar `git merge --abort` mientras está a medias.

Note: Una rama sirve mientras es corta. Si queda abierta meses, se aleja de `main` y juntarla trae más conflictos. Hay otras formas de reordenar la historia, como el rebase, y otras herramientas para guardar cambios a un costado; no se ven en este subtema. Para conflictos, el consejo práctico es fusionar seguido y en pasos chicos.

---

## Errores frecuentes: las ramas

Tres errores comunes: borrar una rama que no fusionaste, cambiar a una que no existe y poner un nombre con espacios. Los tres se leen en el mensaje:

```consola
estudiante@equipo:~/practica/diario$ git switch -c borrador
Switched to a new branch 'borrador'
estudiante@equipo:~/practica/diario$ echo "Idea suelta" > idea.txt
estudiante@equipo:~/practica/diario$ git add idea.txt
estudiante@equipo:~/practica/diario$ git commit -m "Agrega una idea"
[borrador 880c92a] Agrega una idea
 1 file changed, 1 insertion(+)
 create mode 100644 idea.txt
estudiante@equipo:~/practica/diario$ git switch main
Switched to branch 'main'
estudiante@equipo:~/practica/diario$ git branch -d borrador
error: the branch 'borrador' is not fully merged
hint: If you are sure you want to delete it, run 'git branch -D borrador'
hint: Disable this message with "git config set advice.forceDeleteBranch false"
estudiante@equipo:~/practica/diario$ git switch nada
fatal: invalid reference: nada
estudiante@equipo:~/practica/diario$ git switch -c "mi rama"
fatal: 'mi rama' is not a valid branch name
hint: See 'git help check-ref-format'
hint: Disable this message with "git config set advice.refSyntax false"
estudiante@equipo:~/practica/diario$ git branch
  borrador
* main
estudiante@equipo:~/practica/diario$ exit
exit
```

- Una rama con un commit propio, `borrador`, y `git branch -d borrador` desde `main`: Git se niega, no está fusionada.
- `git switch nada`: esa rama no existe.
- `git switch -c "mi rama"`: un nombre con espacio no es válido.
- `git branch`: la lista no cambió; `borrador` sigue ahí.

Note: El primer mensaje te protege: `borrador` tiene un commit que no está en `main`, y borrarla lo dejaría sin nombre. Si el trabajo ya no sirve, la decisión es tuya, pero conviene mirarlo antes. En el segundo, revisá el nombre con `git branch`. En el tercero, usá guiones: `mi-rama`.

---

## Errores frecuentes: la fusión

El error más común en un conflicto es intentar guardar sin resolver, y el peor es resolver «a medias»: hacer `git add` con los marcadores todavía en el archivo.

```consola
estudiante@equipo:~/practica/ramas$ git merge otra
Auto-merging titulo.txt
CONFLICT (content): Merge conflict in titulo.txt
Automatic merge failed; fix conflicts and then commit the result.
estudiante@equipo:~/practica/ramas$ git commit -m "Fusion"
U	titulo.txt
error: Committing is not possible because you have unmerged files.
hint: Fix them up in the work tree, and then use 'git add/rm <file>'
hint: as appropriate to mark resolution and make a commit.
fatal: Exiting because of an unresolved conflict.
estudiante@equipo:~/practica/ramas$ git add titulo.txt
estudiante@equipo:~/practica/ramas$ git commit -m "Fusion con marcas"
[main 71402ab] Fusion con marcas
estudiante@equipo:~/practica/ramas$ cat titulo.txt
<<<<<<< HEAD
Pan de maiz
=======
Pan integral
>>>>>>> otra
```

- `git merge otra`: otra vez el conflicto de `titulo.txt`.
- `git commit -m "Fusion"`: se niega, hay archivos sin resolver.
- `git add titulo.txt` y `git commit`: ahora Git acepta, pero el archivo no se arregló.
- `cat titulo.txt`: los marcadores quedaron dentro del commit.

Note: Git no revisa el contenido: le alcanza con que hayas hecho `git add`. Por eso el resultado compila como commit pero deja el archivo roto. La costumbre que lo evita es mirar el archivo con `cat` antes de `git add` y comprobar que no quedan `<<<<<<<`. Este conflicto lo dejamos solo para mostrar el error: en tu repositorio de práctica, arreglalo corrigiendo el archivo y haciendo un commit nuevo.

---

## Consignas

Se hacen en tu Ubuntu, en una carpeta propia dentro de tu carpeta de práctica y en repositorios que crees vos, sin copiar y pegar de acá.

1. Predecir qué contiene cada rama y cómo termina una fusión.
2. Provocar tres errores al trabajar con ramas y diagnosticarlos.
3. Explicar un conflicto propio, línea por línea.
4. Armar un proyecto con dos ramas, fusionarlas de las dos maneras y limpiar.
5. Abortar una fusión y después resolverla.

Note: Cada consigna dice qué entregar. Trabajá siempre en repositorios que creaste vos y corré `git status` y `git log --oneline --graph --all` antes de cada paso para saber dónde estás. Ninguna usa comandos que borren trabajo que no hayas creado en la consigna.

---

## Cierre

Hoy trabajaste con versiones paralelas de un proyecto: las creaste, te moviste entre ellas, las juntaste y resolviste un conflicto.

- `git branch` lista y crea ramas; `git switch` y `git switch -c` te mueven.
- `git merge` trae a la rama actual lo de otra: avance rápido o commit de fusión.
- En un conflicto: leer los marcadores, dejar el archivo final, `git add` y `git commit`; o `git merge --abort`.
- `git branch -d` borra una rama ya fusionada y se niega si no lo está.

Note: Todo lo de hoy pasó en un solo repositorio, en tu máquina. En el próximo subtema ese repositorio se conecta con otros: copias en un servidor y en las de otras personas, y cómo se mandan y se traen los cambios. Antes de seguir, comprobá que podés crear una rama, hacer un commit en ella y fusionarla sin mirar esta presentación.
