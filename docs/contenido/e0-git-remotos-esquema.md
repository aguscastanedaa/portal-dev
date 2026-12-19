# Esquema del subtema `e0-git-remotos` (paso C5)

Escrito junto con el texto, sin parada intermedia, por el mismo flujo de C2 a C4. Lo que sigue describe el contenido real de `content/`. El subtema es el cuarto de la unidad `e0-git` y el noveno de E0. Con él, `e0-git` pasa a `escrita`.

## B1. Lector, alcance y entorno

### Datos de `docs/referencia/e0-subtemas.md` (listados antes de escribir)

| Dato | Valor |
|---|---|
| Título | Repositorios remotos (en la lista: «Repositorios remotos, ramas remotas, flujo de trabajo con otras personas») |
| Unidad | `e0-git` (Git y flujos de trabajo) |
| Id | `e0-git-remotos` |
| Nivel y duración | F, 90 minutos en la lista (100 en este texto, ver decisiones) |
| Requiere | El subtema 8 (`e0-git-ramas-merge`) |
| Fuentes propuestas | Pro Git, cap. 3: *Remote Branches*; cap. 5 *Distributed Git*: *Distributed Workflows* y *Contributing to a Project*; «por verificar» el apartado del cap. 2 sobre trabajar con remotos; Missing Semester, clase 5. Más D13 (`ESPECIFICACION_v1.1.md`): SSH mínimo (par de claves, pública y privada, y autenticarse en GitHub) dentro de este subtema |

### Lector

Estudiante de primer año de Ingeniería en Informática. Ya hizo los subtemas 6 a 8: sabe qué es Git y un repositorio, tiene su identidad configurada, y usa `git init`, `status`, `add`, `commit`, `log`, `diff`, `restore`, `switch`, `branch` y `merge` (con avance rápido, commit de fusión y conflictos). De la terminal sabe `mkdir`, `cd`, `ls`, `echo` con `>` y `>>`, `cat` y los permisos de `ls -l` (subtema 4). Desarrolla en Windows y practica en Ubuntu (WSL2). No tiene por qué tener una cuenta de GitHub.

### Alcance

| Entra | No entra |
|---|---|
| Repositorio remoto y repositorio desnudo (`git init --bare -b main`) | `git remote add`, `rename` y `remove` (se nombra `git remote -v`) |
| `git clone`, `origin`, `git remote` y `git remote -v` | Crear una rama local a partir de una remota, `--track` |
| `git push` y `git push -u origin rama` | `git push --force` y borrar ramas remotas (solo se avisa que no se usa) |
| Rama remota (`origin/main`), `git branch -r` | `rebase` (solo se nombra en el aviso de Git) |
| `git fetch`, `git pull`, y la rutina traer, integrar, enviar | Propuestas de cambio de un servicio (pull requests) y permisos del repositorio |
| Envío rechazado y cómo se integra; `pull` sobre ramas separadas (error) | Remotos por `https` y fichas de acceso (solo se mencionan en una nota) |
| SSH mínimo: `ssh -V`, `ssh-keygen -t ed25519 -f ... -N "" -C ...`, par de claves, pública y privada, permisos, cómo se carga la pública en GitHub (citado, no probado) | `ssh-add`, `ssh-agent`, `ssh -T`, la carpeta `.ssh` del usuario, claves de seguridad, otros usos de `ssh` |

### Entorno y reglas de seguridad

Ubuntu 26.04.1 LTS en WSL2, `git version 2.53.0`, `OpenSSH_10.2p1`. Todo ocurre en carpetas que crea el estudiante dentro de la carpeta de práctica. La identidad de cada «persona» se pone con `git config user.name` y `user.email` **sin `--global`**, solo en esa copia. En la sesión de prueba se usó `GIT_CONFIG_GLOBAL=/dev/null` y `HOME` dentro de una carpeta temporal, así que **no se tocó ninguna configuración global ni la carpeta `.ssh` real**. Nada usa `--global`, `git reset --hard`, `git clean -f`, `git push --force` ni `git branch -D`; no se ejecutó `ssh-add`, `ssh-agent` ni ninguna conexión por SSH. El único archivo privado que existe se crea en la carpeta de práctica, **nunca se muestra con `cat`** (solo la pública) y se borra al final de la consigna 5.

## B2. Esquema diapositiva por diapositiva

### Resumen

| N.º | Título | Conceptos nuevos | Palabras (visibles + nota) |
|---|---|---|---|
| 1 | Trabajar con otras personas: copias del repositorio y cómo reconoce GitHub quién sos | — | 146 + 105 |
| 2 | Compartir un proyecto | — (motivación) | 113 + 51 |
| 3 | Un repositorio remoto | repositorio remoto; repositorio desnudo; `git init --bare` | 104 + 41 |
| 4 | Clonar | clon; origin; `git clone`, `git remote` | 136 + 46 |
| 5 | Enviar: git push | `git push`, `push -u` | 170 + 48 |
| 6 | La rama remota origin/main | rama remota; `git branch -r` | 81 + 50 |
| 7 | Una segunda persona | — (una segunda persona) | 95 + 47 |
| 8 | Traer sin integrar: git fetch | `git fetch` | 236 + 44 |
| 9 | Traer e integrar: git pull | `git pull` | 86 + 59 |
| 10 | Un envío rechazado | envío rechazado | 236 + 53 |
| 11 | Integrar y enviar de nuevo | `git fetch` + `git merge` + `git push` | 224 + 46 |
| 12 | Enviar una rama nueva | `git push -u origin rama` | 255 + 37 |
| 13 | Qué es SSH | autenticación; SSH; `ssh -V` | 67 + 56 |
| 14 | Un par de claves | par de claves; clave privada | 96 + 59 |
| 15 | Crear el par con ssh-keygen | clave pública; `ssh-keygen` | 141 + 63 |
| 16 | Ver la clave pública | `ls -l` de las claves; `cat` de la pública | 97 + 60 |
| 17 | Cuidar las claves | cuidar las claves; `ssh-keygen` ante un archivo repetido | 84 + 64 |
| 18 | Usar la clave en GitHub (probado por el usuario) | GitHub (probado por el usuario) | 114 + 54 |
| 19 | Ejemplo guiado: de un remoto a un envío | — (ejemplo guiado) | 208 + 48 |
| 20 | Lectura | — | 36 + 71 |
| 21 | Cuándo conviene cada cosa | — | 88 + 65 |
| 22 | Errores frecuentes: el remoto | — | 197 + 46 |
| 23 | Errores frecuentes: traer con ramas separadas | — | 257 + 61 |
| 24 | Consignas | — | 88 + 54 |
| 25 | Cierre | — | 75 + 61 |

### Duración

Fórmula del validador (`estimarMinutos`, importada de `src/lib/contenido/presentacion.ts`): diapositivas × 0,5 + palabras (visibles y de `Note:`, solo las que tienen letra o número) / 130.

| Cálculo | Diapositivas | Palabras | Minutos |
|---|---|---|---|
| **Texto escrito** | 25 | 4819 | **49,6** |
| Rango pedido | — | — | 38 a 50 |

Las notas (`Note:`) quedan entre 37 y 105 palabras, la mayoría por debajo de las 80 pedidas: subirlas todas a 80 llevaría la presentación por encima del tope de 50 minutos. Se priorizó el tope. Para entrar se ocultó la preparación de la diapositiva 23 (ver B8) y se recortaron frases de las notas de las diapositivas 1, 8, 11, 12 y 22.

### Término, dónde se define y dónde se usa por primera vez

Generada y verificada por un programa temporal fuera del repositorio. Busca cada término, y cada comando o sintaxis nueva, fuera de los bloques de consola y en las notas. Resultado: **0 usos de un término antes de su definición**. El programa marca tres coincidencias de comandos que no son nuevas, y las tres están revisadas a mano: `git merge` en la diapositiva 1 (el requisito, enseñado en el subtema 8), `ls -l` en la diapositiva 1 (subtema 4, mencionado como requisito) y `git pull` en la nota de la diapositiva 8, donde se señala que el propio mensaje de `git status` lo sugiere. La portada y la diapositiva 13 hablan de «dos archivos» para no usar «par de claves» antes de la diapositiva 14, y la portada no nombra `.ssh` ni SSH antes de la diapositiva 13.

| Término | Se define en | Aparece (marcado) en | ¿Antes de definirse? |
|---|---|---|---|
| repositorio remoto | 3 | 3 | No |
| repositorio desnudo | 3 | 3 | No |
| clon | 4 | 4 | No |
| origin | 4 | 4 | No |
| rama remota | 6 | 6 | No |
| autenticación | 13 | 13 | No |
| SSH | 13 | 13 | No |
| par de claves | 14 | 14 | No |
| clave privada | 14 | 14 | No |
| clave pública | 15 | 15 | No |

## B3. Glosario borrador

| Término | Definición | Ejemplo |
|---|---|---|
| **repositorio remoto** | Un {{t:repositorio}} que está en otro lugar (otra carpeta, otra computadora o un servicio como GitHub) y con el que otras copias intercambian {{t:commit}}s. | El repositorio de un proyecto en GitHub es un repositorio remoto de la copia que tenés en tu máquina. |
| **repositorio desnudo** | Un {{t:repositorio}} que guarda la historia pero no tiene carpeta de trabajo: sirve de lugar común, porque nadie edita archivos en él. Se crea con git init --bare. | remoto.git, creado con git init --bare -b main remoto.git, recibe y entrega commits pero no tiene archivos para editar. |
| **clon** | Una copia completa de un {{t:repositorio}}, con toda su {{t:historial}}, que se obtiene con git clone y recuerda de dónde vino. | git clone remoto.git ana crea la carpeta ana con una copia completa del repositorio remoto.git. |
| **origin** | El nombre que {{t:git}} le pone por defecto al {{t:repositorio-remoto}} del que clonaste. Es solo un nombre que apunta a una dirección guardada. | git push origin main manda la rama main al remoto llamado origin. |
| **rama remota** | Un nombre de solo lectura, como origin/main, que recuerda dónde estaba una {{t:rama}} en el {{t:repositorio-remoto}} la última vez que te comunicaste con él. | Después de git fetch, origin/main apunta al commit más nuevo del remoto aunque tu main siga atrás. |
| **autenticación** | Demostrar a un servicio quién sos antes de que te deje hacer algo, como enviar cambios a un repositorio. | GitHub comprueba con tu clave quién sos antes de aceptar un envío. |
| **SSH** | Un protocolo para conectarte de forma segura a otra computadora o a un servicio. Permite identificarte con dos archivos que creás una sola vez, en vez de escribir una contraseña cada vez. | ssh -V muestra la versión de OpenSSH que trae tu Ubuntu. |
| **par de claves** | Dos archivos que se crean juntos y solo funcionan como pareja: uno que se guarda en secreto y otro que se puede compartir. Sirven para demostrar quién sos sin enviar tu secreto. | ssh-keygen -f claves/mi_clave crea el par: los archivos mi_clave y mi_clave.pub. |
| **clave privada** | El archivo secreto de un {{t:par-de-claves}}. Se queda en tu computadora y no se comparte ni se muestra: quien la tenga puede hacerse pasar por vos. | En la carpeta claves, el archivo mi_clave (sin .pub) es la clave privada y tiene permisos rw-------. |
| **clave pública** | El archivo de un {{t:par-de-claves}} que se puede compartir: el servicio lo guarda para reconocer a quien tenga la {{t:clave-privada}}. Es una línea de texto y su archivo termina en .pub. | claves/mi_clave.pub es la clave pública y se puede mostrar con cat. |

Reutilizados de los subtemas anteriores: repositorio, commit, historial, rama y Git. El glosario pasa de 69 a 79 términos.

## B4. Referencias

| Id | Recurso y parte | Cómo se verificó (en la fuente) | Tipo |
|---|---|---|---|
| `pg-remotos` | Pro Git, cap. 2, «Working with Remotes» | Se abrió el 2026-12-04 la página «2.5 Git Basics - Working with Remotes» de <https://git-scm.com/book/en/v2>. Muestra `git remote`, `git clone`, `git fetch`, `git pull`, `git push`, `git remote add`, `rename` y `remove`. Resuelve el «por verificar» de `e0-subtemas.md`: el apartado existe con ese título. | Obligatoria. Inglés. Gratuita. |
| `pg-ramas-remotas` | Pro Git, cap. 3, «Remote Branches» | «3.5 Git Branching - Remote Branches», 2026-12-04. Subtítulos «Pushing», «Tracking Branches», «Pulling» y «Deleting Remote Branches» (este último no se pide). | Obligatoria. Inglés. Gratuita. |
| `pg-contribuir` | Pro Git, cap. 5, «Contributing to a Project», solo «Private Small Team» | «5.2 Distributed Git - Contributing to a Project», 2026-12-04. **La herramienta de lectura devolvió el texto de forma parcial** (algo menos de cuatro quintos del texto literal): la parte «Private Small Team» se leyó en ese resultado, pero no se pudo comprobar palabra por palabra. Por eso se pide solo esa parte y se avisa. No se cita «Distributed Workflows» (5.1): se leyó, pero solo describe flujos generales. | Obligatoria. Inglés. Gratuita. |
| `gh-ssh-generar` | GitHub Docs, «Generating a new SSH key and adding it to the ssh-agent», secciones «About SSH key passphrases» y «Generating a new SSH key» | <https://docs.github.com/en/authentication/connecting-to-github-with-ssh/generating-a-new-ssh-key-and-adding-it-to-the-ssh-agent>, 2026-12-04. Carga sin cuenta. Sus pasos escriben en `~/.ssh` y usan `ssh-agent`: la referencia lo avisa y las consignas no lo hacen. | Obligatoria. Inglés. Gratuita. |
| `gh-ssh-agregar` | GitHub Docs, «Adding a new SSH key to your GitHub account» | <https://docs.github.com/en/authentication/connecting-to-github-with-ssh/adding-a-new-ssh-key-to-your-github-account>, 2026-12-04. Carga sin cuenta; practicarla exige una cuenta, por eso es opcional y **no probada**. | Opcional. Inglés. Gratuita. |
| `ssh-keygen-man` | Manual `ssh-keygen(1)` de OpenSSH, opciones `-t`, `-f`, `-C`, `-N` y sección FILES | <https://man.openbsd.org/ssh-keygen>, 2026-12-04. Carga sin cuenta. Es un manual de referencia, no un tutorial. | Opcional. Inglés. Gratuita. |

Se agregaron **dos recursos nuevos al catálogo** (`content/datos/recursos.yaml`), ambos con `acceso: gratuito` comprobado el 2026-12-04 y `estadoVerificacion: parcial`: `github-docs-ssh` (la sección «Connecting to GitHub with SSH» de GitHub Docs) y `openssh-ssh-keygen`. `pro-git` ya estaba. Las páginas se leyeron en la web oficial; no se descargó nada. No se citó Missing Semester (clase 5) porque solo se verificó su título.

## B5. Consignas

### Consigna 1 (predecir)

**Predecir una secuencia de envíos.** Sin ejecutar nada, anotá qué esperás de cada `git push` de esta secuencia (si se acepta o se rechaza), qué dirá `git status` en `ana` después del `git fetch` y qué commits mostrará `git log --oneline --all`. Para ejecutarla después, creá una carpeta nueva dentro de `practica` (por ejemplo, `consigna1`) y, en cada copia, configurá una identidad distinta solo en ese repositorio con `git config user.name` y `git config user.email`.

```bash
git init --bare -b main remoto.git
git clone remoto.git ana
cd ana
echo uno > a.txt
git add a.txt
git commit -m "Uno"
git push -u origin main
cd ..
git clone remoto.git beto
cd beto
echo dos > b.txt
git add b.txt
git commit -m "Dos"
git push
cd ../ana
echo tres > c.txt
git add c.txt
git commit -m "Tres"
git push
git fetch
git status
git log --oneline --all
```

Después ejecutala paso a paso y explicá cada diferencia entre tu predicción y lo que pasó.

**Para darla por resuelta:** las predicciones escritas antes de ejecutar, la salida real de cada `git push`, del `git status` y del `git log`, y, por cada diferencia, una explicación de por qué Git se comportó así.

### Consigna 2 (romper)

**Provocar y diagnosticar tres errores.** Con un remoto desnudo y dos copias creadas por vos dentro de `practica/consigna2`, provocá a propósito tres errores distintos: un envío rechazado porque la otra copia se adelantó, un `git pull` que se detiene porque las dos historias avanzaron por separado, y un `git clone` de una dirección que no existe. Para cada uno, copiá el comando y lo que mostró Git, señalá en el mensaje qué te dice sobre la causa y escribí cómo se corrige, ejecutando la corrección. No uses ninguna opción que fuerce el envío.

**Para darla por resuelta:** tres entradas con «comando, mensaje de Git, causa en una frase» y el comando que lo corrige con su resultado.

### Consigna 3 (explicar)

**Explicar fetch y pull con un ejemplo propio.** En `practica/consigna3`, armá un remoto desnudo y dos copias. Hacé que una copia mande un cambio a un archivo de texto tuyo, distinto del de la presentación, y en la otra mirá `git log --oneline --all` antes y después de `git fetch`, y mirá `git status`. Después hacé `git pull` y volvé a mirar. Explicá con tus palabras qué cambió en cada paso, qué es `origin/main` y por qué `git fetch` no modifica tus archivos.

**Para darla por resuelta:** la salida de los cuatro comandos de revisión y una explicación propia de qué hace cada uno y qué pasa con `origin/main` y con `main`.

### Consigna 4 (implementar)

**Un ciclo de trabajo entre dos personas.** En `practica/consigna4`, simulá a dos personas con un remoto desnudo y dos copias, con identidades distintas. Una crea el proyecto y lo manda. La otra lo clona, agrega un archivo propio y lo manda. La primera, sin haber traído nada, agrega otro archivo y lo manda: tiene que ser rechazado. Resolvé el rechazo con `git fetch`, `git merge` y `git push`, y hacé que la otra copia quede igual con `git pull`. Al final las dos copias tienen que mostrar la misma historia.

**Para darla por resuelta:** la salida del envío rechazado, de la integración y del último `git push`, y el dibujo de `git log --oneline --graph --all` de las dos copias, iguales.

### Consigna 5 (implementar)

**Un par de claves de práctica.** En `practica/consigna5`, creá una carpeta `claves` y generá adentro un par de claves con `ssh-keygen`, eligiendo el tipo, el archivo con `-f`, un comentario con `-C` y, solo para esta práctica, sin frase de contraseña. Mostrá los permisos de los dos archivos con `ls -l`, mostrá el contenido del archivo que se puede compartir, y volvé a pedir la misma clave para ver qué hace `ssh-keygen` cuando el archivo ya existe (respondé que no). Explicá qué archivo subirías a un servicio, cuál no mostrarías nunca y por qué una clave real merece una frase de contraseña. Por último, borrá solo los dos archivos que creaste. No uses la carpeta `.ssh` de tu usuario, no uses `ssh-add` ni `ssh-agent`, y no muestres el contenido del archivo privado.

**Para darla por resuelta:** la salida de `ls -l`, el contenido del archivo compartible, la pregunta de `ssh-keygen` ante el archivo repetido, tu explicación de las tres preguntas y el listado vacío de la carpeta al final.

## B6. Preguntas del cuestionario

Las tres se probaron con la situación real: q10 es el envío rechazado de la diapositiva 10, q11 es el `git status` de la diapositiva 8 y q12 sale de las diapositivas 14 a 16. Las corridas están en la transcripción de B7.

### Pregunta q10: Ana tiene un commit nuevo en su copia y escribe git push. Git responde «! [rejected] main -> main (fetch first)». ¿Qué pasó?

Correcta: **a**. Otra persona mandó antes un commit que Ana no tiene. Git protege la historia compartida y no deja enviar hasta que Ana lo traiga e integre (git fetch y git merge, o git pull). Su commit sigue en su copia.

- **a)** El remoto tiene un commit que Ana no tiene: Git no deja enviar hasta que lo traiga e integre, y su commit sigue a salvo en su copia — _correcta_
- **b)** El repositorio remoto está dañado y hay que volver a crearlo desde cero antes de poder enviar cualquier commit nuevo desde las copias — _Error: Cree que un rechazo es una rotura del remoto; es una protección y el remoto está sano._
- **c)** Ana no configuró su clave SSH y el servicio no sabe quién es, por eso rechaza cualquier envío que ella intente hacer desde su copia — _Error: Confunde el rechazo con un problema de autenticación; el mensaje habla de trabajo que Ana no tiene, no de quién es ella._
- **d)** El commit de Ana quedó mal escrito y Git lo descartó, así que tiene que repetirlo desde cero y volver a intentar el envío — _Error: Cree que Git descartó su commit; el commit sigue en su rama, lo que falta es traer lo que mandó la otra persona._

### Pregunta q11: Beto escribe git fetch y después git status dice «Your branch is behind 'origin/main' by 1 commit». ¿Qué significa?

Correcta: **b**. git fetch trajo un commit nuevo a origin/main, pero la rama main de Beto todavía no lo incorporó. «Behind» quiere decir que falta traer e integrar, por ejemplo con git pull; no hay nada sin enviar.

- **a)** Su rama main tiene un commit que todavía no se envió al remoto, y hay que usar git push para mandarlo antes de seguir trabajando — _Error: Invierte el sentido: «behind» (atrás) quiere decir que falta traer, no que falte enviar._
- **b)** Hay un commit nuevo que origin/main ya registra pero que su main no incorporó aún; falta integrarlo, por ejemplo con git pull — _correcta_
- **c)** El fetch falló y no trajo nada del remoto, así que tiene que repetirlo varias veces hasta que el mensaje diga que está al día — _Error: Cree que el fetch falló; sí trajo el commit a origin/main, lo que falta es integrarlo en main._
- **d)** El fetch ya cambió los archivos de su carpeta y los mezcló con los suyos, así que solo le falta revisar el resultado final — _Error: Cree que fetch integra; fetch solo mueve origin/main y no toca los archivos ni la rama._

### Pregunta q12: Creaste un par de claves con ssh-keygen y querés que GitHub te reconozca por SSH. ¿Qué archivo cargás en tu cuenta y qué hacés con el otro?

Correcta: **c**. Se carga la clave pública, el archivo que termina en .pub. La clave privada se queda en tu computadora y no se comparte nunca: quien la tenga puede hacerse pasar por vos.

- **a)** Cargás la clave privada, porque es la que prueba quién sos, y guardás la pública en tu computadora por si la necesitás — _Error: Invierte los papeles: la privada nunca se sube ni se comparte con ningún servicio._
- **b)** Cargás los dos archivos juntos, así el servicio puede verificar el par completo antes de aceptar cada una de tus conexiones — _Error: Cree que el servicio necesita las dos mitades; con la privada subida, cualquiera podría hacerse pasar por vos._
- **c)** Cargás el archivo que termina en .pub, la clave pública, y la privada queda en tu computadora sin compartirse con nadie — _correcta_
- **d)** No cargás ninguno: GitHub crea el par por su cuenta y te manda por correo el archivo que tenés que guardar — _Error: Cree que el servicio crea las claves; el par lo crea quien se identifica, con ssh-keygen, en su propia computadora._

Largo de cada opción (programa temporal con la misma función del validador, `longitudDeOpcion`):

| Pregunta | Subtema | a | b | c | d | Correcta | ¿Más larga? | ¿Más corta? |
|---|---|---|---|---|---|---|---|---|
| q1 | concepto-config | 87 | 79 | **77** | 99 | c | no | SÍ |
| q2 | concepto-config | **69** | 51 | 72 | 47 | a | no | no |
| q3 | concepto-config | 35 | 28 | 34 | **34** | d | no | no |
| q4 | commits-historial | 77 | **73** | 76 | 65 | b | no | no |
| q5 | commits-historial | 71 | 70 | 69 | **68** | d | no | SÍ |
| q6 | commits-historial | **87** | 87 | 86 | 93 | a | no | no |
| q7 | ramas-merge | 140 | **125** | 114 | 108 | b | no | no |
| q8 | ramas-merge | 126 | 124 | **125** | 118 | c | no | no |
| q9 | ramas-merge | 114 | 120 | 118 | **115** | d | no | no |
| q10 | remotos | **131** | 133 | 131 | 121 | a | no | no |
| q11 | remotos | 128 | **125** | 125 | 122 | b | no | no |
| q12 | remotos | 118 | 123 | **119** | 106 | c | no | no |

| Subtema | Preguntas | Correcta más larga | Correcta más corta |
|---|---|---|---|
| concepto-config | 3 | 0 | 1 |
| commits-historial | 3 | 0 | 1 |
| ramas-merge | 3 | 0 | 0 |
| remotos | 3 | 0 | 0 |
| **Total** | 12 | 0 | 2 |

Posiciones de la correcta: {"c":3,"a":3,"d":3,"b":3}

## B7. Verificación de comandos

> **Nota:** el usuario y el equipo reales fueron reemplazados por `estudiante` y `equipo`. La carpeta temporal de la sesión hace de directorio personal (`/home/estudiante`). Los hashes, las huellas, el dibujo de la clave y las horas de cada ejecución son distintos; el texto avisa que los de cada persona serán otros. Los mensajes son los de Git 2.53.0 y OpenSSH 10.2.

### Cómo se hizo

- Sesiones interactivas reales en un pseudo-terminal dentro de Ubuntu 26.04.1 LTS sobre WSL2, con un programa temporal fuera del repositorio.
- Cada sesión corrió en una carpeta temporal de Linux con `HOME` adentro, sin archivos de inicio, sin historial y con `GIT_CONFIG_GLOBAL=/dev/null`. `GIT_PAGER=cat` evita que `git log` abra un paginador dentro del pseudo-terminal. La carpeta se borró al terminar.
- No se ejecutó `sudo`, `rebase`, `stash`, `git reset --hard`, `git clean -f`, `--force`, `git branch -D`, `ssh-add`, `ssh-agent`, ninguna conexión SSH, ni se tocó `~/.ssh`. El verificador rechaza cualquier línea del guion con esos comandos o con `cat` de un archivo privado.
- Al final se comprobó que `~/.bash_history` quedó igual (`998 1796166860`), que no quedó ninguna carpeta `sesion-*` en `/tmp` y que `~/.ssh` no existe en la cuenta de prueba.
- **Líneas de progreso de Git.** Git escribe líneas como «Counting objects: 100% (5/5)» con retornos de carro, y en el pseudo-terminal salen pegadas. Un programa temporal las reduce al estado final, que es lo que una terminal muestra. No se cambió ningún dato: números, hashes y mensajes son los reales.
- El verificador compara cada comando y cada consola del texto con la transcripción real: 89 comandos y 17 consolas, sin diferencias.
- Las claves de la diapositiva 15 y 16 se crearon una sola vez, en una carpeta temporal que se borró; la clave de práctica no se usó en ningún servicio.

### Comandos

| Comando | Dónde se usa | Estado |
|---|---|---|
| `mkdir remotos` | 3 | Ejecutado |
| `cd remotos` | 3 | Ejecutado |
| `git init --bare -b main remoto.git` | 3 | Ejecutado |
| `ls remoto.git` | 3 | Ejecutado |
| `git clone remoto.git ana` | 4 | Ejecutado |
| `cd ana` | 4 | Ejecutado |
| `git remote` | 4 | Ejecutado |
| `git remote -v` | 4 | Ejecutado |
| `git status` | 4 | Ejecutado |
| `git config user.name "Ana Pérez"` | 5 | Ejecutado |
| `git config user.email ana@ejemplo.org` | 5 | Ejecutado |
| `echo "Compras: pan" > lista.txt` | 5 | Ejecutado |
| `git add lista.txt` | 5 | Ejecutado |
| `git commit -m "Empieza la lista"` | 5 | Ejecutado |
| `git push -u origin main` | 5 | Ejecutado |
| `git branch -r` | 6 | Ejecutado |
| `git log --oneline --all` | 6 | Ejecutado |
| `cd ..` | 7 | Ejecutado |
| `git clone remoto.git beto` | 7 | Ejecutado |
| `cd beto` | 7 | Ejecutado |
| `git config user.name "Beto Gómez"` | 7 | Ejecutado |
| `git config user.email beto@ejemplo.org` | 7 | Ejecutado |
| `git log --oneline` | 7 | Ejecutado |
| `cd ../ana` | 8 | Ejecutado |
| `echo "Compras: leche" >> lista.txt` | 8 | Ejecutado |
| `git commit -am "Agrega leche"` | 8 | Ejecutado |
| `git push` | 8 | Ejecutado |
| `cd ../beto` | 8 | Ejecutado |
| `git fetch` | 8 | Ejecutado |
| `git status` | 8 | Ejecutado |
| `git log --oneline --all` | 8 | Ejecutado |
| `git pull` | 9 | Ejecutado |
| `git log --oneline` | 9 | Ejecutado |
| `echo "Compras: huevos" >> lista.txt` | 10 | Ejecutado |
| `git commit -am "Agrega huevos"` | 10 | Ejecutado |
| `git push` | 10 | Ejecutado |
| `cd ../ana` | 10 | Ejecutado |
| `echo "Arroz" > despensa.txt` | 10 | Ejecutado |
| `git add despensa.txt` | 10 | Ejecutado |
| `git commit -m "Agrega la despensa"` | 10 | Ejecutado |
| `git fetch` | 11 | Ejecutado |
| `git merge -m "Integra los cambios de Beto" origin/main` | 11 | Ejecutado |
| `git push` | 11 | Ejecutado |
| `git log --oneline --graph --all` | 11 | Ejecutado |
| `git switch -c oferta` | 12 | Ejecutado |
| `echo "Oferta: queso" > oferta.txt` | 12 | Ejecutado |
| `git add oferta.txt` | 12 | Ejecutado |
| `git commit -m "Agrega la oferta"` | 12 | Ejecutado |
| `git push -u origin oferta` | 12 | Ejecutado |
| `git branch -r` | 12 | Ejecutado |
| `cd ../beto` | 12 | Ejecutado |
| `git fetch` | 12 | Ejecutado |
| `ssh -V` | 13 | Ejecutado |
| `mkdir claves` | 15 | Ejecutado |
| `ssh-keygen -t ed25519 -f claves/mi_clave -N "" -C "practica"` | 15 | Ejecutado |
| `ls -l claves` | 16 | Ejecutado |
| `cat claves/mi_clave.pub` | 16 | Ejecutado |
| `ssh-keygen -t ed25519 -f claves/mi_clave -N "" -C "otra"` | 17 | Ejecutado |
| `mkdir guiado` | 19 | Ejecutado |
| `cd guiado` | 19 | Ejecutado |
| `git init --bare -b main central.git` | 19 | Ejecutado |
| `git clone central.git yo` | 19 | Ejecutado |
| `cd yo` | 19 | Ejecutado |
| `git config user.name "Ana Pérez"` | 19 | Ejecutado |
| `git config user.email ana@ejemplo.org` | 19 | Ejecutado |
| `echo "Mi primer proyecto" > leeme.txt` | 19 | Ejecutado |
| `git add leeme.txt` | 19 | Ejecutado |
| `git commit -m "Primer commit"` | 19 | Ejecutado |
| `git push -u origin main` | 19 | Ejecutado |
| `git log --oneline --all` | 19 | Ejecutado |
| `exit` | 19 | Ejecutado |
| `mkdir solo` | 22 | Ejecutado |
| `cd solo` | 22 | Ejecutado |
| `git init -q` | 22 | Ejecutado |
| `git branch -m main` | 22 | Ejecutado |
| `git config user.name "Ana Pérez"` | 22 | Ejecutado |
| `git config user.email ana@ejemplo.org` | 22 | Ejecutado |
| `echo "Compras: pan" > lista.txt` | 22 | Ejecutado |
| `git add lista.txt` | 22 | Ejecutado |
| `git commit -m "Empieza la lista"` | 22 | Ejecutado |
| `git push` | 22 | Ejecutado |
| `git push origin main` | 22 | Ejecutado |
| `git clone no-existe.git` | 22 | Ejecutado |
| `echo "Te" > bebidas.txt` | 23 | Ejecutado |
| `git add bebidas.txt` | 23 | Ejecutado |
| `git commit -m "Agrega bebidas"` | 23 | Ejecutado |
| `git pull` | 23 | Ejecutado |
| `git push --force` | diapositivas 21 (aviso) | **No ejecutado**: solo se dice, sin escribirlo, que existe una opción que fuerza el envío y que no se usa |
| `git config pull.rebase ...` | diapositiva 23 (aviso de Git) | **No ejecutado**: aparece solo dentro del mensaje real de Git |
| Generar el par con `ssh-keygen -t ed25519 -C` (ubicación por defecto, con frase de contraseña), cargar la pública y `ssh -T git@github.com` | diapositiva 18 | **Probado por el usuario el 2026-12-19** en su Ubuntu (WSL2) con una cuenta real; respondió «Hi USUARIO! You've successfully authenticated, but GitHub does not provide shell access.». La primera conexión mostró la huella ED25519 y pidió `yes`; la huella `SHA256:+DiY3wvvV6TuJJhbpZisF/zLDA0zPMSvHdkr4UvCOqU` coincide con la de la documentación «GitHub's SSH key fingerprints» (comparada el 2026-12-19). No se publican su usuario ni su correo |
| Clonar por una dirección SSH de GitHub | no está en el texto | **No probado y no incluido** (queda para la prueba de E0) |
| `git remote add` con una dirección de GitHub y enviar a GitHub | diapositiva 13 (nota «No probado») | **No probado**; queda para la prueba de E0 |
| `ssh-add`, `ssh-agent`, `~/.ssh` | diapositivas 17 y 20 (notas) | **No ejecutado**: solo se nombran para decir que no se usan |

### Transcripción real de la presentación

Cada bloque `## diapositiva N` es lo que se escribió para esa diapositiva. Los números siguen el texto final. Las secciones 98 y 99 son preparación o un `cd` y no están en ninguna diapositiva: la 98 hace que Beto envíe un commit antes de la diapositiva 23, y la 99 vuelve a `~/practica`.

```text
estudiante@equipo:~/practica$ export GIT_PAGER=cat
estudiante@equipo:~/practica$ 
## diapositiva 3
mkdir remotos
estudiante@equipo:~/practica$ cd remotos
estudiante@equipo:~/practica/remotos$ git init --bare -b main remoto.git
Initialized empty Git repository in /home/estudiante/practica/remotos/remoto.git/
estudiante@equipo:~/practica/remotos$ ls remoto.git
HEAD  config  description  hooks  info	objects	 refs
estudiante@equipo:~/practica/remotos$ 
## diapositiva 4
git clone remoto.git ana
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
estudiante@equipo:~/practica/remotos/ana$ 
## diapositiva 5
git config user.name "Ana Pérez"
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
estudiante@equipo:~/practica/remotos/ana$ 
## diapositiva 6
git branch -r
  origin/main
estudiante@equipo:~/practica/remotos/ana$ git log --oneline --all
fa88542 (HEAD -> main, origin/main) Empieza la lista
estudiante@equipo:~/practica/remotos/ana$ 
## diapositiva 7
cd ..
estudiante@equipo:~/practica/remotos$ git clone remoto.git beto
Cloning into 'beto'...
done.
estudiante@equipo:~/practica/remotos$ cd beto
estudiante@equipo:~/practica/remotos/beto$ git config user.name "Beto Gómez"
estudiante@equipo:~/practica/remotos/beto$ git config user.email beto@ejemplo.org
estudiante@equipo:~/practica/remotos/beto$ git log --oneline
fa88542 (HEAD -> main, origin/main, origin/HEAD) Empieza la lista
estudiante@equipo:~/practica/remotos/beto$ 
## diapositiva 8
cd ../ana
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
estudiante@equipo:~/practica/remotos/beto$ 
## diapositiva 9
git pull
Updating fa88542..0dc2e99
Fast-forward
 lista.txt | 1 +
 1 file changed, 1 insertion(+)
estudiante@equipo:~/practica/remotos/beto$ git log --oneline
0dc2e99 (HEAD -> main, origin/main, origin/HEAD) Agrega leche
fa88542 Empieza la lista
estudiante@equipo:~/practica/remotos/beto$ 
## diapositiva 10
echo "Compras: huevos" >> lista.txt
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
estudiante@equipo:~/practica/remotos/ana$ 
## diapositiva 11
git fetch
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
estudiante@equipo:~/practica/remotos/ana$ 
## diapositiva 12
git switch -c oferta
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
estudiante@equipo:~/practica/remotos/ana$ cd ../beto
estudiante@equipo:~/practica/remotos/beto$ git fetch
remote: Enumerating objects: 10, done.
remote: Counting objects: 100% (10/10), done.
remote: Compressing objects: 100% (6/6), done.
remote: Total 8 (delta 1), reused 0 (delta 0), pack-reused 0 (from 0)
Unpacking objects: 100% (8/8), 766 bytes | 766.00 KiB/s, done.
From /home/estudiante/practica/remotos/remoto
   55ab880..86afe3f  main       -> origin/main
 * [new branch]      oferta     -> origin/oferta
estudiante@equipo:~/practica/remotos/beto$ git branch -r
  origin/HEAD -> origin/main
  origin/main
  origin/oferta
estudiante@equipo:~/practica/remotos/beto$ 
## diapositiva 98
git pull
Updating 55ab880..86afe3f
Fast-forward
 despensa.txt | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 despensa.txt
estudiante@equipo:~/practica/remotos/beto$ echo "Compras: sal" >> lista.txt
estudiante@equipo:~/practica/remotos/beto$ git commit -am "Agrega sal"
[main ed12d1d] Agrega sal
 1 file changed, 1 insertion(+)
estudiante@equipo:~/practica/remotos/beto$ git push
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Delta compression using up to 20 threads
Compressing objects: 100% (3/3), done.
Writing objects: 100% (3/3), 312 bytes | 312.00 KiB/s, done.
Total 3 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To /home/estudiante/practica/remotos/remoto.git
   86afe3f..ed12d1d  main -> main
estudiante@equipo:~/practica/remotos/beto$ cd ../ana
estudiante@equipo:~/practica/remotos/ana$ git switch main
Switched to branch 'main'
Your branch is up to date with 'origin/main'.
estudiante@equipo:~/practica/remotos/ana$ 
## diapositiva 23
echo "Te" > bebidas.txt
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
estudiante@equipo:~/practica/remotos/ana$ 
## diapositiva 99
cd ~/practica
estudiante@equipo:~/practica$ 
## diapositiva 13
ssh -V
OpenSSH_10.2p1 Ubuntu-2ubuntu3.5, OpenSSL 3.5.5 27 Jan 2026
estudiante@equipo:~/practica$ 
## diapositiva 15
mkdir claves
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
estudiante@equipo:~/practica$ 
## diapositiva 16
ls -l claves
total 8
-rw------- 1 estudiante estudiante 399 Dec  4 15:41 mi_clave
-rw-r--r-- 1 estudiante estudiante  90 Dec  4 15:41 mi_clave.pub
estudiante@equipo:~/practica$ cat claves/mi_clave.pub
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIHIVcBuNo9TWGC43pOdtJNaLKJhCtAakOUjZYRGlOuXy practica
estudiante@equipo:~/practica$ 
## diapositiva 17
ssh-keygen -t ed25519 -f claves/mi_clave -N "" -C "otra"
Generating public/private ed25519 key pair.
claves/mi_clave already exists.
Overwrite (y/n)? n
estudiante@equipo:~/practica$ 
## diapositiva 22
mkdir solo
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

estudiante@equipo:~/practica/solo$ git push origin main
fatal: 'origin' does not appear to be a git repository
fatal: Could not read from remote repository.

Please make sure you have the correct access rights
and the repository exists.
estudiante@equipo:~/practica/solo$ git clone no-existe.git
fatal: repository 'no-existe.git' does not exist
estudiante@equipo:~/practica/solo$ 
## diapositiva 99
cd ~/practica
estudiante@equipo:~/practica$ 
## diapositiva 19
mkdir guiado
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

### Transcripción real de las consignas

Se ejecutó cada consigna en una carpeta nueva para comprobar que lo que pide se puede hacer y que da un resultado. La 1 termina con las dos historias separadas, como predice el texto; en la 2 aparecen los tres errores y la corrección; la 5 crea y borra las claves dentro de `consigna5/claves`.

```text
estudiante@equipo:~/practica$ export GIT_PAGER=cat
estudiante@equipo:~/practica$ 
## consigna 1
mkdir consigna1
estudiante@equipo:~/practica$ cd consigna1
estudiante@equipo:~/practica/consigna1$ git init --bare -b main remoto.git
Initialized empty Git repository in /home/estudiante/practica/consigna1/remoto.git/
estudiante@equipo:~/practica/consigna1$ git clone remoto.git ana
Cloning into 'ana'...
warning: You appear to have cloned an empty repository.
done.
estudiante@equipo:~/practica/consigna1$ cd ana
estudiante@equipo:~/practica/consigna1/ana$ git config user.name "Ana Pérez"
estudiante@equipo:~/practica/consigna1/ana$ git config user.email ana@ejemplo.org
estudiante@equipo:~/practica/consigna1/ana$ echo uno > a.txt
estudiante@equipo:~/practica/consigna1/ana$ git add a.txt
estudiante@equipo:~/practica/consigna1/ana$ git commit -m "Uno"
[main (root-commit) f55a01b] Uno
 1 file changed, 1 insertion(+)
 create mode 100644 a.txt
estudiante@equipo:~/practica/consigna1/ana$ git push -u origin main
Enumerating objects: 3, done.
Counting objects: 100% (3/3), done.
Writing objects: 100% (3/3), 211 bytes | 211.00 KiB/s, done.
Total 3 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To /home/estudiante/practica/consigna1/remoto.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
estudiante@equipo:~/practica/consigna1/ana$ cd ..
estudiante@equipo:~/practica/consigna1$ git clone remoto.git beto
Cloning into 'beto'...
done.
estudiante@equipo:~/practica/consigna1$ cd beto
estudiante@equipo:~/practica/consigna1/beto$ git config user.name "Beto Gómez"
estudiante@equipo:~/practica/consigna1/beto$ git config user.email beto@ejemplo.org
estudiante@equipo:~/practica/consigna1/beto$ echo dos > b.txt
estudiante@equipo:~/practica/consigna1/beto$ git add b.txt
estudiante@equipo:~/practica/consigna1/beto$ git commit -m "Dos"
[main b274dfd] Dos
 1 file changed, 1 insertion(+)
 create mode 100644 b.txt
estudiante@equipo:~/practica/consigna1/beto$ git push
Enumerating objects: 4, done.
Counting objects: 100% (4/4), done.
Delta compression using up to 20 threads
Compressing objects: 100% (2/2), done.
Writing objects: 100% (3/3), 268 bytes | 268.00 KiB/s, done.
Total 3 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To /home/estudiante/practica/consigna1/remoto.git
   f55a01b..b274dfd  main -> main
estudiante@equipo:~/practica/consigna1/beto$ cd ../ana
estudiante@equipo:~/practica/consigna1/ana$ echo tres > c.txt
estudiante@equipo:~/practica/consigna1/ana$ git add c.txt
estudiante@equipo:~/practica/consigna1/ana$ git commit -m "Tres"
[main 9c7e2cc] Tres
 1 file changed, 1 insertion(+)
 create mode 100644 c.txt
estudiante@equipo:~/practica/consigna1/ana$ git push
To /home/estudiante/practica/consigna1/remoto.git
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to '/home/estudiante/practica/consigna1/remoto.git'
hint: Updates were rejected because the remote contains work that you do not
hint: have locally. This is usually caused by another repository pushing to
hint: the same ref. If you want to integrate the remote changes, use
hint: 'git pull' before pushing again.
hint: See the 'Note about fast-forwards' in 'git push --help' for details.
estudiante@equipo:~/practica/consigna1/ana$ git fetch
remote: Enumerating objects: 4, done.
remote: Counting objects: 100% (4/4), done.
remote: Compressing objects: 100% (2/2), done.
remote: Total 3 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
Unpacking objects: 100% (3/3), 248 bytes | 248.00 KiB/s, done.
From /home/estudiante/practica/consigna1/remoto
   f55a01b..b274dfd  main       -> origin/main
estudiante@equipo:~/practica/consigna1/ana$ git status
On branch main
Your branch and 'origin/main' have diverged,
and have 1 and 1 different commits each, respectively.
  (use "git pull" if you want to integrate the remote branch with yours)

nothing to commit, working tree clean
estudiante@equipo:~/practica/consigna1/ana$ git log --oneline --all
9c7e2cc (HEAD -> main) Tres
b274dfd (origin/main, origin/HEAD) Dos
f55a01b Uno
estudiante@equipo:~/practica/consigna1/ana$ cd ../..
estudiante@equipo:~/practica$ 
## consigna 2
mkdir consigna2
estudiante@equipo:~/practica$ cd consigna2
estudiante@equipo:~/practica/consigna2$ git init --bare -b main remoto.git
Initialized empty Git repository in /home/estudiante/practica/consigna2/remoto.git/
estudiante@equipo:~/practica/consigna2$ git clone remoto.git ana
Cloning into 'ana'...
warning: You appear to have cloned an empty repository.
done.
estudiante@equipo:~/practica/consigna2$ cd ana
estudiante@equipo:~/practica/consigna2/ana$ git config user.name "Ana Pérez"
estudiante@equipo:~/practica/consigna2/ana$ git config user.email ana@ejemplo.org
estudiante@equipo:~/practica/consigna2/ana$ echo uno > a.txt
estudiante@equipo:~/practica/consigna2/ana$ git add a.txt
estudiante@equipo:~/practica/consigna2/ana$ git commit -m "Uno"
[main (root-commit) 971f5d6] Uno
 1 file changed, 1 insertion(+)
 create mode 100644 a.txt
estudiante@equipo:~/practica/consigna2/ana$ git push -u origin main
Enumerating objects: 3, done.
Counting objects: 100% (3/3), done.
Writing objects: 100% (3/3), 211 bytes | 211.00 KiB/s, done.
Total 3 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To /home/estudiante/practica/consigna2/remoto.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
estudiante@equipo:~/practica/consigna2/ana$ cd ..
estudiante@equipo:~/practica/consigna2$ git clone remoto.git beto
Cloning into 'beto'...
done.
estudiante@equipo:~/practica/consigna2$ cd beto
estudiante@equipo:~/practica/consigna2/beto$ git config user.name "Beto Gómez"
estudiante@equipo:~/practica/consigna2/beto$ git config user.email beto@ejemplo.org
estudiante@equipo:~/practica/consigna2/beto$ echo dos > b.txt
estudiante@equipo:~/practica/consigna2/beto$ git add b.txt
estudiante@equipo:~/practica/consigna2/beto$ git commit -m "Dos"
[main e76b371] Dos
 1 file changed, 1 insertion(+)
 create mode 100644 b.txt
estudiante@equipo:~/practica/consigna2/beto$ git push
Enumerating objects: 4, done.
Counting objects: 100% (4/4), done.
Delta compression using up to 20 threads
Compressing objects: 100% (2/2), done.
Writing objects: 100% (3/3), 268 bytes | 268.00 KiB/s, done.
Total 3 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To /home/estudiante/practica/consigna2/remoto.git
   971f5d6..e76b371  main -> main
estudiante@equipo:~/practica/consigna2/beto$ cd ../ana
estudiante@equipo:~/practica/consigna2/ana$ echo tres > c.txt
estudiante@equipo:~/practica/consigna2/ana$ git add c.txt
estudiante@equipo:~/practica/consigna2/ana$ git commit -m "Tres"
[main 596411d] Tres
 1 file changed, 1 insertion(+)
 create mode 100644 c.txt
estudiante@equipo:~/practica/consigna2/ana$ git push
To /home/estudiante/practica/consigna2/remoto.git
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to '/home/estudiante/practica/consigna2/remoto.git'
hint: Updates were rejected because the remote contains work that you do not
hint: have locally. This is usually caused by another repository pushing to
hint: the same ref. If you want to integrate the remote changes, use
hint: 'git pull' before pushing again.
hint: See the 'Note about fast-forwards' in 'git push --help' for details.
estudiante@equipo:~/practica/consigna2/ana$ git pull
remote: Enumerating objects: 4, done.
remote: Counting objects: 100% (4/4), done.
remote: Compressing objects: 100% (2/2), done.
remote: Total 3 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
Unpacking objects: 100% (3/3), 248 bytes | 248.00 KiB/s, done.
From /home/estudiante/practica/consigna2/remoto
   971f5d6..e76b371  main       -> origin/main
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
estudiante@equipo:~/practica/consigna2/ana$ git fetch
estudiante@equipo:~/practica/consigna2/ana$ git merge -m "Integra a Beto" origin/main
Merge made by the 'ort' strategy.
 b.txt | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 b.txt
estudiante@equipo:~/practica/consigna2/ana$ git push
Enumerating objects: 7, done.
Counting objects: 100% (7/7), done.
Delta compression using up to 20 threads
Compressing objects: 100% (4/4), done.
Writing objects: 100% (5/5), 552 bytes | 552.00 KiB/s, done.
Total 5 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To /home/estudiante/practica/consigna2/remoto.git
   e76b371..ba587d9  main -> main
estudiante@equipo:~/practica/consigna2/ana$ cd ..
estudiante@equipo:~/practica/consigna2$ git clone remotito.git otra
fatal: repository 'remotito.git' does not exist
estudiante@equipo:~/practica/consigna2$ ls
ana  beto  remoto.git
estudiante@equipo:~/practica/consigna2$ git clone remoto.git otra
Cloning into 'otra'...
done.
estudiante@equipo:~/practica/consigna2$ ls otra
a.txt  b.txt  c.txt
estudiante@equipo:~/practica/consigna2$ cd ..
estudiante@equipo:~/practica$ 
## consigna 3
mkdir consigna3
estudiante@equipo:~/practica$ cd consigna3
estudiante@equipo:~/practica/consigna3$ git init --bare -b main central.git
Initialized empty Git repository in /home/estudiante/practica/consigna3/central.git/
estudiante@equipo:~/practica/consigna3$ git clone central.git uno
Cloning into 'uno'...
warning: You appear to have cloned an empty repository.
done.
estudiante@equipo:~/practica/consigna3$ cd uno
estudiante@equipo:~/practica/consigna3/uno$ git config user.name "Ana Pérez"
estudiante@equipo:~/practica/consigna3/uno$ git config user.email ana@ejemplo.org
estudiante@equipo:~/practica/consigna3/uno$ echo "Receta" > receta.txt
estudiante@equipo:~/practica/consigna3/uno$ git add receta.txt
estudiante@equipo:~/practica/consigna3/uno$ git commit -m "Receta"
[main (root-commit) 1d68d82] Receta
 1 file changed, 1 insertion(+)
 create mode 100644 receta.txt
estudiante@equipo:~/practica/consigna3/uno$ git push -u origin main
Enumerating objects: 3, done.
Counting objects: 100% (3/3), done.
Writing objects: 100% (3/3), 219 bytes | 219.00 KiB/s, done.
Total 3 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To /home/estudiante/practica/consigna3/central.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
estudiante@equipo:~/practica/consigna3/uno$ cd ..
estudiante@equipo:~/practica/consigna3$ git clone central.git dos
Cloning into 'dos'...
done.
estudiante@equipo:~/practica/consigna3$ cd dos
estudiante@equipo:~/practica/consigna3/dos$ git config user.name "Beto Gómez"
estudiante@equipo:~/practica/consigna3/dos$ git config user.email beto@ejemplo.org
estudiante@equipo:~/practica/consigna3/dos$ cd ../uno
estudiante@equipo:~/practica/consigna3/uno$ echo "Sal" >> receta.txt
estudiante@equipo:~/practica/consigna3/uno$ git commit -am "Agrega sal"
[main 80b38bc] Agrega sal
 1 file changed, 1 insertion(+)
estudiante@equipo:~/practica/consigna3/uno$ git push
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Writing objects: 100% (3/3), 254 bytes | 254.00 KiB/s, done.
Total 3 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To /home/estudiante/practica/consigna3/central.git
   1d68d82..80b38bc  main -> main
estudiante@equipo:~/practica/consigna3/uno$ cd ../dos
estudiante@equipo:~/practica/consigna3/dos$ git log --oneline --all
1d68d82 (HEAD -> main, origin/main, origin/HEAD) Receta
estudiante@equipo:~/practica/consigna3/dos$ git fetch
remote: Enumerating objects: 5, done.
remote: Counting objects: 100% (5/5), done.
remote: Total 3 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
Unpacking objects: 100% (3/3), 234 bytes | 234.00 KiB/s, done.
From /home/estudiante/practica/consigna3/central
   1d68d82..80b38bc  main       -> origin/main
estudiante@equipo:~/practica/consigna3/dos$ git log --oneline --all
80b38bc (origin/main, origin/HEAD) Agrega sal
1d68d82 (HEAD -> main) Receta
estudiante@equipo:~/practica/consigna3/dos$ git status
On branch main
Your branch is behind 'origin/main' by 1 commit, and can be fast-forwarded.
  (use "git pull" to update your local branch)

nothing to commit, working tree clean
estudiante@equipo:~/practica/consigna3/dos$ git pull
Updating 1d68d82..80b38bc
Fast-forward
 receta.txt | 1 +
 1 file changed, 1 insertion(+)
estudiante@equipo:~/practica/consigna3/dos$ git log --oneline --all
80b38bc (HEAD -> main, origin/main, origin/HEAD) Agrega sal
1d68d82 Receta
estudiante@equipo:~/practica/consigna3/dos$ cd ../..
estudiante@equipo:~/practica$ 
## consigna 4
mkdir consigna4
estudiante@equipo:~/practica$ cd consigna4
estudiante@equipo:~/practica/consigna4$ git init --bare -b main compartido.git
Initialized empty Git repository in /home/estudiante/practica/consigna4/compartido.git/
estudiante@equipo:~/practica/consigna4$ git clone compartido.git maria
Cloning into 'maria'...
warning: You appear to have cloned an empty repository.
done.
estudiante@equipo:~/practica/consigna4$ cd maria
estudiante@equipo:~/practica/consigna4/maria$ git config user.name "Maria"
estudiante@equipo:~/practica/consigna4/maria$ git config user.email maria@ejemplo.org
estudiante@equipo:~/practica/consigna4/maria$ echo "Proyecto" > leeme.txt
estudiante@equipo:~/practica/consigna4/maria$ git add leeme.txt
estudiante@equipo:~/practica/consigna4/maria$ git commit -m "Empieza el proyecto"
[main (root-commit) 95c8609] Empieza el proyecto
 1 file changed, 1 insertion(+)
 create mode 100644 leeme.txt
estudiante@equipo:~/practica/consigna4/maria$ git push -u origin main
Enumerating objects: 3, done.
Counting objects: 100% (3/3), done.
Writing objects: 100% (3/3), 226 bytes | 226.00 KiB/s, done.
Total 3 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To /home/estudiante/practica/consigna4/compartido.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
estudiante@equipo:~/practica/consigna4/maria$ cd ..
estudiante@equipo:~/practica/consigna4$ git clone compartido.git juan
Cloning into 'juan'...
done.
estudiante@equipo:~/practica/consigna4$ cd juan
estudiante@equipo:~/practica/consigna4/juan$ git config user.name "Juan"
estudiante@equipo:~/practica/consigna4/juan$ git config user.email juan@ejemplo.org
estudiante@equipo:~/practica/consigna4/juan$ echo "Tarea de Juan" > juan.txt
estudiante@equipo:~/practica/consigna4/juan$ git add juan.txt
estudiante@equipo:~/practica/consigna4/juan$ git commit -m "Agrega la tarea de Juan"
[main d5acb6f] Agrega la tarea de Juan
 1 file changed, 1 insertion(+)
 create mode 100644 juan.txt
estudiante@equipo:~/practica/consigna4/juan$ git push
Enumerating objects: 4, done.
Counting objects: 100% (4/4), done.
Delta compression using up to 20 threads
Compressing objects: 100% (2/2), done.
Writing objects: 100% (3/3), 289 bytes | 289.00 KiB/s, done.
Total 3 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To /home/estudiante/practica/consigna4/compartido.git
   95c8609..d5acb6f  main -> main
estudiante@equipo:~/practica/consigna4/juan$ cd ../maria
estudiante@equipo:~/practica/consigna4/maria$ echo "Tarea de Maria" > maria.txt
estudiante@equipo:~/practica/consigna4/maria$ git add maria.txt
estudiante@equipo:~/practica/consigna4/maria$ git commit -m "Agrega la tarea de Maria"
[main 061200b] Agrega la tarea de Maria
 1 file changed, 1 insertion(+)
 create mode 100644 maria.txt
estudiante@equipo:~/practica/consigna4/maria$ git push
To /home/estudiante/practica/consigna4/compartido.git
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to '/home/estudiante/practica/consigna4/compartido.git'
hint: Updates were rejected because the remote contains work that you do not
hint: have locally. This is usually caused by another repository pushing to
hint: the same ref. If you want to integrate the remote changes, use
hint: 'git pull' before pushing again.
hint: See the 'Note about fast-forwards' in 'git push --help' for details.
estudiante@equipo:~/practica/consigna4/maria$ git fetch
remote: Enumerating objects: 4, done.
remote: Counting objects: 100% (4/4), done.
remote: Compressing objects: 100% (2/2), done.
remote: Total 3 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
Unpacking objects: 100% (3/3), 269 bytes | 269.00 KiB/s, done.
From /home/estudiante/practica/consigna4/compartido
   95c8609..d5acb6f  main       -> origin/main
estudiante@equipo:~/practica/consigna4/maria$ git merge -m "Integra la tarea de Juan" origin/main
Merge made by the 'ort' strategy.
 juan.txt | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 juan.txt
estudiante@equipo:~/practica/consigna4/maria$ git push
Enumerating objects: 7, done.
Counting objects: 100% (7/7), done.
Delta compression using up to 20 threads
Compressing objects: 100% (4/4), done.
Writing objects: 100% (5/5), 587 bytes | 587.00 KiB/s, done.
Total 5 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To /home/estudiante/practica/consigna4/compartido.git
   d5acb6f..73faaff  main -> main
estudiante@equipo:~/practica/consigna4/maria$ cd ../juan
estudiante@equipo:~/practica/consigna4/juan$ git pull
remote: Enumerating objects: 7, done.
remote: Counting objects: 100% (7/7), done.
remote: Compressing objects: 100% (4/4), done.
remote: Total 5 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
Unpacking objects: 100% (5/5), 567 bytes | 567.00 KiB/s, done.
From /home/estudiante/practica/consigna4/compartido
   d5acb6f..73faaff  main       -> origin/main
Updating d5acb6f..73faaff
Fast-forward
 maria.txt | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 maria.txt
estudiante@equipo:~/practica/consigna4/juan$ git log --oneline --graph --all
*   73faaff (HEAD -> main, origin/main, origin/HEAD) Integra la tarea de Juan
|\  
| * d5acb6f Agrega la tarea de Juan
* | 061200b Agrega la tarea de Maria
|/  
* 95c8609 Empieza el proyecto
estudiante@equipo:~/practica/consigna4/juan$ cd ../maria
estudiante@equipo:~/practica/consigna4/maria$ git log --oneline --graph --all
*   73faaff (HEAD -> main, origin/main, origin/HEAD) Integra la tarea de Juan
|\  
| * d5acb6f Agrega la tarea de Juan
* | 061200b Agrega la tarea de Maria
|/  
* 95c8609 Empieza el proyecto
estudiante@equipo:~/practica/consigna4/maria$ cd ../..
estudiante@equipo:~/practica$ 
## consigna 5
mkdir consigna5
estudiante@equipo:~/practica$ cd consigna5
estudiante@equipo:~/practica/consigna5$ mkdir claves
estudiante@equipo:~/practica/consigna5$ ssh-keygen -t ed25519 -f claves/clave_practica -N "" -C "consigna5"
Generating public/private ed25519 key pair.
Your identification has been saved in claves/clave_practica
Your public key has been saved in claves/clave_practica.pub
The key fingerprint is:
SHA256:7m0gWZOvWWW3IbK4zQXclyGecMpnCgGy6/BOoTxzJfI consigna5
The key's randomart image is:
+--[ED25519 256]--+
|    . ..         |
|     o  . . o .  |
|    .    = * o o |
|     .  = * X =  |
|  o + .oS= X + o |
| . B +o.o = . .  |
|  = E  ..O .     |
|   *   .+.+      |
|    .   ...      |
+----[SHA256]-----+
estudiante@equipo:~/practica/consigna5$ ls -l claves
total 8
-rw------- 1 estudiante estudiante 399 Dec  4 15:43 clave_practica
-rw-r--r-- 1 estudiante estudiante  91 Dec  4 15:43 clave_practica.pub
estudiante@equipo:~/practica/consigna5$ cat claves/clave_practica.pub
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIDXhmE8XFXa/oGzIQuLbkP0qQVUeehbsJfNcZbEMR0WB consigna5
estudiante@equipo:~/practica/consigna5$ ssh-keygen -t ed25519 -f claves/clave_practica -N "" -C "otra"
Generating public/private ed25519 key pair.
claves/clave_practica already exists.
Overwrite (y/n)? n
estudiante@equipo:~/practica/consigna5$ rm claves/clave_practica claves/clave_practica.pub
estudiante@equipo:~/practica/consigna5$ ls claves
```

## B8. Decisiones y dudas

### Decisiones que tomé

1. **`requiere`: solo el subtema 8**, como dice `e0-subtemas.md`.
2. **El «remoto» es un repositorio desnudo hecho por el estudiante y «la otra persona» es una segunda copia con otra identidad local.** Así todo se practica sin cuenta, sin internet y sin tocar nada fuera de la carpeta de práctica. El texto avisa que con un servicio solo cambia la dirección.
3. **`git init --bare -b main`.** Con `-b main` el remoto y las copias usan `main` desde el principio, como GitHub. La diapositiva 22 usa `git branch -m main` (visto en el subtema 8) en el repositorio sin remoto.
4. **`fetch` y `merge` antes que `pull`.** La diapositiva 8 muestra `fetch` y lo que cambia en `status` y `log`; la 9, `pull`; la 11, la integración paso a paso con `fetch` y `merge -m`. El `pull` que se detiene por ramas separadas se deja como error de la diapositiva 23. **Git 2.53.0 no integra solo cuando las historias se separan**: pide elegir entre fusionar, `rebase` o solo avance rápido. El texto nombra el rebase solo como lo que el mensaje ofrece y dice que no se ve.
5. **`git merge -m` siempre**, como en el subtema 8.
6. **La diapositiva 23 oculta la preparación** (Beto envía un commit): se hizo en la sección 98 del guion, sin mostrarla, para no pasar de 50 minutos, y el texto de la diapositiva lo dice («Beto ya mandó un commit nuevo»). La transcripción de B7 sí la incluye.
7. **Aviso de «git pull» en la diapositiva 8.** El `git status` real dice «use "git pull" to update your local branch»; la nota lo señala antes de enseñar `pull` en la 9, porque es la salida real.
8. **SSH: solo lo que se puede probar sin cuenta.** Se ejecuta `ssh -V` (diapositiva 13) y `ssh-keygen` con `-t ed25519 -f claves/mi_clave -N "" -C "practica"` dentro de la carpeta de práctica (diapositivas 15 a 17). `-N ""` (sin frase de contraseña) es solo para la práctica y el texto lo dice dos veces, con la indicación de que una clave real lleva frase de contraseña. Tipo `ed25519`: es el que usa la documentación de GitHub.
9. **Lo que necesita GitHub real está marcado «no probado»**: la diapositiva 18 lleva un aviso destacado y cita la documentación; el informe y B7 lo repiten. No hay ninguna instrucción que dependa de una cuenta en las consignas.
10. **La clave privada nunca se muestra**: el texto lo dice con negrita y solo se hace `cat` de la pública. La consigna 5 pide no mostrar la privada.
11. **La consigna 5 borra solo los dos archivos que crea** en `practica/consigna5/claves`; la clave existe únicamente dentro de esa carpeta. Además de crear la clave, pide responder «n» al volver a pedirla, para ver la pregunta de `ssh-keygen` antes de reemplazar un archivo.
12. **Referencias.** Tres lecturas obligatorias de Pro Git y una de GitHub Docs (`gh-ssh-generar`, gratuita y verificada); `gh-ssh-agregar` y `ssh-keygen-man` son opcionales. Ver B4 para lo que no se citó y para la página de Pro Git leída de forma parcial.
13. **`minutosEstimados: 100`.** Presentación, unos 49,6 minutos; lectura de cuatro lecturas obligatorias, unos 25; cinco consignas, unos 25. El plan de `unidad.md` pasa de 90 a 100.
14. **Preguntas.** q10, q11 y q12; las correctas son a, b y c, y no son ni la más larga ni la más corta de su pregunta. Con ellas `e0-git` tiene 12 preguntas (regla A3: mínimo 8, máximo 12 con 4 subtemas, al menos 3 por subtema).
15. **`e0-git` pasa a `escrita`** con la lista de los 33 términos de sus cuatro subtemas y una descripción; el validador lo acepta (0 errores, 0 avisos).
16. **Los pull requests no se cubren**: el texto lo dice en la diapositiva 21. Son parte del flujo con GitHub, pero dependen de una cuenta y no están en el alcance de `e0-subtemas.md`.

### Dudas

1. **Lo no probado.** Subir la clave pública a GitHub, `ssh -T git@github.com` y clonar por SSH requieren una cuenta; las pruebas las tenés que hacer vos (ver el informe final).
2. **Notas más cortas que 80 palabras.** Ver B2: se priorizó el tope de 50 minutos.
3. **El texto no enseña a crear una rama local a partir de una rama remota** (`origin/oferta`), ni `git remote add`. Quedan fuera por el alcance; la diapositiva 12 lo dice. ¿Querés una diapositiva para eso?
4. **La lectura `pg-contribuir`** se leyó de forma parcial: conviene que la abras y confirmes que «Private Small Team» está donde lo decimos.
5. **Clave sin frase de contraseña en la práctica.** Es lo más simple de ejecutar sin interacción; si preferís que el estudiante use una frase real, hay que enseñar a escribirla en la terminal, con el riesgo de olvidarla en el ejercicio.

## C6. Ajustes posteriores (parte A de C6)

1. **Diapositiva nueva «Conectar un repositorio que ya existe» (la 13).** Practica `git remote add origin`, `git remote -v`, `git push -u origin main`, `git status` y `git branch -vv` con un remoto desnudo local (transcripción real en Ubuntu, `GIT_CONFIG_GLOBAL=/dev/null`, sin `--global`). La variante de GitHub por SSH (`git@github.com:USUARIO/REPOSITORIO.git`, con USUARIO y REPOSITORIO como nombres de ejemplo; la documentación escribe `OWNER/REPOSITORY`) se cita de la documentación de GitHub («Managing remote repositories», leída el 2026-12-05) y de Pro Git («Adding Remote Repositories»), y está marcada **no probado**. Esa página de GitHub **no está en el catálogo** de recursos: se nombra en el texto, sin `{{ref:}}`.
2. **`init.defaultBranch`.** En el entorno de prueba (`GIT_CONFIG_GLOBAL=/dev/null`) `git config --get init.defaultBranch` no devuelve nada (código 1) y `git init` crea `master`, así que **sí hace falta renombrar**. Se usa `git branch -m main` (el del subtema 8); `-M` es `--move --force` y acá no hace falta. La diapositiva lo dice y avisa que si en tu máquina ya es `main` no hace falta.
3. **El subtema sigue en 26 diapositivas con 49,9 minutos** (fórmula del validador, tope 50). Para que entrara se quitó lo siguiente (la numeración de este esquema anterior a C6 corre un lugar desde la diapositiva 13):
   - De «Enviar una rama nueva»: la parte de Beto (`cd ../beto`, `git fetch`, `git branch -r` y su salida real), dos viñetas y una frase de la nota; queda una frase que dice que otra persona verá `origin/oferta` y no una rama propia.
   - De «Errores frecuentes: el remoto»: el segundo error (`git push origin main`, «'origin' does not appear to be a git repository»), que decía lo mismo que el primero; quedan dos errores (sin remoto y clonar una dirección que no existe). La nota ahora manda a la diapositiva nueva.
   - De «Ejemplo guiado»: las dos líneas `exit` finales y parte de la nota.
   - Recortes de redacción (sin quitar ideas) en las notas de las diapositivas «Compartir un proyecto», «Un repositorio remoto», «Enviar: git push», «Una segunda persona», «fetch», «pull», «Qué es SSH», «Un par de claves», «Ver la clave pública», «Cuidar las claves» (se quitó la mención de `ssh-agent`), «Usar la clave en GitHub», «Lectura», «Cuándo conviene cada cosa» (se quitó la mención de usuario y contraseña y de los pull requests), «Consignas» y «Cierre».
4. **Nota de «traer con ramas separadas»:** se agregó una línea que dice que el mensaje sugiere `git config --global`, que este curso no usa `--global` y que no hay que ejecutarlo.
5. **Dudas 3 y 4 de B8:** `git remote add` ya se enseña (diapositiva 13). Las referencias `pg-contribuir`, `pg-remotos`, `gh-ssh-generar` y `gh-ssh-agregar` se volvieron a abrir el 2026-12-05 y los encabezados coinciden: «Private Small Team» (sección de «5.2 Distributed Git - Contributing to a Project»), «Adding Remote Repositories» (dentro de «2.5 Git Basics - Working with Remotes»), «About SSH key passphrases» y «Generating a new SSH key» (en «Generating a new SSH key and adding it to the ssh-agent») y «Adding a new SSH key to your GitHub account».
