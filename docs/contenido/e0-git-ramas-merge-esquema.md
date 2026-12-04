# Esquema del subtema `e0-git-ramas-merge` (paso C5)

Escrito junto con el texto, sin parada intermedia, por el mismo flujo de C2 a C4. Lo que sigue describe el contenido real de `content/`. El subtema es el tercero de la unidad `e0-git` y el octavo de E0.

## B1. Lector, alcance y entorno

### Datos de `docs/referencia/e0-subtemas.md` (listados antes de escribir)

| Dato | Valor |
|---|---|
| Título | Ramas, fusión y resolución de conflictos |
| Unidad | `e0-git` (Git y flujos de trabajo) |
| Id | `e0-git-ramas-merge` |
| Nivel y duración | F, 90 minutos en la lista (100 en este texto, ver decisiones) |
| Requiere | El subtema 7 (`e0-git-commits-historial`) |
| Fuentes propuestas | Pro Git, cap. 3: *Branches in a Nutshell*, *Basic Branching and Merging*, *Branch Management* (títulos confirmados en versiones traducidas); Missing Semester, clase 5 (solo el título verificado) |

### Lector

Estudiante de primer año de Ingeniería en Informática. Ya hizo los subtemas 6 y 7: sabe qué es Git y un repositorio, tiene su identidad configurada, y usa `git init`, `git status`, `git add`, `git commit`, `git log`, `git diff`, `git restore` y `git commit --amend`. De la terminal sabe `echo` con `>` y `>>`, `cat` y `ls`. Desarrolla en Windows y practica en Ubuntu (WSL2).

**Qué enseñó de verdad el subtema 7** (revisado en su `presentacion.md`): `init` (con `-q`), `status` (con `-s`), `add`, `commit` (con `-m`, `-a` y `--amend`), `log` (con `--oneline`, `-n`, `--stat` y `-p`), `diff` (con `--staged`), `restore` (con `--staged`), y la mención de `rm --cached` y `reset` solo para nombrarlos. **No enseñó `git revert`**, así que este subtema no lo usa. El mensaje largo de `git init` menciona `git branch -m` y dice que el nombre inicial cambiará a `main`: este subtema lo retoma.

### Alcance

| Entra | No entra |
|---|---|
| Qué es una rama y HEAD; listar con `git branch`; crear con `git branch nombre`; cambiar con `git switch` y `git switch -c`; `git checkout` solo como «lo mismo en material viejo» | `rebase`, `stash`, `cherry-pick`, `tag` |
| El nombre de la rama inicial y `git branch -m main` | Ramas remotas (subtema 9) |
| `git log nombre`, `git log --oneline --graph --all` | `git reset --hard`, `git clean -f`, `git branch -D` (solo se nombra el aviso de Git) |
| Cambios sin guardar al cambiar de rama (viajan o Git se niega) | `git mergetool` y editores (nano se nombra sin usarlo) |
| `git merge`: avance rápido y commit de fusión (con `-m`) | Estrategias de fusión y `git merge --squash` |
| Conflictos: leer los marcadores, resolver reescribiendo el archivo, `git add` y `git commit` | Deshacer una fusión terminada |
| `git merge --abort`; `git branch --merged`; `git branch -d` | |

### Entorno y reglas de seguridad

Ubuntu 26.04.1 LTS en WSL2, `git version 2.53.0`. Todo ocurre en repositorios que crea el estudiante dentro de la carpeta de práctica. La identidad se tomó de variables de entorno (`GIT_AUTHOR_NAME` y las otras tres) dentro de la sesión de prueba, con `GIT_CONFIG_GLOBAL=/dev/null`, así que **no se tocó ninguna configuración global ni de usuario**. Nada usa `--global`, `git reset --hard`, `git clean -f`, `git push --force` ni `git branch -D`. Los conflictos se resuelven **sin editor**, reescribiendo el archivo con `echo` y `>`. En la práctica real se usa un editor (nano viene con Ubuntu): el texto lo dice y no lo enseña ni lo ejecuta.

## B2. Esquema diapositiva por diapositiva

### Resumen

| N.º | Título | Conceptos nuevos | Palabras (visibles + nota) |
|---|---|---|---|
| 1 | Versiones paralelas de un proyecto: probar sin romper lo que anda | — | 117 + 127 |
| 2 | Probar algo sin romper lo que ya anda | — (motivación) | 95 + 78 |
| 3 | Qué es una rama | rama; HEAD; `git branch` | 167 + 59 |
| 4 | El nombre de la rama inicial | `git branch -m` | 109 + 55 |
| 5 | Crear una rama | `git branch nombre` | 82 + 33 |
| 6 | Cambiar de rama | `git switch`, `switch -c`; `checkout` | 142 + 67 |
| 7 | Cada rama tiene su propio trabajo | — (cada rama, su trabajo) | 121 + 41 |
| 8 | Qué tiene cada rama | `git log` con el nombre de una rama | 118 + 40 |
| 9 | Ver todas las ramas juntas | `--graph`, `--all` | 85 + 46 |
| 10 | Cambios sin guardar al cambiar de rama | cambios sin guardar al cambiar de rama | 163 + 68 |
| 11 | Fusionar: el avance rápido | fusión; avance rápido; `git merge` | 193 + 52 |
| 12 | Fusionar historias que se separaron | commit de fusión; `merge -m` | 144 + 58 |
| 13 | Borrar una rama ya fusionada | `--merged`; `branch -d` | 108 + 76 |
| 14 | Cuando dos ramas cambian la misma línea | conflicto | 244 + 50 |
| 15 | Leer los marcadores | marcadores de conflicto | 54 + 43 |
| 16 | Resolver: dejar el archivo como debe quedar | resolver reescribiendo el archivo | 76 + 69 |
| 17 | Terminar la fusión | `git add` + `git commit` para cerrar | 149 + 46 |
| 18 | Abortar una fusión | `git merge --abort` | 179 + 43 |
| 19 | Ejemplo guiado: de una rama a la fusión | — (ejemplo guiado) | 208 + 50 |
| 20 | Lectura | — | 27 + 61 |
| 21 | Cuándo usar ramas y cuándo no | — | 104 + 56 |
| 22 | Errores frecuentes: las ramas | — | 214 + 49 |
| 23 | Errores frecuentes: la fusión | — | 172 + 68 |
| 24 | Consignas | — | 78 + 43 |
| 25 | Cierre | — | 85 + 61 |

### Duración

Fórmula del validador (`estimarMinutos`, importada de `src/lib/contenido/presentacion.ts`): diapositivas × 0,5 + palabras (visibles y de `Note:`, solo las que tienen letra o número) / 130.

| Cálculo | Diapositivas | Palabras | Minutos |
|---|---|---|---|
| **Texto escrito** | 25 | 4673 | **48,4** |
| Rango pedido | — | — | 38 a 50 |

Las notas (`Note:`) quedan entre 33 y 127 palabras, casi todas por debajo de las 80 pedidas: subirlas todas a 80 llevaría la presentación a unos 54 minutos, por encima del tope de 50. Se priorizó el tope.

### Término, dónde se define y dónde se usa por primera vez

Generada y verificada por un programa temporal fuera del repositorio. Busca cada término, y cada comando o sintaxis nueva, fuera de los bloques de consola y en las notas; el resultado fue «0 usos antes de la definición». El nombre de carpeta `ramas` (`mkdir ramas`) está en la diapositiva 3, donde se define «rama». La portada y la diapositiva 2 hablan de «versiones paralelas» para no usar «rama» ni «fusión» antes de definirlas.

| Término | Se define en | Aparece (marcado) en | ¿Antes de definirse? |
|---|---|---|---|
| rama | 3 | 3 | No |
| HEAD | 3 | 3 | No |
| fusión | 11 | 11 | No |
| avance rápido | 11 | 11 | No |
| commit de fusión | 12 | 12 | No |
| conflicto | 14 | 14 | No |
| marcadores de conflicto | 15 | 15 | No |

## B3. Glosario borrador

| Término | Definición | Ejemplo |
|---|---|---|
| **rama** | Una línea de {{t:historial}} dentro de un {{t:repositorio}}: un nombre que apunta a un {{t:commit}} y se mueve al commit nuevo cada vez que se guarda uno estando en ella. | La rama pruebas guarda tus experimentos sin tocar la rama main. |
| **HEAD** | La marca con que {{t:git}} señala dónde estás parado: normalmente, la {{t:rama}} actual y su último {{t:commit}}. | En git log --oneline, (HEAD -> main) indica que estás en la rama main. |
| **fusión** | Juntar en la {{t:rama}} actual los {{t:commit}} de otra rama. | git merge pruebas trae a tu rama lo que hiciste en pruebas. |
| **avance rápido** | Una {{t:fusion}} que no necesita un {{t:commit}} nuevo porque la rama actual no tuvo cambios propios; {{t:git}} solo mueve su nombre hasta el último commit de la otra. | Si main no cambió mientras trabajabas en otra rama, fusionarla es un avance rápido. |
| **commit de fusión** | El {{t:commit}} que {{t:git}} crea al hacer una {{t:fusion}} de dos ramas que avanzaron por separado; tiene dos commits anteriores. | git log --graph lo muestra como el punto donde dos líneas de historia se juntan. |
| **conflicto** | Situación en que una {{t:fusion}} no puede decidir sola porque las dos ramas cambiaron las mismas líneas de un {{t:archivo}}; hay que elegir el resultado a mano. | Dos ramas cambian el título de titulo.txt de manera distinta y Git avisa CONFLICT al fusionarlas. |
| **marcadores de conflicto** | Las líneas <<<<<<<, ======= y >>>>>>> que {{t:git}} escribe dentro de un {{t:archivo}} en {{t:conflicto}} para separar las dos versiones; hay que borrarlas al resolver. | Entre <<<<<<< HEAD y ======= está la versión de tu rama; entre ======= y >>>>>>> otra, la de la otra rama. |

Reutilizados de los subtemas anteriores: commit, repositorio, historial, archivo y Git.

## B4. Referencias

| Id | Recurso y parte | Cómo se verificó (en la fuente) | Tipo |
|---|---|---|---|
| `pg-ramas` | Pro Git, cap. 3, «Branches in a Nutshell» | Se abrió <https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell> el 2026-12-04. Encabezado «3.1 Git Branching - Branches in a Nutshell», subtítulos «Creating a New Branch» y «Switching Branches». Muestra `git branch`, `git checkout`, `git checkout -b`, `git switch`, `git switch -c` y `git log --oneline --decorate --graph --all`. | Obligatoria. Inglés. Gratuita. |
| `pg-fusion` | Pro Git, cap. 3, «Basic Branching and Merging» | <https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging>, 2026-12-04. Subtítulos «Basic Branching», «Basic Merging» y «Basic Merge Conflicts». Trata fast-forward, commit de fusión, marcadores `<<<<<<<`, `git branch -d` y `git mergetool`. | Obligatoria. Inglés. Gratuita. |
| `pg-gestion` | Pro Git, cap. 3, «Branch Management» | <https://git-scm.com/book/en/v2/Git-Branching-Branch-Management>, 2026-12-04. Subtítulo «Changing a branch name». Trata `git branch`, `-v`, `--merged`, `--no-merged`, `-d`, `--move`; nombra `-D` y comandos de ramas remotas. | Obligatoria. Inglés. Gratuita. |

Los tres usan el recurso `pro-git` del catálogo (`acceso: gratuito`, comprobado en C4 y otra vez el 2026-12-04): no se agregó ningún recurso. Las páginas se leyeron en la web oficial; no se descargó nada. No se citó Missing Semester (clase 5) porque solo se verificó su título, ni Learn Git Branching, cuyos niveles de ramas no se pudieron comprobar.

## B5. Consignas

### Consigna 1 (predecir)

**Predecir antes de ejecutar.** Sin ejecutar nada, anotá qué esperás de esta secuencia: qué archivos muestra cada `ls`, cómo termina cada `git merge` (avance rápido, commit de fusión o conflicto) y cuántas líneas tendrá `git log --oneline` al final. Para ejecutarla después, creá una carpeta nueva dentro de `practica` (por ejemplo, `consigna1`) y, si tu identidad no está configurada en el nivel global, configurala solo en ese repositorio.

```bash
git init -q
git branch -m main
echo uno > a.txt
git add a.txt
git commit -m "Primero"
git switch -c ramaA
echo dos > b.txt
git add b.txt
git commit -m "Agrega b"
git switch main
ls
git merge ramaA
echo tres > a.txt
git commit -am "Cambia a"
git switch -c ramaB
echo cuatro > a.txt
git commit -am "Cambia a en ramaB"
git switch main
echo cinco > a.txt
git commit -am "Cambia a en main"
git merge ramaB
git status -s
ls
git merge --abort
git log --oneline
```

Después ejecutala paso a paso y explicá cada diferencia entre tu predicción y lo que pasó.

**Para darla por resuelta:** las predicciones escritas antes de ejecutar, la salida real de cada `ls`, de cada `git merge` y del último `git log --oneline`, y, por cada diferencia, una explicación de por qué Git se comportó así.

### Consigna 2 (romper)

**Provocar y diagnosticar tres errores.** En un repositorio nuevo dentro de `practica/consigna2`, con al menos un commit en `main`, provocá a propósito tres errores distintos: uno al intentar borrar con `git branch -d` una rama que tiene un commit que `main` no tiene, uno al cambiar de rama con un cambio sin guardar en un archivo que es distinto en las dos ramas, y uno al intentar guardar un commit en medio de una fusión con conflicto. Para cada uno, copiá el comando y lo que mostró Git, señalá en el mensaje qué te dice sobre la causa y escribí cómo se corrige, ejecutando la corrección. En ninguno uses la opción que borra sin preguntar.

**Para darla por resuelta:** tres entradas con «comando, mensaje de Git, causa en una frase» y el comando que lo corrige con su resultado.

### Consigna 3 (explicar)

**Explicar un conflicto propio.** En `practica/consigna3`, armá un archivo de tres líneas con un texto tuyo, distinto del de la presentación. Creá una rama que cambie solo la segunda línea y, en `main`, cambiá esa misma línea de otra manera. Fusioná la rama, mostrá el archivo con `cat` y explicá, línea por línea, qué significan los tres marcadores y qué texto de cada versión queda entre ellos. Después resolvelo dejando una mezcla de las dos versiones, cerrá la fusión y explicá con tus palabras por qué Git no pudo resolverlo solo.

**Para darla por resuelta:** la salida de `cat` con los marcadores, tu explicación de cada línea, el archivo ya resuelto y el dibujo de `git log --oneline --graph`.

### Consigna 4 (implementar)

**Un proyecto con dos versiones paralelas.** Creá en `practica/consigna4` un repositorio para algo tuyo: una lista de compras, apuntes, una receta. Con un primer commit en `main`, hacé dos ramas que salgan de ahí, cada una con un commit que agregue un archivo distinto. Fusioná las dos en `main`, una después de la otra, y fijate en cuál de las dos fusiones aparece `Fast-forward` y en cuál un commit de fusión. Al final mostrá el dibujo de la historia, borrá las dos ramas ya fusionadas y comprobá cuáles quedan.

**Para darla por resuelta:** la salida de las dos fusiones, el dibujo de `git log --oneline --graph --all`, la salida de `git branch --merged` antes de borrar y de `git branch` después, y una explicación de por qué una fusión fue avance rápido y la otra no.

### Consigna 5 (implementar)

**Abortar y después resolver.** En `practica/consigna5`, creá un archivo con una sola línea y un commit. Hacé que una rama y `main` cambien esa línea de maneras distintas, y fusioná: tiene que haber conflicto. Primero cancelá la fusión y comprobá con `git status` y `cat` que todo volvió a como estaba antes de fusionar. Después repetí la fusión y esta vez resolvela quedándote con el texto de la rama y no con el de `main`. Cerrá la fusión y mostrá la historia.

**Para darla por resuelta:** la salida de `git status` y de `cat` después de abortar, la de `cat` después de resolver, el dibujo de `git log --oneline --graph` y una frase que diga qué se perdió y qué se conservó en cada uno de los dos caminos.

## B6. Preguntas del cuestionario

Las tres se probaron con la situación real: q7 es la fusión de la diapositiva 11 (`Fast-forward`), q8 es el conflicto de las diapositivas 14 y 15, y q9 es el error de la diapositiva 10. Las tres corridas están en la transcripción de B7.

### Pregunta q7: Creás la rama arreglo desde main y hacés un commit en arreglo. Sin tocar main, volvés con git switch main y escribís git merge arreglo. ¿Qué pasa?

Correcta: **b**. main no tuvo commits propios desde que se creó arreglo, así que Git no tiene nada que juntar: solo mueve el nombre main hasta el commit de arreglo (avance rápido, Fast-forward). No hace falta un commit de fusión.

- **a)** Git crea un commit de fusión nuevo con dos commits anteriores, porque toda fusión necesita uno propio que junte las dos ramas en la historia — _Error: Cree que toda fusión crea un commit nuevo; el avance rápido solo mueve el nombre de la rama._
- **b)** main avanza hasta el commit de arreglo sin crear ningún commit nuevo, porque main no tuvo cambios propios desde la separación — _correcta_
- **c)** Aparece un conflicto en el archivo cambiado, porque las dos ramas salen del mismo commit y Git no sabe cuál elegir — _Error: Confunde partir del mismo commit con cambiar las mismas líneas; un conflicto necesita cambios en las dos ramas._
- **d)** No pasa nada y Git avisa que ya está todo al día, porque arreglo quedó incluida en main desde que la creaste — _Error: Cree que crear una rama la incluye en la otra; los commits nuevos de arreglo no están en main hasta fusionar._

### Pregunta q8: Después de git merge otra, git status dice «both modified: titulo.txt» y el archivo tiene las líneas <<<<<<< HEAD, ======= y >>>>>>> otra, con un texto de cada lado. ¿Cómo terminás la fusión?

Correcta: **c**. Las tres líneas son marcadores de conflicto: Git no eligió nada. Hay que dejar el texto final en el archivo, sin los marcadores, avisar que está resuelto con git add y cerrar con git commit.

- **a)** Escribís git commit directamente: Git ya eligió una de las dos versiones y las tres líneas son solo un aviso para que lo sepas — _Error: Cree que Git decidió solo; con un conflicto no eligió nada y se niega a guardar mientras el archivo no esté marcado como resuelto._
- **b)** Borrás la rama otra con git branch -d, así el conflicto desaparece y no hace falta tocar el archivo que quedó con las marcas — _Error: Cree que el conflicto depende de que exista la otra rama; la fusión sigue a medias y el archivo conserva las marcas._
- **c)** Dejás en el archivo el texto final sin las tres líneas de marcas, y después hacés git add titulo.txt y git commit para cerrar — _correcta_
- **d)** Repetís git merge otra hasta que las tres líneas desaparezcan solas, porque Git va resolviendo un poco en cada intento — _Error: Cree que Git resuelve de a poco; repetir la fusión no cambia el archivo, la decisión es tuya._

### Pregunta q9: Estás en main con un cambio sin guardar en receta.txt. Escribís git switch pruebas y Git responde «Your local changes to the following files would be overwritten by checkout: receta.txt». ¿Qué significa?

Correcta: **d**. receta.txt es distinto en main y en pruebas, y cambiar de rama pisaría tu cambio sin guardar, así que Git se niega. Hay que guardar el cambio con un commit, o descartarlo con git restore, antes de cambiar.

- **a)** La rama pruebas todavía no existe, y para poder cambiar hay que crearla antes con git switch -c pruebas desde main — _Error: Confunde el error con el de una rama inexistente, que dice «invalid reference»; esta rama existe._
- **b)** receta.txt quedó con un conflicto de fusión y hay que borrar las líneas de marcas que Git escribió antes de poder seguir — _Error: Cree que hay un conflicto; no hubo ninguna fusión, solo un cambio sin guardar._
- **c)** Cambiar de rama con archivos modificados solo lo puede hacer una persona administradora del repositorio, no cualquiera — _Error: Inventa un permiso especial; Git no pide privilegios, solo protege tu cambio sin guardar._
- **d)** Tu cambio sin guardar se perdería porque receta.txt es distinto en pruebas: hay que guardarlo o descartarlo primero — _correcta_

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

| Subtema | Preguntas | Correcta más larga | Correcta más corta |
|---|---|---|---|
| concepto-config | 3 | 0 | 1 |
| commits-historial | 3 | 0 | 1 |
| ramas-merge | 3 | 0 | 0 |
| **Total** | 9 | 0 | 2 |

Posiciones de la correcta: {"c":2,"a":2,"d":3,"b":2}

## B7. Verificación de comandos

> **Nota:** el usuario y el equipo reales fueron reemplazados por `estudiante` y `equipo`. La carpeta temporal de la sesión hace de directorio personal (`/home/estudiante`). Los hashes de cada ejecución son distintos; el texto avisa que los de cada persona serán otros. Los mensajes de Git son los de la versión 2.53.0.

### Cómo se hizo

- Sesiones interactivas reales en un pseudo-terminal dentro de Ubuntu 26.04.1 LTS sobre WSL2, con un programa temporal fuera del repositorio.
- Cada sesión corrió en una carpeta temporal de Linux con `HOME` adentro, sin archivos de inicio, sin historial y con `GIT_CONFIG_GLOBAL=/dev/null`. `GIT_PAGER=cat` evita que `git log` abra un paginador dentro del pseudo-terminal. La carpeta se borró al terminar.
- No se ejecutó `sudo`, `rebase`, `stash`, `cherry-pick`, `tag`, `git reset --hard`, `git clean -f`, `--force` ni `git branch -D`. El verificador rechaza cualquier línea del guion con alguno de ellos, y con `push`, `pull`, `clone` o `ssh`.
- Al final se comprobó que `~/.bash_history` quedó igual (`998 1796166860`), que no quedó ningún proceso `sleep` ni carpeta `sesion-*` en `/tmp`.
- El verificador compara cada comando y cada consola del texto con la transcripción real: 115 comandos y 19 consolas, sin diferencias.
- El aviso que Git da al fallar `git switch` con cambios sin guardar (diapositiva 10) y al negarse `git branch -d` (diapositiva 22) menciona `stash` y `-D`. Se pega tal cual salió; el texto aclara que no se usan.

### Comandos

| Comando | Dónde se usa | Estado |
|---|---|---|
| `mkdir ramas` | 3 | Ejecutado |
| `cd ramas` | 3 | Ejecutado |
| `git init -q` | 3 | Ejecutado |
| `echo "Pan casero" > receta.txt` | 3 | Ejecutado |
| `echo "Ideas para probar" > notas.txt` | 3 | Ejecutado |
| `git add receta.txt notas.txt` | 3 | Ejecutado |
| `git commit -m "Agrega la receta y las notas"` | 3 | Ejecutado |
| `git branch` | 3 | Ejecutado |
| `git log --oneline` | 3 | Ejecutado |
| `git branch -m main` | 4 | Ejecutado |
| `git branch` | 4 | Ejecutado |
| `git status` | 4 | Ejecutado |
| `git log --oneline` | 4 | Ejecutado |
| `git branch pruebas` | 5 | Ejecutado |
| `git branch` | 5 | Ejecutado |
| `git log --oneline` | 5 | Ejecutado |
| `git switch pruebas` | 6 | Ejecutado |
| `git branch` | 6 | Ejecutado |
| `git status` | 6 | Ejecutado |
| `git switch main` | 6 | Ejecutado |
| `git switch -c salsa` | 6 | Ejecutado |
| `git checkout pruebas` | 6 | Ejecutado |
| `git switch pruebas` | 7 | Ejecutado |
| `echo "Harina" > ingredientes.txt` | 7 | Ejecutado |
| `git add ingredientes.txt` | 7 | Ejecutado |
| `git commit -m "Agrega los ingredientes"` | 7 | Ejecutado |
| `ls` | 7 | Ejecutado |
| `git switch main` | 7 | Ejecutado |
| `echo "Horno fuerte" >> receta.txt` | 8 | Ejecutado |
| `git commit -am "Agrega la temperatura"` | 8 | Ejecutado |
| `git log --oneline main` | 8 | Ejecutado |
| `git log --oneline pruebas` | 8 | Ejecutado |
| `git log --oneline --graph --all` | 9 | Ejecutado |
| `git switch pruebas` | 10 | Ejecutado |
| `echo "Probar con levadura" >> notas.txt` | 10 | Ejecutado |
| `git switch main` | 10 | Ejecutado |
| `git status -s` | 10 | Ejecutado |
| `echo "Sal" >> receta.txt` | 10 | Ejecutado |
| `git restore receta.txt notas.txt` | 10 | Ejecutado |
| `git switch -c servir` | 11 | Ejecutado |
| `echo "Servir tibio" >> receta.txt` | 11 | Ejecutado |
| `git commit -am "Agrega como servir"` | 11 | Ejecutado |
| `git switch main` | 11 | Ejecutado |
| `git merge servir` | 11 | Ejecutado |
| `git log --oneline --graph --all` | 11 | Ejecutado |
| `git merge -m "Fusiona las pruebas" pruebas` | 12 | Ejecutado |
| `git log --oneline --graph --all` | 12 | Ejecutado |
| `git branch --merged` | 13 | Ejecutado |
| `git branch -d pruebas` | 13 | Ejecutado |
| `git branch -d salsa` | 13 | Ejecutado |
| `git branch -d servir` | 13 | Ejecutado |
| `git branch` | 13 | Ejecutado |
| `echo "Pan casero" > titulo.txt` | 14 | Ejecutado |
| `git add titulo.txt` | 14 | Ejecutado |
| `git commit -m "Agrega el titulo"` | 14 | Ejecutado |
| `git switch -c dulce` | 14 | Ejecutado |
| `echo "Pan dulce" > titulo.txt` | 14 | Ejecutado |
| `git commit -am "Titulo dulce"` | 14 | Ejecutado |
| `git switch main` | 14 | Ejecutado |
| `echo "Pan salado" > titulo.txt` | 14 | Ejecutado |
| `git commit -am "Titulo salado"` | 14 | Ejecutado |
| `git merge dulce` | 14 | Ejecutado |
| `git status` | 14 | Ejecutado |
| `cat titulo.txt` | 15 | Ejecutado |
| `echo "Pan dulce y salado" > titulo.txt` | 16 | Ejecutado |
| `cat titulo.txt` | 16 | Ejecutado |
| `git add titulo.txt` | 17 | Ejecutado |
| `git status` | 17 | Ejecutado |
| `git commit -m "Resuelve el titulo"` | 17 | Ejecutado |
| `git log --oneline --graph` | 17 | Ejecutado |
| `git switch -c otra` | 18 | Ejecutado |
| `echo "Pan integral" > titulo.txt` | 18 | Ejecutado |
| `git commit -am "Titulo integral"` | 18 | Ejecutado |
| `git switch main` | 18 | Ejecutado |
| `echo "Pan de maiz" > titulo.txt` | 18 | Ejecutado |
| `git commit -am "Titulo de maiz"` | 18 | Ejecutado |
| `git merge otra` | 18 | Ejecutado |
| `git merge --abort` | 18 | Ejecutado |
| `git status` | 18 | Ejecutado |
| `cat titulo.txt` | 18 | Ejecutado |
| `mkdir diario` | 19 | Ejecutado |
| `cd diario` | 19 | Ejecutado |
| `git init -q` | 19 | Ejecutado |
| `git branch -m main` | 19 | Ejecutado |
| `echo "Lunes: empece el curso" > diario.txt` | 19 | Ejecutado |
| `git add diario.txt` | 19 | Ejecutado |
| `git commit -m "Primera entrada"` | 19 | Ejecutado |
| `git switch -c martes` | 19 | Ejecutado |
| `echo "Martes: practique ramas" >> diario.txt` | 19 | Ejecutado |
| `git commit -am "Segunda entrada"` | 19 | Ejecutado |
| `git switch main` | 19 | Ejecutado |
| `git merge martes` | 19 | Ejecutado |
| `git branch -d martes` | 19 | Ejecutado |
| `git log --oneline` | 19 | Ejecutado |
| `git switch -c borrador` | 22 | Ejecutado |
| `echo "Idea suelta" > idea.txt` | 22 | Ejecutado |
| `git add idea.txt` | 22 | Ejecutado |
| `git commit -m "Agrega una idea"` | 22 | Ejecutado |
| `git switch main` | 22 | Ejecutado |
| `git branch -d borrador` | 22 | Ejecutado |
| `git switch nada` | 22 | Ejecutado |
| `git switch -c "mi rama"` | 22 | Ejecutado |
| `git branch` | 22 | Ejecutado |
| `exit` | 22 | Ejecutado |
| `git merge otra` | 23 | Ejecutado |
| `git commit -m "Fusion"` | 23 | Ejecutado |
| `git add titulo.txt` | 23 | Ejecutado |
| `git commit -m "Fusion con marcas"` | 23 | Ejecutado |
| `cat titulo.txt` | 23 | Ejecutado |
| `nano` | diapositiva 16 (nota) | **No ejecutado**: solo se nombra como el editor que viene con Ubuntu |
| `git mergetool` | diapositiva 20 (nota) | **No ejecutado**: solo se nombra porque la lectura lo menciona |
| `git branch -D` | diapositivas 13 y 22 | **No ejecutado**: solo aparece dentro del mensaje de Git |

### Transcripción real de la presentación

Cada bloque `## diapositiva N` es lo que se escribió para esa diapositiva. Los números siguen el texto final. La sección 99 es solo un `cd` entre dos repositorios y no está en ninguna diapositiva.

```text
estudiante@equipo:~/practica$ export GIT_PAGER=cat GIT_AUTHOR_NAME="Ana Pérez" GIT_AUTHOR_EMAIL=ana@ejemplo.org GIT_COMMITTER_NAME="Ana Pérez" GIT_COMMITTER_EMAIL=ana@ejemplo.org
estudiante@equipo:~/practica$ 
## diapositiva 3
mkdir ramas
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
estudiante@equipo:~/practica/ramas$ 
## diapositiva 4
git branch -m main
estudiante@equipo:~/practica/ramas$ git branch
* main
estudiante@equipo:~/practica/ramas$ git status
On branch main
nothing to commit, working tree clean
estudiante@equipo:~/practica/ramas$ git log --oneline
912bf9f (HEAD -> main) Agrega la receta y las notas
estudiante@equipo:~/practica/ramas$ 
## diapositiva 5
git branch pruebas
estudiante@equipo:~/practica/ramas$ git branch
* main
  pruebas
estudiante@equipo:~/practica/ramas$ git log --oneline
912bf9f (HEAD -> main, pruebas) Agrega la receta y las notas
estudiante@equipo:~/practica/ramas$ 
## diapositiva 6
git switch pruebas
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
estudiante@equipo:~/practica/ramas$ 
## diapositiva 7
git switch pruebas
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
estudiante@equipo:~/practica/ramas$ 
## diapositiva 8
echo "Horno fuerte" >> receta.txt
estudiante@equipo:~/practica/ramas$ git commit -am "Agrega la temperatura"
[main a3969bf] Agrega la temperatura
 1 file changed, 1 insertion(+)
estudiante@equipo:~/practica/ramas$ git log --oneline main
a3969bf (HEAD -> main) Agrega la temperatura
912bf9f (salsa) Agrega la receta y las notas
estudiante@equipo:~/practica/ramas$ git log --oneline pruebas
760347b (pruebas) Agrega los ingredientes
912bf9f (salsa) Agrega la receta y las notas
estudiante@equipo:~/practica/ramas$ 
## diapositiva 9
git log --oneline --graph --all
* a3969bf (HEAD -> main) Agrega la temperatura
| * 760347b (pruebas) Agrega los ingredientes
|/  
* 912bf9f (salsa) Agrega la receta y las notas
estudiante@equipo:~/practica/ramas$ 
## diapositiva 10
git switch pruebas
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
estudiante@equipo:~/practica/ramas$ 
## diapositiva 11
git switch -c servir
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
estudiante@equipo:~/practica/ramas$ 
## diapositiva 12
git merge -m "Fusiona las pruebas" pruebas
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
estudiante@equipo:~/practica/ramas$ 
## diapositiva 13
git branch --merged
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
estudiante@equipo:~/practica/ramas$ 
## diapositiva 14
echo "Pan casero" > titulo.txt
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
estudiante@equipo:~/practica/ramas$ 
## diapositiva 15
cat titulo.txt
<<<<<<< HEAD
Pan salado
=======
Pan dulce
>>>>>>> dulce
estudiante@equipo:~/practica/ramas$ 
## diapositiva 16
echo "Pan dulce y salado" > titulo.txt
estudiante@equipo:~/practica/ramas$ cat titulo.txt
Pan dulce y salado
estudiante@equipo:~/practica/ramas$ 
## diapositiva 17
git add titulo.txt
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
estudiante@equipo:~/practica/ramas$ 
## diapositiva 18
git switch -c otra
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
estudiante@equipo:~/practica/ramas$ 
## diapositiva 23
git merge otra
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
estudiante@equipo:~/practica/ramas$ 
## diapositiva 99
cd ~/practica
estudiante@equipo:~/practica$ 
## diapositiva 19
mkdir diario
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
estudiante@equipo:~/practica/diario$ 
## diapositiva 22
git switch -c borrador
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
```

### Transcripción real de las consignas

Se ejecutó cada consigna en una carpeta nueva para comprobar que lo que pide se puede hacer y que da un resultado. La consigna 3 (explicar) se corrió con su propio archivo; en la 2 se verifica además el orden de los tres errores.

```text
estudiante@equipo:~/practica$ export GIT_PAGER=cat GIT_AUTHOR_NAME="Ana Pérez" GIT_AUTHOR_EMAIL=ana@ejemplo.org GIT_COMMITTER_NAME="Ana Pérez" GIT_COMMITTER_EMAIL=ana@ejemplo.org
estudiante@equipo:~/practica$ 
## consigna 1
mkdir consigna1
estudiante@equipo:~/practica$ cd consigna1
estudiante@equipo:~/practica/consigna1$ git init -q
estudiante@equipo:~/practica/consigna1$ git branch -m main
estudiante@equipo:~/practica/consigna1$ echo uno > a.txt
estudiante@equipo:~/practica/consigna1$ git add a.txt
estudiante@equipo:~/practica/consigna1$ git commit -m "Primero"
[main (root-commit) 45d512c] Primero
 1 file changed, 1 insertion(+)
 create mode 100644 a.txt
estudiante@equipo:~/practica/consigna1$ git switch -c ramaA
Switched to a new branch 'ramaA'
estudiante@equipo:~/practica/consigna1$ echo dos > b.txt
estudiante@equipo:~/practica/consigna1$ git add b.txt
estudiante@equipo:~/practica/consigna1$ git commit -m "Agrega b"
[ramaA 40977ed] Agrega b
 1 file changed, 1 insertion(+)
 create mode 100644 b.txt
estudiante@equipo:~/practica/consigna1$ git switch main
Switched to branch 'main'
estudiante@equipo:~/practica/consigna1$ ls
a.txt
estudiante@equipo:~/practica/consigna1$ git merge ramaA
Updating 45d512c..40977ed
Fast-forward
 b.txt | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 b.txt
estudiante@equipo:~/practica/consigna1$ echo tres > a.txt
estudiante@equipo:~/practica/consigna1$ git commit -am "Cambia a"
[main 30a2e8b] Cambia a
 1 file changed, 1 insertion(+), 1 deletion(-)
estudiante@equipo:~/practica/consigna1$ git switch -c ramaB
Switched to a new branch 'ramaB'
estudiante@equipo:~/practica/consigna1$ echo cuatro > a.txt
estudiante@equipo:~/practica/consigna1$ git commit -am "Cambia a en ramaB"
[ramaB 6a2ef30] Cambia a en ramaB
 1 file changed, 1 insertion(+), 1 deletion(-)
estudiante@equipo:~/practica/consigna1$ git switch main
Switched to branch 'main'
estudiante@equipo:~/practica/consigna1$ echo cinco > a.txt
estudiante@equipo:~/practica/consigna1$ git commit -am "Cambia a en main"
[main fb0684e] Cambia a en main
 1 file changed, 1 insertion(+), 1 deletion(-)
estudiante@equipo:~/practica/consigna1$ git merge ramaB
Auto-merging a.txt
CONFLICT (content): Merge conflict in a.txt
Automatic merge failed; fix conflicts and then commit the result.
estudiante@equipo:~/practica/consigna1$ git status -s
UU a.txt
estudiante@equipo:~/practica/consigna1$ ls
a.txt  b.txt
estudiante@equipo:~/practica/consigna1$ git merge --abort
estudiante@equipo:~/practica/consigna1$ git log --oneline
fb0684e (HEAD -> main) Cambia a en main
30a2e8b Cambia a
40977ed (ramaA) Agrega b
45d512c Primero
estudiante@equipo:~/practica/consigna1$ cd ..
estudiante@equipo:~/practica$ 
## consigna 2
mkdir consigna2
estudiante@equipo:~/practica$ cd consigna2
estudiante@equipo:~/practica/consigna2$ git init -q
estudiante@equipo:~/practica/consigna2$ git branch -m main
estudiante@equipo:~/practica/consigna2$ echo base > a.txt
estudiante@equipo:~/practica/consigna2$ git add a.txt
estudiante@equipo:~/practica/consigna2$ git commit -m "Base"
[main (root-commit) b42cc9e] Base
 1 file changed, 1 insertion(+)
 create mode 100644 a.txt
estudiante@equipo:~/practica/consigna2$ git switch -c extra
Switched to a new branch 'extra'
estudiante@equipo:~/practica/consigna2$ echo extra > e.txt
estudiante@equipo:~/practica/consigna2$ git add e.txt
estudiante@equipo:~/practica/consigna2$ git commit -m "Agrega extra"
[extra 39f6986] Agrega extra
 1 file changed, 1 insertion(+)
 create mode 100644 e.txt
estudiante@equipo:~/practica/consigna2$ git switch main
Switched to branch 'main'
estudiante@equipo:~/practica/consigna2$ git branch -d extra
error: the branch 'extra' is not fully merged
hint: If you are sure you want to delete it, run 'git branch -D extra'
hint: Disable this message with "git config set advice.forceDeleteBranch false"
estudiante@equipo:~/practica/consigna2$ git merge extra
Updating b42cc9e..39f6986
Fast-forward
 e.txt | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 e.txt
estudiante@equipo:~/practica/consigna2$ git branch -d extra
Deleted branch extra (was 39f6986).
estudiante@equipo:~/practica/consigna2$ echo local >> a.txt
estudiante@equipo:~/practica/consigna2$ git switch -c otra
Switched to a new branch 'otra'
estudiante@equipo:~/practica/consigna2$ git commit -am "Cambia a en otra"
[otra 0927d88] Cambia a en otra
 1 file changed, 1 insertion(+)
estudiante@equipo:~/practica/consigna2$ git switch main
Switched to branch 'main'
estudiante@equipo:~/practica/consigna2$ echo distinto >> a.txt
estudiante@equipo:~/practica/consigna2$ git switch otra
error: Your local changes to the following files would be overwritten by checkout:
	a.txt
Please commit your changes or stash them before you switch branches.
Aborting
estudiante@equipo:~/practica/consigna2$ git restore a.txt
estudiante@equipo:~/practica/consigna2$ git switch otra
Switched to branch 'otra'
estudiante@equipo:~/practica/consigna2$ git switch main
Switched to branch 'main'
estudiante@equipo:~/practica/consigna2$ echo main2 > a.txt
estudiante@equipo:~/practica/consigna2$ git commit -am "Cambia a en main"
[main f4d1328] Cambia a en main
 1 file changed, 1 insertion(+), 1 deletion(-)
estudiante@equipo:~/practica/consigna2$ git merge otra
Auto-merging a.txt
CONFLICT (content): Merge conflict in a.txt
Automatic merge failed; fix conflicts and then commit the result.
estudiante@equipo:~/practica/consigna2$ git commit -m "Intento"
U	a.txt
error: Committing is not possible because you have unmerged files.
hint: Fix them up in the work tree, and then use 'git add/rm <file>'
hint: as appropriate to mark resolution and make a commit.
fatal: Exiting because of an unresolved conflict.
estudiante@equipo:~/practica/consigna2$ echo resuelto > a.txt
estudiante@equipo:~/practica/consigna2$ git add a.txt
estudiante@equipo:~/practica/consigna2$ git commit -m "Resuelve a"
[main 02961e9] Resuelve a
estudiante@equipo:~/practica/consigna2$ git log --oneline --graph --all
*   02961e9 (HEAD -> main) Resuelve a
|\  
| * 0927d88 (otra) Cambia a en otra
* | f4d1328 Cambia a en main
|/  
* 39f6986 Agrega extra
* b42cc9e Base
estudiante@equipo:~/practica/consigna2$ cd ..
estudiante@equipo:~/practica$ 
## consigna 3
mkdir consigna3
estudiante@equipo:~/practica$ cd consigna3
estudiante@equipo:~/practica/consigna3$ git init -q
estudiante@equipo:~/practica/consigna3$ git branch -m main
estudiante@equipo:~/practica/consigna3$ echo "Linea 1" > lista.txt
estudiante@equipo:~/practica/consigna3$ echo "Linea 2" >> lista.txt
estudiante@equipo:~/practica/consigna3$ echo "Linea 3" >> lista.txt
estudiante@equipo:~/practica/consigna3$ git add lista.txt
estudiante@equipo:~/practica/consigna3$ git commit -m "Lista inicial"
[main (root-commit) 9e7361f] Lista inicial
 1 file changed, 3 insertions(+)
 create mode 100644 lista.txt
estudiante@equipo:~/practica/consigna3$ git switch -c cambio1
Switched to a new branch 'cambio1'
estudiante@equipo:~/practica/consigna3$ echo "Linea 1" > lista.txt
estudiante@equipo:~/practica/consigna3$ echo "Linea 2 con sal" >> lista.txt
estudiante@equipo:~/practica/consigna3$ echo "Linea 3" >> lista.txt
estudiante@equipo:~/practica/consigna3$ git commit -am "Cambia la linea 2"
[cambio1 ac106bd] Cambia la linea 2
 1 file changed, 1 insertion(+), 1 deletion(-)
estudiante@equipo:~/practica/consigna3$ git switch main
Switched to branch 'main'
estudiante@equipo:~/practica/consigna3$ echo "Linea 1" > lista.txt
estudiante@equipo:~/practica/consigna3$ echo "Linea 2 con azucar" >> lista.txt
estudiante@equipo:~/practica/consigna3$ echo "Linea 3" >> lista.txt
estudiante@equipo:~/practica/consigna3$ git commit -am "Cambia la linea 2 de otra forma"
[main 02f0a56] Cambia la linea 2 de otra forma
 1 file changed, 1 insertion(+), 1 deletion(-)
estudiante@equipo:~/practica/consigna3$ git merge cambio1
Auto-merging lista.txt
CONFLICT (content): Merge conflict in lista.txt
Automatic merge failed; fix conflicts and then commit the result.
estudiante@equipo:~/practica/consigna3$ cat lista.txt
Linea 1
<<<<<<< HEAD
Linea 2 con azucar
=======
Linea 2 con sal
>>>>>>> cambio1
Linea 3
estudiante@equipo:~/practica/consigna3$ echo "Linea 1" > lista.txt
estudiante@equipo:~/practica/consigna3$ echo "Linea 2 con sal y azucar" >> lista.txt
estudiante@equipo:~/practica/consigna3$ echo "Linea 3" >> lista.txt
estudiante@equipo:~/practica/consigna3$ git add lista.txt
estudiante@equipo:~/practica/consigna3$ git commit -m "Resuelve la lista"
[main f893d21] Resuelve la lista
estudiante@equipo:~/practica/consigna3$ git log --oneline --graph
*   f893d21 (HEAD -> main) Resuelve la lista
|\  
| * ac106bd (cambio1) Cambia la linea 2
* | 02f0a56 Cambia la linea 2 de otra forma
|/  
* 9e7361f Lista inicial
estudiante@equipo:~/practica/consigna3$ cd ..
estudiante@equipo:~/practica$ 
## consigna 4
mkdir consigna4
estudiante@equipo:~/practica$ cd consigna4
estudiante@equipo:~/practica/consigna4$ git init -q
estudiante@equipo:~/practica/consigna4$ git branch -m main
estudiante@equipo:~/practica/consigna4$ echo "Mi proyecto" > leeme.txt
estudiante@equipo:~/practica/consigna4$ git add leeme.txt
estudiante@equipo:~/practica/consigna4$ git commit -m "Empieza el proyecto"
[main (root-commit) de300b9] Empieza el proyecto
 1 file changed, 1 insertion(+)
 create mode 100644 leeme.txt
estudiante@equipo:~/practica/consigna4$ git switch -c parte1
Switched to a new branch 'parte1'
estudiante@equipo:~/practica/consigna4$ echo "Parte 1" > parte1.txt
estudiante@equipo:~/practica/consigna4$ git add parte1.txt
estudiante@equipo:~/practica/consigna4$ git commit -m "Agrega la parte 1"
[parte1 65cdccd] Agrega la parte 1
 1 file changed, 1 insertion(+)
 create mode 100644 parte1.txt
estudiante@equipo:~/practica/consigna4$ git switch main
Switched to branch 'main'
estudiante@equipo:~/practica/consigna4$ git switch -c parte2
Switched to a new branch 'parte2'
estudiante@equipo:~/practica/consigna4$ echo "Parte 2" > parte2.txt
estudiante@equipo:~/practica/consigna4$ git add parte2.txt
estudiante@equipo:~/practica/consigna4$ git commit -m "Agrega la parte 2"
[parte2 3b4140d] Agrega la parte 2
 1 file changed, 1 insertion(+)
 create mode 100644 parte2.txt
estudiante@equipo:~/practica/consigna4$ git switch main
Switched to branch 'main'
estudiante@equipo:~/practica/consigna4$ git merge parte1
Updating de300b9..65cdccd
Fast-forward
 parte1.txt | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 parte1.txt
estudiante@equipo:~/practica/consigna4$ git merge -m "Fusiona la parte 2" parte2
Merge made by the 'ort' strategy.
 parte2.txt | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 parte2.txt
estudiante@equipo:~/practica/consigna4$ git log --oneline --graph --all
*   ea17bb9 (HEAD -> main) Fusiona la parte 2
|\  
| * 3b4140d (parte2) Agrega la parte 2
* | 65cdccd (parte1) Agrega la parte 1
|/  
* de300b9 Empieza el proyecto
estudiante@equipo:~/practica/consigna4$ git branch --merged
* main
  parte1
  parte2
estudiante@equipo:~/practica/consigna4$ git branch -d parte1
Deleted branch parte1 (was 65cdccd).
estudiante@equipo:~/practica/consigna4$ git branch -d parte2
Deleted branch parte2 (was 3b4140d).
estudiante@equipo:~/practica/consigna4$ git branch
* main
estudiante@equipo:~/practica/consigna4$ ls
leeme.txt  parte1.txt  parte2.txt
estudiante@equipo:~/practica/consigna4$ cd ..
estudiante@equipo:~/practica$ 
## consigna 5
mkdir consigna5
estudiante@equipo:~/practica$ cd consigna5
estudiante@equipo:~/practica/consigna5$ git init -q
estudiante@equipo:~/practica/consigna5$ git branch -m main
estudiante@equipo:~/practica/consigna5$ echo "Titulo original" > titulo.txt
estudiante@equipo:~/practica/consigna5$ git add titulo.txt
estudiante@equipo:~/practica/consigna5$ git commit -m "Titulo original"
[main (root-commit) 5a020ca] Titulo original
 1 file changed, 1 insertion(+)
 create mode 100644 titulo.txt
estudiante@equipo:~/practica/consigna5$ git switch -c nueva
Switched to a new branch 'nueva'
estudiante@equipo:~/practica/consigna5$ echo "Titulo nuevo" > titulo.txt
estudiante@equipo:~/practica/consigna5$ git commit -am "Titulo nuevo"
[nueva 6564b41] Titulo nuevo
 1 file changed, 1 insertion(+), 1 deletion(-)
estudiante@equipo:~/practica/consigna5$ git switch main
Switched to branch 'main'
estudiante@equipo:~/practica/consigna5$ echo "Titulo de main" > titulo.txt
estudiante@equipo:~/practica/consigna5$ git commit -am "Titulo de main"
[main 2501302] Titulo de main
 1 file changed, 1 insertion(+), 1 deletion(-)
estudiante@equipo:~/practica/consigna5$ git merge nueva
Auto-merging titulo.txt
CONFLICT (content): Merge conflict in titulo.txt
Automatic merge failed; fix conflicts and then commit the result.
estudiante@equipo:~/practica/consigna5$ git merge --abort
estudiante@equipo:~/practica/consigna5$ git status
On branch main
nothing to commit, working tree clean
estudiante@equipo:~/practica/consigna5$ cat titulo.txt
Titulo de main
estudiante@equipo:~/practica/consigna5$ git merge nueva
Auto-merging titulo.txt
CONFLICT (content): Merge conflict in titulo.txt
Automatic merge failed; fix conflicts and then commit the result.
estudiante@equipo:~/practica/consigna5$ echo "Titulo nuevo" > titulo.txt
estudiante@equipo:~/practica/consigna5$ git add titulo.txt
estudiante@equipo:~/practica/consigna5$ git commit -m "Me quedo con el titulo nuevo"
[main 31a3634] Me quedo con el titulo nuevo
estudiante@equipo:~/practica/consigna5$ git log --oneline --graph
*   31a3634 (HEAD -> main) Me quedo con el titulo nuevo
|\  
| * 6564b41 (nueva) Titulo nuevo
* | 2501302 Titulo de main
|/  
* 5a020ca Titulo original
estudiante@equipo:~/practica/consigna5$ cat titulo.txt
Titulo nuevo
```

## B8. Decisiones y dudas

### Decisiones que tomé

1. **`requiere`: solo el subtema 7**, como dice `e0-subtemas.md`. Los comandos de terminal que usa (`echo`, `cat`, `ls`) ya los usó el subtema 7.
2. **«Versiones paralelas» en la portada y en la diapositiva 2.** El título del subtema es «Ramas y fusión», pero la presentación no puede usar esas palabras antes de definirlas; por eso la portada habla de versiones paralelas.
3. **`master` y `main`.** Con Git 2.53.0 sin configuración, `git init` crea `master` (el subtema 7 ya mostraba el aviso). Para que este subtema coincida con GitHub y con el subtema 9, la diapositiva 4 renombra con `git branch -m main`, que es el comando que sugiere el propio aviso de `git init`. El texto aclara que si el Git del estudiante ya crea `main`, el paso sobra.
4. **`git merge -m` siempre.** Sin `-m`, Git puede pedir el mensaje en un editor; ningún ejemplo depende de eso. No se probó el editor.
5. **Sin editor para resolver conflictos.** Se reescribe el archivo entero con `echo` y `>`. El texto dice que en la práctica se usa un editor (nano viene con Ubuntu) y que eso no se practica ni se probó.
6. **Dos conflictos se dejan sin cerrar a propósito** (diapositivas 18 y 23) para mostrar `git merge --abort` y el error de guardar con marcadores; el texto lo dice. Los dos pasan en repositorios creados en la sesión.
7. **`git checkout`** aparece una vez, ejecutado, como «lo que vas a ver en material viejo». No se enseña nada más de `checkout`.
8. **`git branch -D` nunca se ejecuta ni se enseña**: solo se dice que existe una opción en mayúscula que borra sin preguntar y que no se usa. Su nombre aparece solo dentro del mensaje real de Git.
9. **Se salteó la diapositiva «mismo archivo, distintas líneas».** Se probó el caso de archivos distintos (diapositiva 12) y el de la misma línea (14); para no afirmar sin probar, el texto no dice qué pasa con líneas distintas del mismo archivo.
10. **Referencias.** Tres lecturas obligatorias, todas de Pro Git (gratuito). Ver B4 para lo que no se citó.
11. **`minutosEstimados: 100`.** Presentación, unos 48,4 minutos; lectura de tres secciones de Pro Git, unos 25 minutos; cinco consignas, unos 25. El plan de `unidad.md` pasa de 90 a 100.
12. **Preguntas.** q7, q8 y q9; las correctas son b, c y d, y no son ni la más larga ni la más corta de su pregunta.

### Dudas

1. **Notas más cortas que 80 palabras.** Ver B2: se priorizó el tope de 50 minutos. Si querés notas más largas, hay que sacar una o dos diapositivas.
2. **El texto no cubre `git checkout` como comando completo ni `git switch --detach`.** Quedan fuera por el alcance.
3. **Deshacer una fusión ya terminada** queda fuera: no se enseñó `revert` ni `reset` en este curso. La diapositiva 21 lo avisa. ¿Querés un subtema o una diapositiva para eso?
4. **Orden de las diapositivas 14 a 18.** El conflicto se muestra en un archivo de una línea (`titulo.txt`) para que los marcadores sean cortos; en un archivo real los marcadores están rodeados de más texto.
