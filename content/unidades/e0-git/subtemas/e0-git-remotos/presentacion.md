# Trabajar con otras personas: copias del repositorio y cómo reconoce GitHub quién sos

Ya sabés guardar cambios y trabajar en versiones paralelas, todo en tu máquina. Acá vas a compartir un proyecto: tener copias en otros lugares, mandar y traer cambios, y entender cómo un servicio como GitHub reconoce que sos vos sin pedirte una contraseña en cada envío.

Al terminar vas a poder:

- armar una copia compartida de un repositorio y obtener otra copia propia;
- mandar tus cambios y traer los de otra persona;
- resolver el caso en que tu envío es rechazado porque otra persona se adelantó;
- crear los dos archivos con que un servicio te reconoce y saber cuál se comparte.

Todo se practica en tu máquina, sin cuentas ni conexión a internet. Lo que depende de una cuenta de GitHub se explica según su documentación oficial y está marcado como no probado.

Note: **Por qué importa:** trabajar con otras personas, o con vos mismo desde dos computadoras, es el uso más común de Git. Y casi cualquier servicio donde alojes tu código te va a pedir esta forma de identificarte.

**Qué necesitás saber:** el subtema anterior (ramas y `git merge`), y de la terminal, `mkdir`, `cd`, `ls`, `echo` con `>` y `cat`; los permisos de `ls -l` son los del subtema 4.

**Tiempo previsto:** unos 100 minutos entre presentación, lectura y consignas.

> [!OJO]
> Todo se practica en carpetas nuevas de tu carpeta de práctica. No uses carpetas fuera de la de práctica ni toques tu configuración global de Git.

---

## Compartir un proyecto

Hasta ahora tu repositorio vive en una sola carpeta de una sola computadora. Para trabajar con otra persona hacen falta dos cosas: un lugar común donde ambas dejen y recojan cambios, y que cada una tenga su propia copia con toda la historia.

> [!MODELO]
> Un lugar común, a donde cada persona manda sus cambios y de donde trae los de las demás, y una copia propia en cada máquina.

Los servicios como GitHub funcionan así: ofrecen ese lugar común por internet. Para practicar sin cuentas, ese lugar va a ser una carpeta más de tu máquina, y «la otra persona» va a ser una segunda copia tuya en otra carpeta.

Note: Lo que aprendas con una carpeta vale igual con un servicio: lo único que cambia es la dirección del lugar común. Probalo vos: pensá con quién compartirías un proyecto y cómo se pasarían los cambios hoy.

---

## Un repositorio remoto

Un {{t:repositorio-remoto}} es un repositorio que está en otro lugar: otra carpeta, otra computadora o un servicio como GitHub. Para el lugar común se usa un {{t:repositorio-desnudo}}: guarda la historia pero no tiene carpeta de trabajo, porque nadie edita archivos ahí.

```consola
estudiante@equipo:~/practica$ mkdir remotos
estudiante@equipo:~/practica$ cd remotos
estudiante@equipo:~/practica/remotos$ git init --bare -b main remoto.git
Initialized empty Git repository in /home/estudiante/practica/remotos/remoto.git/
estudiante@equipo:~/practica/remotos$ ls remoto.git
HEAD  config  description  hooks  info	objects	 refs
```

- `git init --bare -b main remoto.git`: crea un repositorio desnudo. `-b main` le pone nombre a su rama inicial.
- `ls remoto.git`: adentro está lo que antes estaba escondido en `.git`.

Note: Por convención, los repositorios desnudos terminan en `.git`. No lo tocás a mano: solo recibe y entrega commits. En GitHub, el repositorio de la web es uno de estos.

---

## Clonar

Un {{t:clon}} es una copia completa de un repositorio, con toda su historia. Se obtiene con `git clone`. Al clonar, Git recuerda de dónde vino con un nombre: por defecto, {{t:origin}}.

```consola
estudiante@equipo:~/practica/remotos$ git clone remoto.git ana
Cloning into 'ana'...
warning: You appear to have cloned an empty repository.
done.
estudiante@equipo:~/practica/remotos$ cd ana
estudiante@equipo:~/practica/remotos/ana$ git remote
origin
estudiante@equipo:~/practica/remotos/ana$ git remote -v
origin	/home/estudiante/practica/remotos/remoto.git (fetch)
origin	/home/estudiante/practica/remotos/remoto.git (push)
estudiante@equipo:~/practica/remotos/ana$ git status
On branch main

No commits yet

nothing to commit (create/copy files and use "git add" to track)
```

- `git clone remoto.git ana`: copia el repositorio en una carpeta nueva, `ana`.
- `git remote`: lista los remotos conocidos. Hay uno: `origin`.
- `git remote -v`: lo muestra con su dirección, una para traer (`fetch`) y otra para enviar (`push`).
- `git status`: el repositorio está vacío; todavía no hay commits.

Note: El aviso «cloned an empty repository» es normal: el remoto es nuevo y no tiene nada. `origin` es solo un nombre, como el de una agenda: apunta a la dirección guardada. La dirección acá es una carpeta de tu máquina; con un servicio sería una URL.

---

## Enviar: git push

`git push` manda tus commits al remoto. Se escribe el nombre del remoto y de la rama. La opción `-u` además recuerda ese par, y después alcanza con escribir `git push`.

```consola
estudiante@equipo:~/practica/remotos/ana$ git config user.name "Ana Pérez"
estudiante@equipo:~/practica/remotos/ana$ git config user.email ana@ejemplo.org
estudiante@equipo:~/practica/remotos/ana$ echo "Compras: pan" > lista.txt
estudiante@equipo:~/practica/remotos/ana$ git add lista.txt
estudiante@equipo:~/practica/remotos/ana$ git commit -m "Empieza la lista"
[main (root-commit) fa88542] Empieza la lista
 1 file changed, 1 insertion(+)
 create mode 100644 lista.txt
estudiante@equipo:~/practica/remotos/ana$ git push -u origin main
Enumerating objects: 3, done.
Counting objects: 100% (3/3), done.
Writing objects: 100% (3/3), 231 bytes | 231.00 KiB/s, done.
Total 3 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To /home/estudiante/practica/remotos/remoto.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
```

- `git config user.name` y `user.email`: la identidad de esta copia, solo para este repositorio.
- `echo`, `git add` y `git commit`: un primer commit.
- `git push -u origin main`: manda `main` a `origin`.
- `[new branch] main -> main`: en el remoto se creó la rama `main`.

Note: La identidad se pone en cada copia porque después vamos a simular a dos personas distintas. De la salida alcanza con comprobar que no termina con un error. Tus números serán otros.

---

## La rama remota origin/main

Después de un `push`, tu repositorio guarda una {{t:rama-remota}}: un nombre de solo lectura, como `origin/main`, que recuerda dónde estaba `main` en el remoto la última vez que hablaste con él.

```consola
estudiante@equipo:~/practica/remotos/ana$ git branch -r
  origin/main
estudiante@equipo:~/practica/remotos/ana$ git log --oneline --all
fa88542 (HEAD -> main, origin/main) Empieza la lista
```

- `git branch -r`: lista las ramas remotas. Hay una: `origin/main`.
- `git log --oneline --all`: el commit tiene dos nombres, `main` (tu rama, con `HEAD`) y `origin/main` (la remota).

Note: No trabajás sobre `origin/main`: se mueve sola cuando te comunicás con el remoto. Sirve para comparar: si `main` y `origin/main` apuntan al mismo commit, estás al día; si no, hay algo por mandar o por traer. Es una foto de lo que sabés del remoto, no el remoto en vivo.

---

## Una segunda persona

Para simular a otra persona: otra copia en otra carpeta, con otra identidad. Ya tiene la historia completa:

```consola
estudiante@equipo:~/practica/remotos/ana$ cd ..
estudiante@equipo:~/practica/remotos$ git clone remoto.git beto
Cloning into 'beto'...
done.
estudiante@equipo:~/practica/remotos$ cd beto
estudiante@equipo:~/practica/remotos/beto$ git config user.name "Beto Gómez"
estudiante@equipo:~/practica/remotos/beto$ git config user.email beto@ejemplo.org
estudiante@equipo:~/practica/remotos/beto$ git log --oneline
fa88542 (HEAD -> main, origin/main, origin/HEAD) Empieza la lista
```

- `cd ..` y `git clone remoto.git beto`: una copia nueva, de «Beto».
- `git config user.name` y `user.email`: la identidad de Beto, solo en esta copia.
- `git log --oneline`: trae el commit de Ana, con `origin/main` y `HEAD`.

Note: Ana y Beto no se ven entre sí: lo único que comparten es el remoto. Para ver el trabajo de la otra persona hay que pasar por él: una manda y la otra trae.

---

## Traer sin integrar: git fetch

Ana agrega un commit y lo manda. Beto todavía no sabe nada. Con `git fetch`, Beto trae lo nuevo del remoto a su `origin/main`, sin tocar su rama ni sus archivos.

```consola
estudiante@equipo:~/practica/remotos/beto$ cd ../ana
estudiante@equipo:~/practica/remotos/ana$ echo "Compras: leche" >> lista.txt
estudiante@equipo:~/practica/remotos/ana$ git commit -am "Agrega leche"
[main 0dc2e99] Agrega leche
 1 file changed, 1 insertion(+)
estudiante@equipo:~/practica/remotos/ana$ git push
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Writing objects: 100% (3/3), 266 bytes | 266.00 KiB/s, done.
Total 3 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To /home/estudiante/practica/remotos/remoto.git
   fa88542..0dc2e99  main -> main
estudiante@equipo:~/practica/remotos/ana$ cd ../beto
estudiante@equipo:~/practica/remotos/beto$ git fetch
remote: Enumerating objects: 5, done.
remote: Counting objects: 100% (5/5), done.
remote: Total 3 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
Unpacking objects: 100% (3/3), 246 bytes | 246.00 KiB/s, done.
From /home/estudiante/practica/remotos/remoto
   fa88542..0dc2e99  main       -> origin/main
estudiante@equipo:~/practica/remotos/beto$ git status
On branch main
Your branch is behind 'origin/main' by 1 commit, and can be fast-forwarded.
  (use "git pull" to update your local branch)

nothing to commit, working tree clean
estudiante@equipo:~/practica/remotos/beto$ git log --oneline --all
0dc2e99 (origin/main, origin/HEAD) Agrega leche
fa88542 (HEAD -> main) Empieza la lista
```

- `git commit -am` y `git push` desde Ana: otro commit en el remoto.
- `git fetch` desde Beto: baja el commit y mueve `origin/main`.
- `git status`: «behind ... by 1 commit»: tu rama está atrás de `origin/main`.
- `git log --oneline --all`: `origin/main` está un commit adelante de `main`.

Note: `fetch` nunca cambia tus archivos ni tu rama. Si el estado dice «behind», tu `main` todavía no tiene lo nuevo; falta integrarlo, y eso es `git pull`.

---

## Traer e integrar: git pull

`git pull` hace dos cosas juntas: un `fetch` y después la fusión de `origin/main` en tu rama actual. Si tu rama no tuvo cambios propios, es un avance rápido.

```consola
estudiante@equipo:~/practica/remotos/beto$ git pull
Updating fa88542..0dc2e99
Fast-forward
 lista.txt | 1 +
 1 file changed, 1 insertion(+)
estudiante@equipo:~/practica/remotos/beto$ git log --oneline
0dc2e99 (HEAD -> main, origin/main, origin/HEAD) Agrega leche
fa88542 Empieza la lista
```

- `git pull`: trae lo nuevo y lo integra.
- `Fast-forward`: tu rama solo avanzó hasta `origin/main`.
- `git log --oneline`: `main` y `origin/main` quedaron juntas.

Note: Es lo mismo que ya viste en el subtema anterior: una fusión. Si las dos historias se separaron, Git se detiene y pregunta (se ve en los errores). Si preferís ver qué trajiste antes de integrar, hacé `fetch`, mirá con `git log --oneline --all` y después fusioná vos.

---

## Un envío rechazado

Beto manda un commit. Ana, sin traer nada, hace el suyo y manda. El remoto tiene un commit que Ana no tiene, así que Git rechaza el envío para no pisar el trabajo de Beto.

```consola
estudiante@equipo:~/practica/remotos/beto$ echo "Compras: huevos" >> lista.txt
estudiante@equipo:~/practica/remotos/beto$ git commit -am "Agrega huevos"
[main 55ab880] Agrega huevos
 1 file changed, 1 insertion(+)
estudiante@equipo:~/practica/remotos/beto$ git push
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Writing objects: 100% (3/3), 278 bytes | 278.00 KiB/s, done.
Total 3 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To /home/estudiante/practica/remotos/remoto.git
   0dc2e99..55ab880  main -> main
estudiante@equipo:~/practica/remotos/beto$ cd ../ana
estudiante@equipo:~/practica/remotos/ana$ echo "Arroz" > despensa.txt
estudiante@equipo:~/practica/remotos/ana$ git add despensa.txt
estudiante@equipo:~/practica/remotos/ana$ git commit -m "Agrega la despensa"
[main fdf5f95] Agrega la despensa
 1 file changed, 1 insertion(+)
 create mode 100644 despensa.txt
estudiante@equipo:~/practica/remotos/ana$ git push
To /home/estudiante/practica/remotos/remoto.git
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to '/home/estudiante/practica/remotos/remoto.git'
hint: Updates were rejected because the remote contains work that you do not
hint: have locally. This is usually caused by another repository pushing to
hint: the same ref. If you want to integrate the remote changes, use
hint: 'git pull' before pushing again.
hint: See the 'Note about fast-forwards' in 'git push --help' for details.
```

- Beto: `git commit -am` y `git push`: sale bien.
- Ana, sin traer: `git commit` de otro archivo y `git push`.
- `! [rejected] ... (fetch first)`: el envío fue rechazado.
- El mensaje te sugiere traer primero.

Note: El rechazo no rompe nada: tu commit sigue en tu máquina y el remoto sigue igual. Git protege la historia compartida: no deja que un envío haga desaparecer commits que otra persona ya mandó. La rutina es siempre la misma: antes de enviar hay que traer e integrar lo de las demás personas.

---

## Integrar y enviar de nuevo

La solución es la del mensaje: traer, integrar y volver a enviar. Con `fetch` y `merge` se ve cada paso:

```consola
estudiante@equipo:~/practica/remotos/ana$ git fetch
remote: Enumerating objects: 5, done.
remote: Counting objects: 100% (5/5), done.
remote: Total 3 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
Unpacking objects: 100% (3/3), 258 bytes | 258.00 KiB/s, done.
From /home/estudiante/practica/remotos/remoto
   0dc2e99..55ab880  main       -> origin/main
estudiante@equipo:~/practica/remotos/ana$ git merge -m "Integra los cambios de Beto" origin/main
Merge made by the 'ort' strategy.
 lista.txt | 1 +
 1 file changed, 1 insertion(+)
estudiante@equipo:~/practica/remotos/ana$ git push
Enumerating objects: 7, done.
Counting objects: 100% (7/7), done.
Delta compression using up to 20 threads
Compressing objects: 100% (4/4), done.
Writing objects: 100% (5/5), 563 bytes | 563.00 KiB/s, done.
Total 5 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To /home/estudiante/practica/remotos/remoto.git
   55ab880..86afe3f  main -> main
estudiante@equipo:~/practica/remotos/ana$ git log --oneline --graph --all
*   86afe3f (HEAD -> main, origin/main, origin/HEAD) Integra los cambios de Beto
|\  
| * 55ab880 Agrega huevos
* | fdf5f95 Agrega la despensa
|/  
* 0dc2e99 Agrega leche
* fa88542 Empieza la lista
```

- `git fetch`: trae el commit de Beto.
- `git merge -m "..." origin/main`: fusiona en tu rama lo que trajiste. Es una fusión como las del subtema anterior.
- `git push`: ahora se acepta, porque tu historia incluye todo lo del remoto.
- `git log --oneline --graph --all`: el rombo de la fusión, con `origin/main` y `HEAD` arriba.

Note: Se podía hacer con un solo `git pull`; usamos `fetch` y `merge` para que se vea qué ocurre. Si los dos hubieran cambiado las mismas líneas, la fusión habría dado un conflicto, y se resuelve igual que en el subtema anterior antes de volver a enviar.

---

## Enviar una rama nueva

Una rama que creás en tu copia no existe en el remoto hasta que la mandás. Con `push -u origin nombre` la crea allá, y las demás personas la ven con un `fetch`.

```consola
estudiante@equipo:~/practica/remotos/ana$ git switch -c oferta
Switched to a new branch 'oferta'
estudiante@equipo:~/practica/remotos/ana$ echo "Oferta: queso" > oferta.txt
estudiante@equipo:~/practica/remotos/ana$ git add oferta.txt
estudiante@equipo:~/practica/remotos/ana$ git commit -m "Agrega la oferta"
[oferta c58d6d9] Agrega la oferta
 1 file changed, 1 insertion(+)
 create mode 100644 oferta.txt
estudiante@equipo:~/practica/remotos/ana$ git push -u origin oferta
Enumerating objects: 4, done.
Counting objects: 100% (4/4), done.
Delta compression using up to 20 threads
Compressing objects: 100% (2/2), done.
Writing objects: 100% (3/3), 321 bytes | 321.00 KiB/s, done.
Total 3 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To /home/estudiante/practica/remotos/remoto.git
 * [new branch]      oferta -> oferta
branch 'oferta' set up to track 'origin/oferta'.
estudiante@equipo:~/practica/remotos/ana$ git branch -r
  origin/HEAD -> origin/main
  origin/main
  origin/oferta
```

- `git switch -c oferta`, un archivo y un commit: una rama nueva con trabajo.
- `git push -u origin oferta`: crea la rama en el remoto.
- `git branch -r`: ahora hay `origin/oferta`.

Note: Otra persona que haga `git fetch` va a ver `origin/oferta`, pero no una rama `oferta` propia: lo que trae es la rama remota.

---

## Conectar un repositorio que ya existe

Hasta acá clonaste: el remoto ya existía y Git anotó `origin` solo. Si tu repositorio nace primero, el remoto se conecta después con `git remote add`, y el primer envío lleva `-u`, que guarda la relación entre tu `main` y `origin/main`.

```consola
estudiante@equipo:~/practica$ git init -q --bare -b main nuevo.git
estudiante@equipo:~/practica$ git init -q conectar
estudiante@equipo:~/practica$ cd conectar
estudiante@equipo:~/practica/conectar$ git config user.name "Ana Pérez"
estudiante@equipo:~/practica/conectar$ git config user.email ana@ejemplo.org
estudiante@equipo:~/practica/conectar$ echo "Compras: pan" > lista.txt
estudiante@equipo:~/practica/conectar$ git add lista.txt
estudiante@equipo:~/practica/conectar$ git commit -m "Empieza la lista"
[master (root-commit) 918457a] Empieza la lista
 1 file changed, 1 insertion(+)
 create mode 100644 lista.txt
estudiante@equipo:~/practica/conectar$ git branch -m main
estudiante@equipo:~/practica/conectar$ git remote -v
estudiante@equipo:~/practica/conectar$ git remote add origin ../nuevo.git
estudiante@equipo:~/practica/conectar$ git remote -v
origin	../nuevo.git (fetch)
origin	../nuevo.git (push)
estudiante@equipo:~/practica/conectar$ git branch -vv
* main 918457a Empieza la lista
estudiante@equipo:~/practica/conectar$ git push -u origin main
To ../nuevo.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
estudiante@equipo:~/practica/conectar$ git status
On branch main
Your branch is up to date with 'origin/main'.

nothing to commit, working tree clean
estudiante@equipo:~/practica/conectar$ git branch -vv
* main 918457a [origin/main] Empieza la lista
```

- `git branch -m main`: en esta máquina `git init` creó `master`; si en la tuya ya es `main`, no hace falta.
- `git remote add origin ../nuevo.git`: agrega el remoto `origin`. Antes, `git remote -v` no mostraba nada.
- `git branch -vv`: antes del envío, `main` no tiene relación con ningún remoto; después aparece `[origin/main]`.
- `git push -u origin main`: manda `main` y guarda la relación; por eso `git status` ya compara con `origin/main`.

> [!OJO]
> **No probado:** con GitHub y SSH la dirección tiene otra forma. Según su documentación («Managing remote repositories»), es `git@github.com:USUARIO/REPOSITORIO.git` (USUARIO y REPOSITORIO son nombres de ejemplo), y se usaría con `git remote add origin` como arriba. Requiere cuenta y clave cargada.

Note: En esta máquina `git config --get init.defaultBranch` no devolvió nada y la primera rama fue `master`: por eso hizo falta renombrarla. Pro Git y GitHub suelen escribir `git branch -M main`; la `-M` es `--move --force` (renombra aunque ya exista ese nombre) y acá alcanza `-m`, que ya conocés. Probalo vos: repetilo en una carpeta nueva y mirá `git branch -vv` antes y después de `git push -u`.

---

## Qué es SSH

Cuando el remoto está en un servicio como GitHub, tenés que demostrar quién sos antes de mandar cambios: es la {{t:autenticacion}}. Una de las formas es {{t:ssh}}, un protocolo para conectarte de forma segura a otra computadora o a un servicio.

```consola
estudiante@equipo:~/practica$ ssh -V
OpenSSH_10.2p1 Ubuntu-2ubuntu3.5, OpenSSL 3.5.5 27 Jan 2026
```

- `ssh -V`: muestra la versión del programa `ssh` que trae tu Ubuntu.

Note: Alcanza con saber que el programa existe en tu máquina. En vez de escribir tu contraseña cada vez, con SSH usás dos archivos que creás una sola vez. No nos conectamos a ningún servicio: eso requiere una cuenta y se explica más adelante, sin ejecutarlo.

---

## Un par de claves

El {{t:par-de-claves}} son dos archivos que se crean juntos: uno que se guarda en secreto y otro que se puede compartir. Solo funcionan como pareja. El secreto es la {{t:clave-privada}}: se queda en tu computadora y nunca se comparte. El que se comparte se ve enseguida.

> [!MODELO]
> Pensalo como un candado y su llave: el candado se puede dar a cualquiera, la llave nunca sale de tus manos.

Quien tenga tu clave privada puede hacerse pasar por vos. Por eso jamás la mostramos ni la copiamos.

Note: El candado es el archivo que se comparte; el servicio lo guarda y vos conservás la llave. Cuando te conectás, tu computadora prueba que tiene la llave que corresponde a ese candado, sin enviarla. Una llave que se filtra obliga a descartar el par y hacer uno nuevo.

---

## Crear el par con ssh-keygen

`ssh-keygen` crea el par: la clave privada y la {{t:clave-publica}}, la que se puede compartir. Para no tocar tu carpeta `.ssh` real, lo creamos dentro de tu carpeta de práctica, con `-f` para elegir el nombre y el lugar del archivo.

```consola
estudiante@equipo:~/practica$ mkdir claves
estudiante@equipo:~/practica$ ssh-keygen -t ed25519 -f claves/mi_clave -N "" -C "practica"
Generating public/private ed25519 key pair.
Your identification has been saved in claves/mi_clave
Your public key has been saved in claves/mi_clave.pub
The key fingerprint is:
SHA256:IBPw6i9oHz+7wQrX448w45uGbUuMG8X1X3XnZ5FLf4A practica
The key's randomart image is:
+--[ED25519 256]--+
|  ...            |
|   . .       .  .|
|    +..     E..=.|
|  ...o..    . oo=|
|  .o   .S  .   .*|
| .+ o   . .    .o|
| =+O =   .       |
|.oO=X.+          |
|..+O+*=.         |
+----[SHA256]-----+
```

- `mkdir claves`: una carpeta de práctica.
- `-t ed25519`: el tipo de clave.
- `-f claves/mi_clave`: dónde y con qué nombre se guarda.
- `-N ""`: sin frase de contraseña (solo para esta práctica).
- `-C "practica"`: un comentario que identifica la clave.

Note: La salida dice dónde guardó los dos archivos: `mi_clave` (la clave privada) y `mi_clave.pub` (la clave pública). La huella y el dibujo de la salida son distintos en cada clave; sirven para reconocerla. Esta clave es de práctica y no se usa en ningún servicio. En una clave real conviene siempre una frase de contraseña: sin ella, quien copie el archivo puede usarla.

---

## Ver la clave pública

La clave pública es un texto corto que se puede mostrar. La privada no se muestra nunca. Los permisos de `ls -l` ya cuentan cuál es cuál:

```consola
estudiante@equipo:~/practica$ ls -l claves
total 8
-rw------- 1 estudiante estudiante 399 Dec  4 15:41 mi_clave
-rw-r--r-- 1 estudiante estudiante  90 Dec  4 15:41 mi_clave.pub
estudiante@equipo:~/practica$ cat claves/mi_clave.pub
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIHIVcBuNo9TWGC43pOdtJNaLKJhCtAakOUjZYRGlOuXy practica
```

- `ls -l claves`: `mi_clave` tiene `rw-------`: solo tu usuario puede leerla. `mi_clave.pub` tiene `rw-r--r--`: cualquiera puede leerla.
- `cat claves/mi_clave.pub`: la clave pública: una sola línea con el tipo de clave, el texto y el comentario.

Note: La clave pública es la que se carga en el servicio. Es seguro mostrarla. El archivo sin `.pub` es la clave privada, y **no se muestra con `cat` ni se copia**. Los permisos te lo recuerdan: ssh se niega a usar una clave privada que otras personas puedan leer. Tus claves y tus fechas serán otras.

---

## Cuidar las claves

Tres reglas para un par de claves de verdad: la privada no se comparte ni se sube a ningún lado, lleva una frase de contraseña, y se hace un par por computadora si querés poder descartarlo por separado.

```consola
estudiante@equipo:~/practica$ ssh-keygen -t ed25519 -f claves/mi_clave -N "" -C "otra"
Generating public/private ed25519 key pair.
claves/mi_clave already exists.
Overwrite (y/n)? n
```

- `ssh-keygen` con un archivo que ya existe: te pregunta antes de reemplazarlo.
- `n`: no reemplazar. Si dijeras `y`, perderías la clave anterior.

Note: Una frase de contraseña protege el archivo: aunque alguien lo copie, no puede usarlo sin ella. Si la olvidás, no hay forma de recuperarla; se crea un par nuevo y se vuelve a cargar la pública. Las claves reales viven en la carpeta `.ssh` de tu usuario; acá no la tocamos.

---

## Usar la clave en GitHub (probado por el usuario)

> [!OJO]
> Probado por el usuario el 2026-12-19 en Ubuntu (WSL2), con cuenta real: par ed25519 en la ubicación por defecto, con frase de contraseña. **No probado:** clonar por SSH, `git remote add` con una dirección de GitHub y enviar a GitHub.

En la configuración de tu cuenta, en claves SSH y GPG, agregás una clave nueva y pegás tu clave pública, la que termina en `.pub`. Luego se usa `ssh -T git@github.com`. La primera vez muestra la huella del servidor y pide confirmar con `yes`: compará esa huella con la de la documentación de GitHub (ED25519: `SHA256:+DiY3wvvV6TuJJhbpZisF/zLDA0zPMSvHdkr4UvCOqU`). La respuesta fue «Hi USUARIO! You've successfully authenticated, but GitHub does not provide shell access.».

- Se sube siempre la **pública**.
- La privada queda en tu computadora.

Note: Los pasos coinciden con la documentación oficial de GitHub. En las consignas no se usa tu carpeta `.ssh`.

---

## Ejemplo guiado: de un remoto a un envío

Juntá todo en un proyecto nuevo: un remoto, una copia tuya y un primer envío.

```consola
estudiante@equipo:~/practica$ mkdir guiado
estudiante@equipo:~/practica$ cd guiado
estudiante@equipo:~/practica/guiado$ git init --bare -b main central.git
Initialized empty Git repository in /home/estudiante/practica/guiado/central.git/
estudiante@equipo:~/practica/guiado$ git clone central.git yo
Cloning into 'yo'...
warning: You appear to have cloned an empty repository.
done.
estudiante@equipo:~/practica/guiado$ cd yo
estudiante@equipo:~/practica/guiado/yo$ git config user.name "Ana Pérez"
estudiante@equipo:~/practica/guiado/yo$ git config user.email ana@ejemplo.org
estudiante@equipo:~/practica/guiado/yo$ echo "Mi primer proyecto" > leeme.txt
estudiante@equipo:~/practica/guiado/yo$ git add leeme.txt
estudiante@equipo:~/practica/guiado/yo$ git commit -m "Primer commit"
[main (root-commit) 2ac020d] Primer commit
 1 file changed, 1 insertion(+)
 create mode 100644 leeme.txt
estudiante@equipo:~/practica/guiado/yo$ git push -u origin main
Enumerating objects: 3, done.
Counting objects: 100% (3/3), done.
Writing objects: 100% (3/3), 234 bytes | 234.00 KiB/s, done.
Total 3 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To /home/estudiante/practica/guiado/central.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
estudiante@equipo:~/practica/guiado/yo$ git log --oneline --all
2ac020d (HEAD -> main, origin/main) Primer commit
```

- `git init --bare -b main central.git`: el lugar común.
- `git clone central.git yo`: tu copia.
- Un archivo y un commit.
- `git push -u origin main`: el primer envío.
- `git log --oneline --all`: tu `main` y `origin/main` en el mismo commit.

Note: Es el arranque de un proyecto compartido: primero el lugar común, después tu copia y el envío. Con GitHub, el primer paso se hace en su web. Tus hashes serán otros.

---

## Lectura

Antes de las consignas, leé las fuentes oficiales, gratuitas y en inglés. Las tres primeras son de Pro Git; las dos siguientes, de la documentación de GitHub:

- {{ref:pg-remotos}}
- {{ref:pg-ramas-remotas}}
- {{ref:pg-contribuir}}
- {{ref:gh-ssh-generar}}
- {{ref:gh-ssh-agregar}}

Note: Leelas en ese orden. En las de Pro Git vas a ver la rama principal con el nombre `master`. Las dos de GitHub explican pasos que no se pueden practicar sin una cuenta: leelas como referencia, sin ejecutar nada ni usar `ssh-add` o `ssh-agent`.

---

## Cuándo conviene cada cosa

Un remoto sirve para respaldar tu trabajo y para compartirlo. Se usa siempre que el proyecto vive en más de un lugar o con más de una persona.

- Antes de enviar: `git fetch` y mirar.
- Si te rechazan el envío: traer, integrar y volver a enviar. Nunca forzarlo.
- Para identificarte: una clave por computadora, con frase de contraseña.

> [!OJO]
> Existe una opción para forzar el envío y pisar lo del remoto. No se usa en este curso: puede borrar el trabajo de otras personas.

Note: Hay otra forma de identificarse ante un servicio: una ficha que da el servicio, sobre una dirección que empieza con `https`. SSH es la que vemos acá; la elección depende del servicio y del equipo.

---

## Errores frecuentes: el remoto

Dos errores comunes: enviar sin haber conectado un remoto y clonar una dirección equivocada. Los dos se leen en el mensaje:

```consola
estudiante@equipo:~/practica$ mkdir solo
estudiante@equipo:~/practica$ cd solo
estudiante@equipo:~/practica/solo$ git init -q
estudiante@equipo:~/practica/solo$ git branch -m main
estudiante@equipo:~/practica/solo$ git config user.name "Ana Pérez"
estudiante@equipo:~/practica/solo$ git config user.email ana@ejemplo.org
estudiante@equipo:~/practica/solo$ echo "Compras: pan" > lista.txt
estudiante@equipo:~/practica/solo$ git add lista.txt
estudiante@equipo:~/practica/solo$ git commit -m "Empieza la lista"
[main (root-commit) 9b24ffc] Empieza la lista
 1 file changed, 1 insertion(+)
 create mode 100644 lista.txt
estudiante@equipo:~/practica/solo$ git push
fatal: No configured push destination.
Either specify the URL from the command-line or configure a remote repository using

    git remote add <name> <url>

and then push using the remote name

    git push <name>

estudiante@equipo:~/practica/solo$ git clone no-existe.git
fatal: repository 'no-existe.git' does not exist
```

- `git push` en un repositorio sin remoto: no hay destino configurado.
- `git clone no-existe.git`: esa dirección no existe.

Note: El primer mensaje dice que el repositorio todavía no sabe a dónde mandar: se arregla con `git remote add`, como en la diapositiva «Conectar un repositorio que ya existe». El segundo es un error de dirección: revisá que la carpeta o la URL exista.

---

## Errores frecuentes: traer con ramas separadas

Beto ya mandó un commit nuevo y Ana, sin traerlo, hizo uno propio. Si tu rama y la del remoto avanzaron cada una por su lado, `git pull` no sabe qué hacer y se detiene con un mensaje largo:

```consola
estudiante@equipo:~/practica/remotos/ana$ echo "Te" > bebidas.txt
estudiante@equipo:~/practica/remotos/ana$ git add bebidas.txt
estudiante@equipo:~/practica/remotos/ana$ git commit -m "Agrega bebidas"
[main f809dda] Agrega bebidas
 1 file changed, 1 insertion(+)
 create mode 100644 bebidas.txt
estudiante@equipo:~/practica/remotos/ana$ git pull
remote: Enumerating objects: 5, done.
remote: Counting objects: 100% (5/5), done.
remote: Compressing objects: 100% (3/3), done.
remote: Total 3 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
Unpacking objects: 100% (3/3), 292 bytes | 292.00 KiB/s, done.
From /home/estudiante/practica/remotos/remoto
   86afe3f..ed12d1d  main       -> origin/main
hint: You have divergent branches and need to specify how to reconcile them.
hint: You can do so by running one of the following commands sometime before
hint: your next pull:
hint:
hint:   git config pull.rebase false  # merge
hint:   git config pull.rebase true   # rebase
hint:   git config pull.ff only       # fast-forward only
hint:
hint: You can replace "git config" with "git config --global" to set a default
hint: preference for all repositories. You can also pass --rebase, --no-rebase,
hint: or --ff-only on the command line to override the configured default per
hint: invocation.
fatal: Need to specify how to reconcile divergent branches.
```

- `git pull` después de que Beto envió y Ana hizo un commit propio: trae lo nuevo y se detiene.
- `Need to specify how to reconcile divergent branches`: Git pide que elijas cómo juntar las dos historias.

Note: Es el caso de las diapositivas anteriores, pero con `pull`. El mensaje ofrece tres formas; el rebase no se ve en este curso. La salida conocida es la de antes: `git fetch` y `git merge origin/main`, que ya sabés hacer, y después `git push`. Nada se perdió: tu commit sigue en tu rama. El mensaje sugiere `git config --global`, pero este curso no usa `--global` y no hay que ejecutarlo.

---

## Consignas

Se hacen en tu Ubuntu, en una carpeta propia dentro de tu carpeta de práctica y en repositorios que crees vos, sin copiar y pegar de acá.

1. Predecir qué ocurre en una secuencia de envíos de dos copias.
2. Provocar tres errores con remotos y diagnosticarlos.
3. Explicar con un ejemplo propio la diferencia entre `fetch` y `pull`.
4. Armar un remoto, dos copias y un ciclo completo de trabajo.
5. Crear un par de claves de práctica, mostrar la pública y explicar qué se comparte.

Note: Cada consigna dice qué entregar. Ninguna necesita internet ni una cuenta, ni toca la carpeta `.ssh` de tu usuario: los remotos son carpetas tuyas y las claves se crean y se borran en tu carpeta de práctica.

---

## Cierre

Hoy conectaste repositorios entre sí y viste cómo un servicio te reconoce.

- Un remoto es un repositorio en otro lugar; `git clone` hace una copia y le pone de nombre `origin`.
- `git push` manda, `git fetch` trae sin integrar, `git pull` trae e integra; `origin/main` recuerda dónde estaba el remoto.
- Un envío rechazado se arregla trayendo, integrando y enviando de nuevo.
- Con SSH, el par de claves: la pública se comparte, la privada nunca.

Note: Con esto cerrás la unidad de Git: guardar, ramificar, juntar y compartir. Lo que no probaste (subir la clave a GitHub y conectarte) queda para cuando tengas una cuenta. Antes de seguir, comprobá que podés crear un remoto, clonarlo dos veces y pasar un cambio de una copia a la otra sin mirar esta presentación.
