# Tu primer repositorio: registrar cambios y ver la historia

Ya sabés qué problema resuelve Git y dejaste su configuración lista. Acá vas a usarlo de verdad: crear un repositorio, registrar cambios en él, mirar lo que se guardó y arreglar equivocaciones.

Al terminar vas a poder:

- crear un repositorio nuevo dentro de una carpeta;
- guardar cambios paso a paso, eligiendo qué entra en cada uno;
- ver qué cambiaste y revisar la historia de lo guardado;
- deshacer un cambio que todavía no guardaste y corregir el último que guardaste.

Todavía no vas a compartir nada con otras personas ni a trabajar con versiones paralelas del proyecto: eso es de los subtemas que siguen.

Note: **Por qué importa:** guardar y revisar cambios es lo que hacés con Git todos los días. Con esto solo ya tenés una historia de cualquier carpeta que quieras proteger.

**Qué necesitás saber:** el subtema anterior (qué es Git, los tres estados, `git config` y la ayuda) y, de la terminal, crear archivos, `echo` con `>` y `>>`, `cat` y moverte entre carpetas.

**Tiempo previsto:** unos 100 minutos entre presentación, lectura y consignas.

> [!OJO]
> Todo se practica dentro de una carpeta nueva de tu carpeta de práctica. Nunca hagas estos ejercicios dentro de una carpeta con trabajo importante.

---

## El punto de partida: una carpeta sin Git

Creá una carpeta para tu diario y entrá. Antes de hacer nada, preguntale a Git cómo ve esa carpeta:

```bash
mkdir diario
cd diario
git status
```

- `mkdir diario`: crea la carpeta.
- `cd diario`: entra en ella.
- `git status`: le pide a Git que cuente cómo está el proyecto.

```salida
fatal: not a git repository (or any parent up to mount point /)
Stopping at filesystem boundary (GIT_DISCOVERY_ACROSS_FILESYSTEM not set).
```

Note: Git responde con un error y termina con un código distinto de cero: esta carpeta no es un repositorio ni está dentro de uno. Git solo trabaja donde le dijiste que lo haga. Por eso, lo primero es crear el repositorio.

El mensaje dice «or any parent»: Git también busca en las carpetas superiores. Si la carpeta estuviera dentro de otra que sí es un repositorio, usaría esa.

---

## Crear un repositorio: git init

`git init` convierte la carpeta donde estás en un repositorio. Después, `ls -a` muestra lo que apareció, incluidos los archivos ocultos:

```bash
git init
ls -a
```

- `git init`: inicializa un repositorio vacío en la carpeta actual.
- `ls -a`: lista todo, también lo que empieza con punto.

```salida
hint: Using 'master' as the name for the initial branch. This default branch name
hint: will change to "main" in Git 3.0. To configure the initial branch name
hint: to use in all of your new repositories, which will suppress this warning,
hint: call:
hint:
hint: 	git config --global init.defaultBranch <name>
hint:
hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
hint: 'development'. The just-created branch can be renamed via this command:
hint:
hint: 	git branch -m <name>
hint:
hint: Disable this message with "git config set advice.defaultBranchName false"
Initialized empty Git repository in /home/estudiante/practica/diario/.git/
.
..
.git
```

Note: La última línea de `git init` es la importante: creó un repositorio vacío y todo lo que Git guarda va a la carpeta oculta `.git`. Esa carpeta es el repositorio; el resto son tus archivos. Si la borrás, perdés la historia.

El aviso largo habla de un nombre inicial para algo que se llama rama. Todavía no lo necesitás: se explica en el próximo subtema de la unidad. Ignoralo por ahora. Según tu versión de Git, puede no aparecer o aparecer distinto.

---

## Mirar el estado: git status

`git status` es el comando que más vas a usar: cuenta qué hay de nuevo, qué está preparado y qué falta guardar. Probalo en el repositorio recién creado:

```bash
git status
```

- `git status`: el resumen del estado del proyecto.

```salida
On branch master

No commits yet

nothing to commit (create/copy files and use "git add" to track)
```

Note: Se lee línea por línea: «On branch master» es el nombre de la rama actual, que se ve en el próximo subtema. «No commits yet» dice que todavía no se guardó ninguna instantánea. «nothing to commit» dice que no hay nada para guardar, y sugiere cómo seguir: crear o copiar un archivo y pedirle a Git que lo registre.

Git casi siempre te sugiere el próximo paso entre paréntesis. Leelo antes de buscar ayuda.

---

## Un archivo nuevo, sin seguimiento

Creá un archivo y mirá cómo lo ve Git. Para Git, un archivo puede tener {{t:seguimiento}} o no tenerlo: «sin seguimiento» quiere decir que existe en tu carpeta, pero Git no lo tiene en cuenta.

```bash
echo "Primera nota" > nota.txt
git status
git status -s
```

- `echo "Primera nota" > nota.txt`: crea el archivo con una línea.
- `git status`: el resumen completo.
- `git status -s`: el resumen en formato corto (`-s` es por *short*).

```salida
On branch master

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	nota.txt

nothing added to commit but untracked files present (use "git add" to track)
?? nota.txt
```

Note: «Untracked files» son los archivos sin seguimiento. En el formato corto, `??` marca un archivo sin seguimiento. Un archivo con seguimiento es uno que Git ya conoce porque estuvo en el último commit o en el área de preparación.

Crear un archivo no lo registra en Git: hay que decírselo. Eso es lo que sigue.

---

## ¿Ya sabe Git quién sos?

Cada commit lleva tu nombre y tu correo. Si hiciste la consigna 4 del subtema anterior, esos datos están en tu nivel global y podés pasar a la próxima diapositiva. Si no, lo mejor es verificar y, si falta, configurarlos solo para este repositorio, en el nivel local:

```bash
git config --get user.name
git config --get user.email
git config user.name Estudiante
git config user.email estudiante@equipo.example
git config --list --show-origin
```

- `git config --get user.name` y `user.email`: leen los dos ajustes; sin configurar, no muestran nada.
- `git config user.name ...` y `user.email ...`: sin `--global`, dentro de un repositorio, guardan el ajuste en el nivel local.
- `git config --list --show-origin`: todos los ajustes, con su origen.

```salida
file:.git/config	core.repositoryformatversion=0
file:.git/config	core.filemode=true
file:.git/config	core.bare=false
file:.git/config	core.logallrefupdates=true
file:.git/config	user.name=Estudiante
file:.git/config	user.email=estudiante@equipo.example
```

Note: El origen `file:.git/config` es el archivo de configuración de este repositorio: así se ve el nivel local que mencionó el subtema anterior. Las líneas `core.*` las crea `git init`; no hace falta que las toques. En tu máquina, si ya tenés identidad global, la lista incluye también esas líneas, con otro origen.

Usá tu propio nombre y correo si querés que figuren en tus commits. `Estudiante` y `estudiante@equipo.example` son los de este ejemplo.

---

## Preparar un archivo: git add

Para que un archivo entre en el próximo commit, hay que ponerlo en el área de preparación con `git add`. Después, mirá cómo cambió el estado:

```bash
git add nota.txt
git status
```

- `git add nota.txt`: prepara el archivo, tal como está en este momento.
- `git status`: ahora debería figurar como preparado.

```salida
On branch master

No commits yet

Changes to be committed:
  (use "git rm --cached <file>..." to unstage)
	new file:   nota.txt
```

Note: «Changes to be committed» son los cambios preparados. «new file» indica que el archivo no estaba antes en ningún commit. `git add` no guarda nada en la historia todavía: solo marca. Si cambiás el archivo después, la versión preparada sigue siendo la que marcaste; esto es importante y se ve en breve.

Entre paréntesis, Git sugiere cómo sacar un archivo de la preparación. La sugerencia cambia cuando ya hay commits hechos: más adelante en este subtema usás la que aparece entonces.

---

## Guardar: git commit

`git commit` guarda en la historia lo que está preparado. Con `-m` le pasás, entre comillas, el {{t:mensaje-de-commit}}: una frase que cuenta qué cambió y por qué.

```bash
git commit -m "Agrega la primera nota"
git status
```

- `git commit -m "..."`: guarda lo preparado, con ese mensaje.
- `git status`: el estado después de guardar.

```salida
[master (root-commit) 0c4342d] Agrega la primera nota
 1 file changed, 1 insertion(+)
 create mode 100644 nota.txt
On branch master
nothing to commit, working tree clean
```

Note: En la primera línea, `root-commit` indica que es el primer commit del repositorio y `0c4342d` son los primeros caracteres de su hash, que en tu máquina será otro. «1 file changed, 1 insertion(+)» resume el cambio: un archivo, una línea agregada. Y «working tree clean» dice que no hay nada pendiente: lo que tenés en la carpeta es igual a lo que se guardó.

Sin `-m`, Git abre un editor de texto para escribir el mensaje; acá siempre usamos `-m`.

---

## Ver la historia: git log

Los commits se acumulan, y `git log` los muestra. La lista completa de commits de un repositorio, del más nuevo al más viejo, se llama {{t:historial}}.

```bash
git log
```

- `git log`: muestra el historial, un bloque por commit.

```salida
commit 0c4342d350f6a740f2196f3a6ecf906c456b935e
Author: Estudiante <estudiante@equipo.example>
Date:   Fri Dec 4 03:50:51 2026 +0000

    Agrega la primera nota
```

Note: Cada bloque tiene el hash completo (40 caracteres, como vimos), quién lo hizo, cuándo y el mensaje. Tu hash y tu fecha van a ser distintos: dependen del contenido, de tu identidad y del momento exacto.

Los hashes completos son largos pero rara vez se escriben enteros: alcanzan los primeros siete u ocho caracteres.

---

## Un cambio nuevo en el archivo

Agregá una línea al archivo y mirá el estado. El `>>` agrega al final sin borrar lo que ya había:

```bash
echo "Segunda linea" >> nota.txt
git status
```

- `echo "Segunda linea" >> nota.txt`: agrega una línea al final.
- `git status`: Git nota que el archivo cambió.

```salida
On branch master
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   nota.txt

no changes added to commit (use "git add" and/or "git commit -a")
```

Note: Ahora el archivo tiene seguimiento y está modificado, pero no preparado: «Changes not staged for commit». Con los tres estados del subtema anterior: modificado. Para que entre en un commit hay que prepararlo otra vez con `git add`. Cada vez que cambia un archivo, hay que prepararlo de nuevo.

Git te ofrece dos salidas entre paréntesis: preparar el cambio con `git add` o descartarlo. Descartar se ve más adelante en este subtema.

---

## Ver qué cambió: git diff

Antes de preparar conviene revisar qué cambiaste. `git diff` muestra la {{t:diferencia}} entre tu carpeta y lo preparado: en este caso, todavía no hay nada preparado de esta línea.

```bash
git diff
```

- `git diff`: las líneas que cambiaron y todavía no están preparadas.

```salida
diff --git a/nota.txt b/nota.txt
index 59e9e32..face5c9 100644
--- a/nota.txt
+++ b/nota.txt
@@ -1 +1,2 @@
 Primera nota
+Segunda linea
```

Note: Se lee así: la línea que empieza con `+` fue agregada y la que empieza con `-` fue borrada; las que empiezan con un espacio no cambiaron y dan contexto. `@@ -1 +1,2 @@` dice qué líneas del archivo se muestran: antes era una (desde la 1) y ahora son dos. Las líneas `index` y `---`/`+++` son datos técnicos que por ahora podés saltear.

Los números de `index` son hashes cortos y en tu máquina serán otros. `diff` es el nombre del comando clásico de Unix para comparar archivos, y Git usa el mismo formato.

---

## Después de preparar: git diff --staged

`git diff` solo compara lo que no está preparado. Para ver lo que ya preparaste y va a entrar en el próximo commit, se agrega `--staged`:

```bash
git add nota.txt
git diff
git diff --staged
```

- `git add nota.txt`: prepara el cambio.
- `git diff`: ahora no muestra nada.
- `git diff --staged`: lo preparado, comparado con el último commit.

```salida
diff --git a/nota.txt b/nota.txt
index 59e9e32..face5c9 100644
--- a/nota.txt
+++ b/nota.txt
@@ -1 +1,2 @@
 Primera nota
+Segunda linea
```

Note: La salida es el bloque de `git diff --staged`; el `git diff` anterior, al no haber diferencias sin preparar, no muestra nada. Pro Git menciona también la opción `--cached`, que es lo mismo que `--staged`.

Hacer `git diff` y `git diff --staged` antes de cada commit es un buen hábito: lo que ves es lo que se va a guardar.

---

## Si el archivo cambia después de preparar

Esto es lo que más confunde al principio: preparar guarda la versión del momento. Si cambiás el archivo otra vez, esa nueva versión no está preparada:

```bash
echo "Tercera linea" >> nota.txt
git status -s
git commit -m "Agrega la segunda linea"
git status
```

- `echo "Tercera linea" >> nota.txt`: otro cambio, después de preparar.
- `git status -s`: formato corto.
- `git commit -m ...`: guarda lo que estaba preparado.
- `git status`: lo que quedó pendiente.

```salida
MM nota.txt
[master ec30d89] Agrega la segunda linea
 1 file changed, 1 insertion(+)
On branch master
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   nota.txt

no changes added to commit (use "git add" and/or "git commit -a")
```

Note: En el formato corto hay dos letras: la primera es el estado de lo preparado frente al último commit y la segunda es el de la carpeta frente a lo preparado, según el manual de `git status`. `MM` significa «modificado en las dos comparaciones»: hay una versión preparada y otra más nueva sin preparar. El commit guardó la preparada («Segunda linea») y la tercera línea quedó pendiente.

Por eso se vuelve a preparar y a guardar: el próximo commit la lleva.

---

## Segundo y tercer commit

Preparamos de nuevo y guardamos lo que había quedado pendiente:

```bash
git add nota.txt
git commit -m "Agrega la tercera linea"
```

- `git add nota.txt`: prepara la tercera línea.
- `git commit -m ...`: la guarda con su propio mensaje.

```salida
[master 7164652] Agrega la tercera linea
 1 file changed, 1 insertion(+)
```

Note: Ahora el repositorio tiene tres commits. Cada uno guarda cómo estaba el proyecto en ese momento, con un mensaje que cuenta qué cambió. Sin `root-commit` en el corchete: ese texto solo aparece en el primero.

El ciclo que usaste (cambiar, mirar con `git diff`, preparar con `git add`, guardar con `git commit`) es el corazón del trabajo diario con Git.

---

## Historial compacto: --oneline y -n

Con muchos commits, `git log` se hace largo. Dos opciones ayudan: `--oneline` muestra un commit por línea, y `-n` limita cuántos se muestran:

```bash
git log --oneline
git log -n 2
```

- `git log --oneline`: hash corto y mensaje, una línea por commit.
- `git log -n 2`: solo los dos últimos, en formato completo.

```salida
7164652 Agrega la tercera linea
ec30d89 Agrega la segunda linea
0c4342d Agrega la primera nota
commit 7164652a124288a1ec4b165a6ed6bacd662e1ff4
Author: Estudiante <estudiante@equipo.example>
Date:   Fri Dec 4 03:50:51 2026 +0000

    Agrega la tercera linea

commit ec30d898a123a1913c4994b92edf343ca78b304a
Author: Estudiante <estudiante@equipo.example>
Date:   Fri Dec 4 03:50:51 2026 +0000

    Agrega la segunda linea
```

Note: El más nuevo aparece arriba. Los hashes cortos de `--oneline` son los primeros caracteres de los completos de `git log`: ec30d89 abre ec30d898a123.... En una terminal real, Git agrega a la primera línea el texto `(HEAD -> master)`: según el manual, `log.decorate` está en `auto`, que muestra los nombres cuando la salida va a una terminal. Eso habla de ramas, y se explica en el próximo subtema.

**Probalo vos:** `git log --oneline` en tu repositorio y compará los hashes con `git log`.

---

## Qué cambió en cada commit: --stat y -p

El historial también puede mostrar el contenido de cada cambio. `--stat` resume qué archivos cambiaron y cuántas líneas; `-p` muestra el cambio completo, línea por línea:

```bash
git log --stat -n 1
git log -p -n 1
```

- `git log --stat -n 1`: el último commit, con el resumen de archivos.
- `git log -p -n 1`: el último commit, con su diferencia completa.

```salida
commit 7164652a124288a1ec4b165a6ed6bacd662e1ff4
Author: Estudiante <estudiante@equipo.example>
Date:   Fri Dec 4 03:50:51 2026 +0000

    Agrega la tercera linea

 nota.txt | 1 +
 1 file changed, 1 insertion(+)
commit 7164652a124288a1ec4b165a6ed6bacd662e1ff4
Author: Estudiante <estudiante@equipo.example>
Date:   Fri Dec 4 03:50:51 2026 +0000

    Agrega la tercera linea

diff --git a/nota.txt b/nota.txt
index face5c9..60debf2 100644
--- a/nota.txt
+++ b/nota.txt
@@ -1,2 +1,3 @@
 Primera nota
 Segunda linea
+Tercera linea
```

Note: `-p` usa el mismo formato que `git diff`, que ya sabés leer. `--stat` es útil para una vista rápida: «nota.txt | 1 +» dice que ese archivo tuvo una línea agregada. Las opciones se pueden combinar: por eso `-n 1` limita a un commit en los dos comandos.

Cuando alguien te pregunta «¿qué cambió en esa versión?», `git log -p` es la respuesta.

---

## Cuándo hacer un commit y cómo nombrarlo

Un commit útil guarda una sola idea completa. Pro Git no fija una regla; esta es nuestra orientación:

- **Sí:** cuando terminaste una pequeña tarea que podés describir en una frase; antes de empezar algo arriesgado, para poder volver.
- **No todavía:** a mitad de un cambio que deja el proyecto roto; o mezclando dos temas distintos en un mismo commit.
- **Mensaje:** una frase corta que diga qué hace el cambio, en tiempo presente: «Agrega la tercera linea», no «cambios» ni «arreglé cosas».

> [!EJEMPLO]
> Un mensaje útil dentro de un mes: «Corrige el título del informe». Uno que no sirve: «cambios varios».

Note: Los mensajes sirven para encontrar cosas después. Si en el historial leés «cambios varios» diez veces, no sabés cuál buscar. Commits chicos y con un solo motivo también facilitan deshacer uno sin perder el resto. Si te acordás de la analogía de las copias a mano del subtema anterior: acá cada versión tiene su motivo anotado.

---

## Deshacer: sacar un archivo de la preparación

Si preparaste algo que no querías, `git restore --staged` lo saca de la preparación sin tocar el archivo. Probalo con un cambio equivocado:

```bash
echo "Linea equivocada" >> nota.txt
git add nota.txt
git status
git restore --staged nota.txt
git status
```

- `echo ... >> nota.txt`: un cambio que no queremos guardar.
- `git add nota.txt`: lo prepara por error.
- `git restore --staged nota.txt`: lo saca de la preparación.
- Los dos `git status`: antes y después.

```salida
On branch master
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	modified:   nota.txt

On branch master
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   nota.txt

no changes added to commit (use "git add" and/or "git commit -a")
```

Note: Después de `git restore --staged`, el archivo sigue con la línea equivocada, pero ya no está preparado: volvió a «modificado». Es un paso hacia atrás en los tres estados, sin perder nada. Git mismo te sugiere el comando en el primer `git status`, entre paréntesis.

Pro Git muestra también otras formas de hacer lo mismo, con `git reset`; acá usamos `restore` porque es la que Git recomienda en su propio mensaje.

---

## Deshacer: descartar los cambios de un archivo

Si querés que el archivo vuelva a como estaba en el último commit, `git restore` sin opciones lo hace. Es lo que sigue de la diapositiva anterior:

```bash
git restore nota.txt
git status
cat nota.txt
```

- `git restore nota.txt`: reemplaza el archivo por la versión del último commit.
- `git status`: ahora no queda nada pendiente.
- `cat nota.txt`: el archivo sin la línea equivocada.

```salida
On branch master
nothing to commit, working tree clean
Primera nota
Segunda linea
Tercera linea
```

> [!OJO]
> Este comando no se puede deshacer. Pro Git lo dice así: `git restore <file>` es un comando peligroso, porque cualquier cambio local que hayas hecho en ese archivo se pierde: Git lo reemplaza por la última versión preparada o guardada. Usalo solo cuando estés seguro de no querer esos cambios.

Note: La diferencia con la diapositiva anterior es clave: `--staged` solo toca la preparación; sin esa opción, toca tu archivo. Y como los cambios sin guardar no están en ningún commit, Git no tiene dónde recuperarlos. En cambio, lo que ya fue guardado en un commit es muy difícil de perder.

Ante la duda, hacé primero un commit con el cambio y deshacelo después: así queda registrado.

---

## Deshacer: corregir el último commit

Si el mensaje del último commit quedó mal, o te olvidaste algo, `git commit --amend` lo reemplaza por uno nuevo. Con `-m` le das el mensaje corregido:

```bash
git commit --amend -m "Agrega la tercera linea a la nota"
git log --oneline
```

- `git commit --amend -m ...`: rehace el último commit con ese mensaje.
- `git log --oneline`: la historia resultante.

```salida
[master 9106868] Agrega la tercera linea a la nota
 Date: Fri Dec 4 03:50:51 2026 +0000
 1 file changed, 1 insertion(+)
9106868 Agrega la tercera linea a la nota
ec30d89 Agrega la segunda linea
0c4342d Agrega la primera nota
```

> [!OJO]
> Pro Git advierte: solo corregí commits que todavía son locales y que no compartiste con nadie. Un commit corregido tiene un hash nuevo (`7164652` pasó a ser `9106868`): es otro commit que reemplaza al anterior.

Note: Git no modificó el commit anterior: creó uno nuevo, con otro hash, que ocupa su lugar. Por eso conviene no hacerlo con commits que ya compartiste con otras personas: quedarían con una historia distinta a la tuya. Compartir cambios se ve más adelante en la unidad.

Si además de cambiar el mensaje querés sumar un cambio olvidado, lo preparás con `git add` y luego hacés `git commit --amend`.

---

## Ejemplo guiado: un repositorio nuevo de principio a fin

Juntá todo en un proyecto nuevo: una carpeta de recetas con dos commits. Salí de la carpeta anterior y empezá de cero:

```bash
cd ..
mkdir recetas
cd recetas
git init -q
git config user.name Estudiante
git config user.email estudiante@equipo.example
echo "Pan" > receta.txt
git add receta.txt
git commit -m "Agrega la receta del pan"
echo "Harina" >> receta.txt
git diff
git add receta.txt
git commit -m "Agrega los ingredientes"
git log --oneline
cd ../diario
```

- `git init -q`: crea el repositorio y solo muestra errores y avisos (`-q` es por *quiet*).
- Las dos líneas con `git config`: la identidad, solo para este repositorio.
- El resto repite el ciclo: crear, preparar, guardar, cambiar, mirar, preparar, guardar, y revisar el historial.
- `cd ../diario`: vuelve a la carpeta anterior.

```salida
[master (root-commit) 5ed7545] Agrega la receta del pan
 1 file changed, 1 insertion(+)
 create mode 100644 receta.txt
diff --git a/receta.txt b/receta.txt
index edfcd5a..e9a5e8b 100644
--- a/receta.txt
+++ b/receta.txt
@@ -1 +1,2 @@
 Pan
+Harina
[master d0a9349] Agrega los ingredientes
 1 file changed, 1 insertion(+)
d0a9349 Agrega los ingredientes
5ed7545 Agrega la receta del pan
```

Note: Los hashes que ves acá son los de esta ejecución; los tuyos serán otros. Observá que el diario y las recetas son dos repositorios independientes: cada uno tiene su propia carpeta `.git` y su propia historia. Los comandos de Git trabajan sobre el repositorio de la carpeta donde estás.

---

## Lectura

Antes de las consignas, leé las fuentes oficiales. Son gratuitas y están en inglés. Las cuatro primeras son del libro Pro Git y la quinta es el tutorial de la documentación de Git:

- {{ref:pg-repositorio}}
- {{ref:pg-grabar}}
- {{ref:pg-historial}}
- {{ref:pg-deshacer}}
- {{ref:gt-tutorial}}

Y una práctica opcional, dentro del navegador:

- {{ref:lgb-commits}}

Note: Leelas en ese orden. Si alguna sección habla de clonar, ramas o servidores remotos, saltala: todavía no lo vemos. Cada una repite con otras palabras lo que ya practicaste; si algo no coincide con tu pantalla, probablemente sea la versión de Git.

---

## Errores frecuentes: guardar sin preparar

El error más común es cambiar un archivo, correr `git commit` y que no se guarde nada. O escribir mal el nombre de un archivo. Los dos se leen directamente en el mensaje:

```bash
echo "Linea nueva" >> nota.txt
git commit -m "Linea nueva"
git restore noexiste.txt
git restore nota.txt
```

- `echo ... >> nota.txt`: un cambio nuevo.
- `git commit -m ...`: falta `git add` antes.
- `git restore noexiste.txt`: un archivo que Git no conoce.
- `git restore nota.txt`: dejar el archivo como estaba (descarta la línea de prueba).

```salida
On branch master
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   nota.txt

no changes added to commit (use "git add" and/or "git commit -a")
error: pathspec 'noexiste.txt' did not match any file(s) known to git
```

Note: El primer mensaje es el mismo que ya viste en `git status`: el archivo está modificado, pero no preparado, así que el commit no tiene qué guardar. El segundo error dice que Git no conoce ningún archivo con ese nombre: revisá el nombre con `ls` y `git status`. Una buena costumbre es correr `git status` antes de cada `git commit`.

Tener presentes los estados «modificado» y «preparado» resuelve la mayoría de los atascos.

---

## Errores frecuentes: Git no sabe quién sos

Si no hay identidad configurada, `git commit` se niega a guardar. Lo provocamos en un repositorio de prueba, sin identidad:

```bash
cd ..
mkdir prueba
cd prueba
git init -q
echo uno > a.txt
git add a.txt
git commit -m "Primero"
cd ../diario
```

- `mkdir prueba`, `cd prueba`, `git init -q`: un repositorio nuevo, sin identidad.
- `echo uno > a.txt`, `git add a.txt`: un archivo preparado.
- `git commit -m "Primero"`: intenta guardar.
- `cd ../diario`: vuelve a la carpeta anterior.

```salida
Author identity unknown

*** Please tell me who you are.

Run

  git config --global user.email "you@example.com"
  git config --global user.name "Your Name"

to set your account's default identity.
Omit --global to set the identity only in this repository.

fatal: empty ident name (for <estudiante@equipo>) not allowed
```

> [!OJO]
> Git arma el nombre entre `<` y `>` con tu usuario y el nombre de tu computadora, así que en tu pantalla será otro. En tu máquina, si ya configuraste tu identidad en el nivel global, este error no aparece.

Note: La solución está en el propio mensaje: configurar `user.name` y `user.email`, con `--global` para toda tu cuenta o sin `--global` solo para este repositorio. El texto «Omit --global to set the identity only in this repository» confirma lo que viste en las diapositivas de niveles. No pasa nada grave: el archivo sigue preparado, y al configurar la identidad se vuelve a correr el mismo comando.

---

## Consignas

Se hacen en tu Ubuntu, en una carpeta propia dentro de tu carpeta de práctica y en repositorios que crees vos, sin copiar y pegar de acá.

1. Predecir qué muestra `git status` después de una serie de cambios.
2. Provocar a propósito tres errores distintos al registrar cambios y diagnosticarlos.
3. Explicar con un ejemplo propio la diferencia entre `git diff` y `git diff --staged`.
4. Crear un repositorio con tres commits de mensajes claros y mostrar su historial.
5. Cometer un error a propósito y deshacerlo de tres formas distintas.

Note: Cada consigna dice qué entregar. Trabajá siempre en repositorios que creaste vos, dentro de tu carpeta de práctica, y corré `git status` antes de cada paso para saber dónde estás. Ninguna toca archivos que vos no hayas creado en la consigna.

---

## Cierre

Hoy usaste Git de verdad: creaste un repositorio, registraste cambios y revisaste y corregiste lo que guardaste.

- `git init` crea el repositorio; `git status` te cuenta el estado y te sugiere el siguiente paso.
- El ciclo es: cambiar, mirar con `git diff`, preparar con `git add`, guardar con `git commit -m`.
- `git log` muestra el historial; `--oneline`, `-n`, `--stat` y `-p` lo ajustan.
- Se deshace con `git restore --staged` (saca de la preparación), `git restore` (descarta cambios, sin vuelta atrás) y `git commit --amend` (corrige el último commit).

Note: Todavía trabajaste con una sola línea de historia y sin compartirla. En el próximo subtema vas a ver cómo se hacen versiones paralelas del proyecto y cómo se juntan. Antes de seguir, comprobá que podés crear un repositorio de cero y hacer dos commits sin mirar esta presentación.
