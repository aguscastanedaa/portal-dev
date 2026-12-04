# Esquema del subtema 7: e0-git-commits-historial

Escrito siguiendo `docs/contenido/procedimiento-subtema.md`. Estado: borrador.

## B1. Lector, alcance y entorno

**Fila de `docs/referencia/e0-subtemas.md`:** n.º 7, `e0-git-commits-historial`, «Crear un repositorio, registrar cambios, ver el historial, deshacer», nivel F, Requiere: subtema 6 y `e0-terminal-archivos-comandos`, 90 min. Fuentes propuestas: Pro Git cap. 2 («Getting a Git Repository», «Recording Changes to the Repository» y los apartados de historial y deshacer) y la clase 5 del Missing Semester (✱, no se usa como lectura).

**Título:** «Repositorio, cambios, historia y cómo deshacer» (reemplaza al provisorio «Commits e historial»).

**Lector:** quien terminó el subtema 6 (qué es Git, los tres estados, `git config`, ayuda). Se usa `>` y `>>` de redirección: por eso `requiere` declara también `e0-terminal-redireccion-pipes`.

| Entra | No entra |
| --- | --- |
| `git init`, `.git`, `git status` (completo y `-s`) | `git clone`, remotos, `push`, `pull`, GitHub |
| `git add`, `git commit -m`, mensajes de commit | Ramas, fusión, conflictos, HEAD (se citan solo como «próximo subtema» donde Git los muestra) |
| `git diff`, `git diff --staged` | `git rm`, `git mv`, `.gitignore`, `git commit -a` |
| `git log` con `--oneline`, `-n`, `--stat`, `-p` | `git reset`, `git checkout`, `git revert`, `stash` |
| `git restore --staged`, `git restore`, `git commit --amend` | Formatos y filtros avanzados de `git log` |

**Entorno:** carpeta temporal de Linux con `HOME` propio, `GIT_CONFIG_GLOBAL=/dev/null`, `GIT_EDITOR=true`, sin `--global`, repositorios de práctica `diario`, `recetas` y `prueba` creados dentro de la carpeta temporal. Sin remotos, sin GitHub, sin instalar nada.

## B2. Esquema diapositiva por diapositiva

| N.º | Título | Términos nuevos | Palabras |
| --- | --- | --- | --- |
| 1 | Tu primer repositorio: registrar cambios y ver la historia | — | 209 |
| 2 | El punto de partida: una carpeta sin Git | — | 149 |
| 3 | Crear un repositorio: git init | — | 239 |
| 4 | Mirar el estado: git status | — | 138 |
| 5 | Un archivo nuevo, sin seguimiento | seguimiento | 175 |
| 6 | ¿Ya sabe Git quién sos? | — | 213 |
| 7 | Preparar un archivo: git add | — | 163 |
| 8 | Guardar: git commit | mensaje-de-commit | 172 |
| 9 | Ver la historia: git log | historial | 116 |
| 10 | Un cambio nuevo en el archivo | — | 170 |
| 11 | Ver qué cambió: git diff | diferencia | 164 |
| 12 | Después de preparar: git diff --staged | — | 150 |
| 13 | Si el archivo cambia después de preparar | — | 224 |
| 14 | Segundo y tercer commit | — | 121 |
| 15 | Historial compacto: --oneline y -n | — | 194 |
| 16 | Qué cambió en cada commit: --stat y -p | — | 199 |
| 17 | Cuándo hacer un commit y cómo nombrarlo | — | 164 |
| 18 | Deshacer: sacar un archivo de la preparación | — | 219 |
| 19 | Deshacer: descartar los cambios de un archivo | — | 206 |
| 20 | Deshacer: corregir el último commit | — | 215 |
| 21 | Ejemplo guiado: un repositorio nuevo de principio a fin | — | 243 |
| 22 | Lectura | — | 96 |
| 23 | Errores frecuentes: guardar sin preparar | — | 227 |
| 24 | Errores frecuentes: Git no sabe quién sos | — | 244 |
| 25 | Consignas | — | 136 |
| 26 | Cierre | — | 143 |

Duración (0,5 min por diapositiva + 1 min cada 130 palabras, con el contador de la verificación): 26 diapositivas y 4689 palabras = **49.1 min**. El validador la estima algo menos y no avisa. `minutosEstimados` es 100 (presentación, lectura de cinco secciones y cinco consignas); con 90 el validador avisaba que la presentación pasaba la mitad (R12).

| Término | Definido en | Marca en | ¿Usado antes? |
| --- | --- | --- | --- |
| seguimiento | 5 | 5 | no |
| mensaje-de-commit | 8 | 8 | no |
| historial | 9 | 9 | no |
| diferencia | 11 | 11 | no |

Términos del subtema 6 reutilizados: repositorio, commit, área de preparación, hash, instantánea, nivel de configuración.

## B3. Glosario borrador

Ver `content/datos/glosario.yaml` (cuatro términos nuevos: seguimiento, mensaje de commit, historial, diferencia).

## B4. Referencias

Verificadas abriendo las fuentes el 2026-12-04: Pro Git 2.1 a 2.4 (recurso `pro-git`, gratuito: «Getting a Git Repository», «Recording Changes to the Repository», «Viewing the Commit History», «Undoing Things», con la advertencia «`git restore <file>` is a dangerous command» y «Only amend commits that are still local and have not been pushed somewhere»); gittutorial (recurso `git-gittutorial`, gratuito, secciones «Importing a new project», «Making changes», «Viewing project history»); Learn Git Branching (recurso `learn-git-branching`, gratuito, primer nivel «Introduction to Git Commits»), solo **opcional**. No se agregó ningún recurso al catálogo. Las cinco obligatorias son de recursos con `acceso: gratuito`.

## B5. Consignas

Cinco, en `subtema.md`: predecir (secuencia con `git status -s`), romper (tres errores seguros), explicar (`git diff` y `git diff --staged` con ejemplo propio), implementar (repositorio con tres commits) e implementar (equivocarse y deshacer de tres maneras). Las soluciones posibles se ejecutaron en Ubuntu (ver B7).

## B6. Preguntas del cuestionario

Tres en `content/unidades/e0-git/cuestionario.yaml` (q4 a q6), correctas en b, d y a; la correcta no es la más larga en ninguna:

```yaml
  - id: q4
    subtema: e0-git-commits-historial
    tipo: razonamiento
    enunciado: "Preparaste nota.txt con git add y después le agregaste otra línea sin volver a prepararlo. Corrés git commit -m \"Guarda\". ¿Qué entra en el commit?"
    correcta: b
    explicacion: "git add prepara el archivo tal como está en ese momento. El commit guarda esa versión preparada; lo que escribiste después queda como modificado sin preparar, y entra en el próximo commit si lo preparás."
    opciones:
      - id: a
        texto: "El archivo con las dos líneas, porque git commit lee lo que hay en la carpeta"
        error: "Cree que el commit toma la carpeta, cuando guarda solo lo que está en el área de preparación."
      - id: b
        texto: "La versión que preparaste; la línea nueva queda modificada y sin preparar"
      - id: c
        texto: "Nada, porque el archivo cambió después de prepararlo y Git cancela el commit"
        error: "Cree que un cambio posterior invalida lo preparado; Git guarda la versión preparada y deja la nueva pendiente."
      - id: d
        texto: "Solo la línea nueva, porque es el cambio más reciente del archivo"
        error: "Confunde lo más reciente con lo preparado: el commit lleva la versión preparada, no la última."
  - id: q5
    subtema: e0-git-commits-historial
    tipo: razonamiento
    enunciado: "Cambiaste un archivo por error y todavía no lo preparaste. Querés que vuelva a como estaba en el último commit. ¿Qué hacés y qué consecuencia tiene?"
    correcta: d
    explicacion: "git restore sobre el archivo lo reemplaza por la versión guardada. Como los cambios sin guardar no están en ningún commit, no hay forma de recuperarlos después."
    opciones:
      - id: a
        texto: "git restore --staged nota.txt, que descarta el cambio sin riesgo alguno"
        error: "--staged solo saca el archivo de la preparación; el archivo conserva su cambio."
      - id: b
        texto: "git commit --amend, que reemplaza el cambio por el del commit anterior"
        error: "--amend rehace el último commit con lo preparado; no toca los cambios sin preparar."
      - id: c
        texto: "git add nota.txt, que deja el archivo como estaba en el último commit"
        error: "git add prepara el cambio para guardarlo, es lo contrario de descartarlo."
      - id: d
        texto: "git restore nota.txt, que descarta el cambio y no se puede recuperar"
  - id: q6
    subtema: e0-git-commits-historial
    tipo: razonamiento
    enunciado: "Estás en una carpeta que no es un repositorio ni está dentro de uno. Escribís git log. ¿Qué pasa?"
    correcta: a
    explicacion: "Git solo muestra historial dentro de un repositorio. Fuera de uno responde con un error fatal y un código de salida distinto de cero. Para tener un repositorio hay que crearlo con git init."
    opciones:
      - id: a
        texto: "Un error fatal que dice que no es un repositorio, con código de salida distinto de cero"
      - id: b
        texto: "Git muestra un historial vacío, como si el repositorio todavía no tuviera ningún commit"
        error: "Confunde «sin repositorio» con «repositorio sin commits»: en el primer caso Git ni siquiera tiene dónde buscar."
      - id: c
        texto: "Git crea un repositorio nuevo en esa carpeta y muestra el historial de ese repositorio"
        error: "Cree que Git crea repositorios por su cuenta; solo git init lo hace."
      - id: d
        texto: "Git busca los archivos de la carpeta y muestra cada uno como si fuera un commit del historial"
        error: "Cree que el historial sale de los archivos; sale de los commits guardados en .git."
```

## B7. Verificación de comandos

Los bloques `bash` se extrajeron de la presentación y se ejecutaron en Ubuntu (Git 2.53.0) con `sesion.sh` en una carpeta temporal con `HOME` propio y sin configuración global. Las salidas del texto se reemplazaron por las reales y un programa comprobó que son iguales, que los comandos del texto son exactamente los ejecutados y que todo hash del texto está en la transcripción. Los hashes y las fechas se muestran como salieron: en cada máquina serán distintos.

**Dos ajustes a la transcripción, y solo esos:** la ruta temporal `/tmp/verif-c3.XXXXXX/home/estudiante` se escribe `/home/estudiante`, y el nombre que Git arma con el usuario real y la computadora real en el error «empty ident name» se escribe `estudiante@equipo`, para no publicar datos reales.

**Al final:** la carpeta temporal ya no existe y `~/.bash_history` quedó igual (998 bytes, fecha 1796166860, suma 1c44e2f5ee1fe5b0b28e99537c2ee7df).

**No probado:** nada que dependa de un servicio externo; el texto no usa remotos. Tampoco se probó el editor que Git abre al hacer `git commit` sin `-m` (el texto solo avisa que lo abre) ni el lector paginado del historial.

Transcripción de las diapositivas:

```
## diapositiva 2
estudiante@equipo:~/practica$ mkdir diario
estudiante@equipo:~/practica$ cd diario
estudiante@equipo:~/practica/diario$ git status
fatal: not a git repository (or any parent up to mount point /)
Stopping at filesystem boundary (GIT_DISCOVERY_ACROSS_FILESYSTEM not set).
## diapositiva 3
estudiante@equipo:~/practica/diario$ git init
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
estudiante@equipo:~/practica/diario$ ls -a
.
..
.git
## diapositiva 4
estudiante@equipo:~/practica/diario$ git status
On branch master

No commits yet

nothing to commit (create/copy files and use "git add" to track)
## diapositiva 5
estudiante@equipo:~/practica/diario$ echo "Primera nota" > nota.txt
estudiante@equipo:~/practica/diario$ git status
On branch master

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	nota.txt

nothing added to commit but untracked files present (use "git add" to track)
estudiante@equipo:~/practica/diario$ git status -s
?? nota.txt
## diapositiva 6
estudiante@equipo:~/practica/diario$ git config --get user.name
estudiante@equipo:~/practica/diario$ git config --get user.email
estudiante@equipo:~/practica/diario$ git config user.name Estudiante
estudiante@equipo:~/practica/diario$ git config user.email estudiante@equipo.example
estudiante@equipo:~/practica/diario$ git config --list --show-origin
file:.git/config	core.repositoryformatversion=0
file:.git/config	core.filemode=true
file:.git/config	core.bare=false
file:.git/config	core.logallrefupdates=true
file:.git/config	user.name=Estudiante
file:.git/config	user.email=estudiante@equipo.example
## diapositiva 7
estudiante@equipo:~/practica/diario$ git add nota.txt
estudiante@equipo:~/practica/diario$ git status
On branch master

No commits yet

Changes to be committed:
  (use "git rm --cached <file>..." to unstage)
	new file:   nota.txt

## diapositiva 8
estudiante@equipo:~/practica/diario$ git commit -m "Agrega la primera nota"
[master (root-commit) 0c4342d] Agrega la primera nota
 1 file changed, 1 insertion(+)
 create mode 100644 nota.txt
estudiante@equipo:~/practica/diario$ git status
On branch master
nothing to commit, working tree clean
## diapositiva 9
estudiante@equipo:~/practica/diario$ git log
commit 0c4342d350f6a740f2196f3a6ecf906c456b935e
Author: Estudiante <estudiante@equipo.example>
Date:   Fri Dec 4 03:50:51 2026 +0000

    Agrega la primera nota
## diapositiva 10
estudiante@equipo:~/practica/diario$ echo "Segunda linea" >> nota.txt
estudiante@equipo:~/practica/diario$ git status
On branch master
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   nota.txt

no changes added to commit (use "git add" and/or "git commit -a")
## diapositiva 11
estudiante@equipo:~/practica/diario$ git diff
diff --git a/nota.txt b/nota.txt
index 59e9e32..face5c9 100644
--- a/nota.txt
+++ b/nota.txt
@@ -1 +1,2 @@
 Primera nota
+Segunda linea
## diapositiva 12
estudiante@equipo:~/practica/diario$ git add nota.txt
estudiante@equipo:~/practica/diario$ git diff
estudiante@equipo:~/practica/diario$ git diff --staged
diff --git a/nota.txt b/nota.txt
index 59e9e32..face5c9 100644
--- a/nota.txt
+++ b/nota.txt
@@ -1 +1,2 @@
 Primera nota
+Segunda linea
## diapositiva 13
estudiante@equipo:~/practica/diario$ echo "Tercera linea" >> nota.txt
estudiante@equipo:~/practica/diario$ git status -s
MM nota.txt
estudiante@equipo:~/practica/diario$ git commit -m "Agrega la segunda linea"
[master ec30d89] Agrega la segunda linea
 1 file changed, 1 insertion(+)
estudiante@equipo:~/practica/diario$ git status
On branch master
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   nota.txt

no changes added to commit (use "git add" and/or "git commit -a")
## diapositiva 14
estudiante@equipo:~/practica/diario$ git add nota.txt
estudiante@equipo:~/practica/diario$ git commit -m "Agrega la tercera linea"
[master 7164652] Agrega la tercera linea
 1 file changed, 1 insertion(+)
## diapositiva 15
estudiante@equipo:~/practica/diario$ git log --oneline
7164652 Agrega la tercera linea
ec30d89 Agrega la segunda linea
0c4342d Agrega la primera nota
estudiante@equipo:~/practica/diario$ git log -n 2
commit 7164652a124288a1ec4b165a6ed6bacd662e1ff4
Author: Estudiante <estudiante@equipo.example>
Date:   Fri Dec 4 03:50:51 2026 +0000

    Agrega la tercera linea

commit ec30d898a123a1913c4994b92edf343ca78b304a
Author: Estudiante <estudiante@equipo.example>
Date:   Fri Dec 4 03:50:51 2026 +0000

    Agrega la segunda linea
## diapositiva 16
estudiante@equipo:~/practica/diario$ git log --stat -n 1
commit 7164652a124288a1ec4b165a6ed6bacd662e1ff4
Author: Estudiante <estudiante@equipo.example>
Date:   Fri Dec 4 03:50:51 2026 +0000

    Agrega la tercera linea

 nota.txt | 1 +
 1 file changed, 1 insertion(+)
estudiante@equipo:~/practica/diario$ git log -p -n 1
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
## diapositiva 18
estudiante@equipo:~/practica/diario$ echo "Linea equivocada" >> nota.txt
estudiante@equipo:~/practica/diario$ git add nota.txt
estudiante@equipo:~/practica/diario$ git status
On branch master
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	modified:   nota.txt

estudiante@equipo:~/practica/diario$ git restore --staged nota.txt
estudiante@equipo:~/practica/diario$ git status
On branch master
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   nota.txt

no changes added to commit (use "git add" and/or "git commit -a")
## diapositiva 19
estudiante@equipo:~/practica/diario$ git restore nota.txt
estudiante@equipo:~/practica/diario$ git status
On branch master
nothing to commit, working tree clean
estudiante@equipo:~/practica/diario$ cat nota.txt
Primera nota
Segunda linea
Tercera linea
## diapositiva 20
estudiante@equipo:~/practica/diario$ git commit --amend -m "Agrega la tercera linea a la nota"
[master 9106868] Agrega la tercera linea a la nota
 Date: Fri Dec 4 03:50:51 2026 +0000
 1 file changed, 1 insertion(+)
estudiante@equipo:~/practica/diario$ git log --oneline
9106868 Agrega la tercera linea a la nota
ec30d89 Agrega la segunda linea
0c4342d Agrega la primera nota
## diapositiva 21
estudiante@equipo:~/practica/diario$ cd ..
estudiante@equipo:~/practica$ mkdir recetas
estudiante@equipo:~/practica$ cd recetas
estudiante@equipo:~/practica/recetas$ git init -q
estudiante@equipo:~/practica/recetas$ git config user.name Estudiante
estudiante@equipo:~/practica/recetas$ git config user.email estudiante@equipo.example
estudiante@equipo:~/practica/recetas$ echo "Pan" > receta.txt
estudiante@equipo:~/practica/recetas$ git add receta.txt
estudiante@equipo:~/practica/recetas$ git commit -m "Agrega la receta del pan"
[master (root-commit) 5ed7545] Agrega la receta del pan
 1 file changed, 1 insertion(+)
 create mode 100644 receta.txt
estudiante@equipo:~/practica/recetas$ echo "Harina" >> receta.txt
estudiante@equipo:~/practica/recetas$ git diff
diff --git a/receta.txt b/receta.txt
index edfcd5a..e9a5e8b 100644
--- a/receta.txt
+++ b/receta.txt
@@ -1 +1,2 @@
 Pan
+Harina
estudiante@equipo:~/practica/recetas$ git add receta.txt
estudiante@equipo:~/practica/recetas$ git commit -m "Agrega los ingredientes"
[master d0a9349] Agrega los ingredientes
 1 file changed, 1 insertion(+)
estudiante@equipo:~/practica/recetas$ git log --oneline
d0a9349 Agrega los ingredientes
5ed7545 Agrega la receta del pan
estudiante@equipo:~/practica/recetas$ cd ../diario
## diapositiva 23
estudiante@equipo:~/practica/diario$ echo "Linea nueva" >> nota.txt
estudiante@equipo:~/practica/diario$ git commit -m "Linea nueva"
On branch master
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   nota.txt

no changes added to commit (use "git add" and/or "git commit -a")
estudiante@equipo:~/practica/diario$ git restore noexiste.txt
error: pathspec 'noexiste.txt' did not match any file(s) known to git
estudiante@equipo:~/practica/diario$ git restore nota.txt
## diapositiva 24
estudiante@equipo:~/practica/diario$ cd ..
estudiante@equipo:~/practica$ mkdir prueba
estudiante@equipo:~/practica$ cd prueba
estudiante@equipo:~/practica/prueba$ git init -q
estudiante@equipo:~/practica/prueba$ echo uno > a.txt
estudiante@equipo:~/practica/prueba$ git add a.txt
estudiante@equipo:~/practica/prueba$ git commit -m "Primero"
Author identity unknown

*** Please tell me who you are.

Run

  git config --global user.email "you@example.com"
  git config --global user.name "Your Name"

to set your account's default identity.
Omit --global to set the identity only in this repository.

fatal: empty ident name (for <estudiante@equipo>) not allowed
estudiante@equipo:~/practica/prueba$ cd ../diario
## extra
estudiante@equipo:~/practica/diario$ git log --oneline --decorate -n 1
9106868 (HEAD -> master) Agrega la tercera linea a la nota
## carpeta temporal eliminada: /tmp/verif-c3.0In8m2 ya no existe
```

Transcripción de una posible resolución de las consignas 1, 2, 3 y 5 (la 4 repite el ciclo de la presentación):

```
## consigna 1
estudiante@equipo:~/practica$ mkdir consigna1
estudiante@equipo:~/practica$ cd consigna1
estudiante@equipo:~/practica/consigna1$ git init -q
estudiante@equipo:~/practica/consigna1$ git config user.name Estudiante
estudiante@equipo:~/practica/consigna1$ git config user.email estudiante@equipo.example
estudiante@equipo:~/practica/consigna1$ echo uno > a.txt
estudiante@equipo:~/practica/consigna1$ git add a.txt
estudiante@equipo:~/practica/consigna1$ echo dos >> a.txt
estudiante@equipo:~/practica/consigna1$ git status -s
AM a.txt
estudiante@equipo:~/practica/consigna1$ git diff --staged
diff --git a/a.txt b/a.txt
new file mode 100644
index 0000000..e438487
--- /dev/null
+++ b/a.txt
@@ -0,0 +1 @@
+uno
estudiante@equipo:~/practica/consigna1$ git commit -m "Primero"
[master (root-commit) e84f97a] Primero
 1 file changed, 1 insertion(+)
 create mode 100644 a.txt
estudiante@equipo:~/practica/consigna1$ git status -s
 M a.txt
estudiante@equipo:~/practica/consigna1$ git log --oneline
e84f97a Primero
estudiante@equipo:~/practica/consigna1$ cd ..
## consigna 2
estudiante@equipo:~/practica$ mkdir consigna2
estudiante@equipo:~/practica$ cd consigna2
estudiante@equipo:~/practica/consigna2$ git init -q
estudiante@equipo:~/practica/consigna2$ git config user.name Estudiante
estudiante@equipo:~/practica/consigna2$ git config user.email estudiante@equipo.example
estudiante@equipo:~/practica/consigna2$ git commit -m "Nada"
On branch master

Initial commit

nothing to commit (create/copy files and use "git add" to track)
estudiante@equipo:~/practica/consigna2$ echo $?
1
estudiante@equipo:~/practica/consigna2$ git log
fatal: your current branch 'master' does not have any commits yet
estudiante@equipo:~/practica/consigna2$ echo $?
128
estudiante@equipo:~/practica/consigna2$ cd ..
estudiante@equipo:~/practica$ git status
fatal: not a git repository (or any parent up to mount point /)
Stopping at filesystem boundary (GIT_DISCOVERY_ACROSS_FILESYSTEM not set).
estudiante@equipo:~/practica$ echo $?
128
estudiante@equipo:~/practica$ cd consigna2
estudiante@equipo:~/practica/consigna2$ echo hola > h.txt
estudiante@equipo:~/practica/consigna2$ git add h.txt
estudiante@equipo:~/practica/consigna2$ git commit -m "Con h"
[master (root-commit) 85b0582] Con h
 1 file changed, 1 insertion(+)
 create mode 100644 h.txt
estudiante@equipo:~/practica/consigna2$ cd ..
## consigna 3
estudiante@equipo:~/practica$ mkdir consigna3
estudiante@equipo:~/practica$ cd consigna3
estudiante@equipo:~/practica/consigna3$ git init -q
estudiante@equipo:~/practica/consigna3$ git config user.name Estudiante
estudiante@equipo:~/practica/consigna3$ git config user.email estudiante@equipo.example
estudiante@equipo:~/practica/consigna3$ echo manzana > fruta.txt
estudiante@equipo:~/practica/consigna3$ git add fruta.txt
estudiante@equipo:~/practica/consigna3$ git commit -m "Agrega fruta"
[master (root-commit) 9c7ab71] Agrega fruta
 1 file changed, 1 insertion(+)
 create mode 100644 fruta.txt
estudiante@equipo:~/practica/consigna3$ echo pera >> fruta.txt
estudiante@equipo:~/practica/consigna3$ git diff
diff --git a/fruta.txt b/fruta.txt
index 5e9a329..bb88fe6 100644
--- a/fruta.txt
+++ b/fruta.txt
@@ -1 +1,2 @@
 manzana
+pera
estudiante@equipo:~/practica/consigna3$ git diff --staged
estudiante@equipo:~/practica/consigna3$ git add fruta.txt
estudiante@equipo:~/practica/consigna3$ git diff
estudiante@equipo:~/practica/consigna3$ git diff --staged
diff --git a/fruta.txt b/fruta.txt
index 5e9a329..bb88fe6 100644
--- a/fruta.txt
+++ b/fruta.txt
@@ -1 +1,2 @@
 manzana
+pera
estudiante@equipo:~/practica/consigna3$ echo uva >> fruta.txt
estudiante@equipo:~/practica/consigna3$ git diff
diff --git a/fruta.txt b/fruta.txt
index bb88fe6..96dadc5 100644
--- a/fruta.txt
+++ b/fruta.txt
@@ -1,2 +1,3 @@
 manzana
 pera
+uva
estudiante@equipo:~/practica/consigna3$ git diff --staged
diff --git a/fruta.txt b/fruta.txt
index 5e9a329..bb88fe6 100644
--- a/fruta.txt
+++ b/fruta.txt
@@ -1 +1,2 @@
 manzana
+pera
estudiante@equipo:~/practica/consigna3$ cd ..
## consigna 5
estudiante@equipo:~/practica$ mkdir consigna5
estudiante@equipo:~/practica$ cd consigna5
estudiante@equipo:~/practica/consigna5$ git init -q
estudiante@equipo:~/practica/consigna5$ git config user.name Estudiante
estudiante@equipo:~/practica/consigna5$ git config user.email estudiante@equipo.example
estudiante@equipo:~/practica/consigna5$ echo a > t.txt
estudiante@equipo:~/practica/consigna5$ git add t.txt
estudiante@equipo:~/practica/consigna5$ git commit -m "Primero"
[master (root-commit) 3dddc73] Primero
 1 file changed, 1 insertion(+)
 create mode 100644 t.txt
estudiante@equipo:~/practica/consigna5$ echo b >> t.txt
estudiante@equipo:~/practica/consigna5$ git add t.txt
estudiante@equipo:~/practica/consigna5$ git commit -m "Segundo con eror"
[master dd0db25] Segundo con eror
 1 file changed, 1 insertion(+)
estudiante@equipo:~/practica/consigna5$ echo basura >> t.txt
estudiante@equipo:~/practica/consigna5$ git add t.txt
estudiante@equipo:~/practica/consigna5$ git restore --staged t.txt
estudiante@equipo:~/practica/consigna5$ git restore t.txt
estudiante@equipo:~/practica/consigna5$ git commit --amend -m "Segundo sin error"
[master 52fb0f8] Segundo sin error
 Date: Fri Dec 4 03:53:46 2026 +0000
 1 file changed, 1 insertion(+)
estudiante@equipo:~/practica/consigna5$ git log --oneline
52fb0f8 Segundo sin error
3dddc73 Primero
estudiante@equipo:~/practica/consigna5$ git status
On branch master
nothing to commit, working tree clean
estudiante@equipo:~/practica/consigna5$ cd ..
## carpeta temporal eliminada: /tmp/verif-c3.ZuTujB ya no existe
```

## B8. Decisiones y dudas

- Título real distinto del provisorio; `requiere` ampliado con `e0-terminal-redireccion-pipes` (se usa `>>`).
- `git init` muestra un aviso largo sobre el nombre de la rama inicial; se muestra completo, real, y se remite al próximo subtema. Lo mismo con «On branch master» y con `(HEAD -> master)`, que una terminal agrega a `git log --oneline` (según el manual, `log.decorate` está en `auto`; con salida a archivo no aparece, y por eso la transcripción no lo tiene).
- La identidad se pone a nivel local (`git config user.name`) para no tocar la configuración global; así se ve también el origen `file:.git/config`.
- `.gitignore`, `git rm`, `git mv` y `git commit -a` quedan fuera: el alcance pide registrar, ver y deshacer.
- `git reset` y `git checkout` aparecen solo como lo que Pro Git muestra y acá no se usa.
- Duda: la duración de la presentación está cerca del tope de 50 minutos; si el usuario prefiere, se parte el subtema en dos.
