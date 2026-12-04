# Esquema del subtema 6: e0-git-concepto-config

Escrito siguiendo `docs/contenido/procedimiento-subtema.md`. Estado: borrador.

## B1. Lector, alcance y entorno

**Fila de `docs/referencia/e0-subtemas.md`:** título «Control de versiones, Git y configuración inicial» (título real; en la tabla figuraba «Qué es Git y configuración inicial»), unidad E0 · Git y flujos de trabajo, Requiere: subtemas 1, 2 y 3 de la unidad de terminal (el plan decía solo shell básico; se declaran los tres porque se usan `|`, `echo $?` y copiar archivos), alcance: qué es el control de versiones y qué es Git; instalación y configuración inicial.

**Lector:** quien terminó los tres subtemas de la terminal y nunca usó Git.

| Entra | No entra |
| --- | --- |
| Problema de las copias a mano, sistemas centralizados y distribuidos | Crear repositorios, `git init`, `git clone` |
| Qué es Git: instantáneas, trabajo local, hash, tres estados | Los comandos para pasar de un estado a otro (`add`, `commit`, `status`, `log`) |
| Comprobar la instalación y la versión | Instalar de verdad (se cita `sudo apt install git-all` de Pro Git, sin ejecutar) |
| Niveles de configuración, nombre y correo, `--get`, `--list`, `--show-origin` | Editor, rama inicial (`init.defaultBranch`) y otros ajustes |
| Ayuda: `git help`, `--help`, `man`, `-h` | Ramas, remotos, GitHub |

**Entorno:** carpeta temporal de Linux con `HOME` propio, `GIT_CONFIG_GLOBAL=/dev/null`, sin `--global` ejecutado, sin repositorios en carpetas de Windows ni del portal.

## B2. Esquema diapositiva por diapositiva

| N.º | Título | Términos nuevos | Palabras |
| --- | --- | --- | --- |
| 1 | Qué es Git y cómo configurarlo | — | 203 |
| 2 | El problema: copias a mano | — | 160 |
| 3 | Qué es el control de versiones | control-de-versiones | 178 |
| 4 | Varias personas, un servidor | — | 140 |
| 5 | Sistemas distribuidos: cada copia es completa | repositorio | 143 |
| 6 | Qué es Git | git | 129 |
| 7 | Instantáneas, no diferencias | instantanea | 152 |
| 8 | Casi todo es local | — | 128 |
| 9 | Integridad: el hash | hash | 168 |
| 10 | Los tres estados | commit, area-de-preparacion | 169 |
| 11 | ¿Está instalado Git? | programa | 174 |
| 12 | Si no está instalado | — | 123 |
| 13 | Dónde guarda Git sus ajustes | nivel-de-configuracion | 140 |
| 14 | Tu nombre y tu correo | argumento | 163 |
| 15 | Leer un ajuste | — | 147 |
| 16 | De dónde viene cada ajuste | — | 151 |
| 17 | Pedir ayuda: el manual | manual | 148 |
| 18 | Pedir ayuda: la versión corta | — | 181 |
| 19 | Cuando te equivocás al escribir | — | 133 |
| 20 | Cuándo usar control de versiones | — | 137 |
| 21 | Ejemplo guiado: Git listo en tu máquina | — | 147 |
| 22 | Lectura | — | 69 |
| 23 | Cuándo configurar a nivel global y cuándo no | — | 127 |
| 24 | Errores frecuentes: el nivel del ajuste | — | 182 |
| 25 | Errores frecuentes: identidad mal puesta | — | 128 |
| 26 | Consignas | — | 134 |
| 27 | Cierre | — | 129 |

Duración con la fórmula del validador: 27 diapositivas × 0,5 + 3983 palabras / 130 = **44.1 min** (rango 38–50).

| Término | Definido en | Marca en | ¿Usado antes? |
| --- | --- | --- | --- |
| control-de-versiones | 3 | 3 | no |
| repositorio | 5 | 5 | no |
| git | 6 | 6 | no (el nombre «Git» aparece desde la 1 por ser el tema) |
| instantanea | 7 | 7 | no |
| hash | 9 | 9 | no |
| commit | 10 | 10 | no |
| area-de-preparacion | 10 | 10 | no |
| nivel-de-configuracion | 13 | 13 | no |

Los términos `programa`, `argumento` y `manual` ya estaban en el glosario (subtemas 1 y 2).

## B3. Glosario borrador

Ver `content/datos/glosario.yaml` (ocho términos nuevos, cada uno con definición y ejemplo, definidos solo con términos previos).

## B4. Referencias

Todas de Pro Git (`pro-git`, `acceso: gratuito`), capítulo 1 «Getting Started», verificadas abriendo el sitio oficial el 2026-12-04: «About Version Control» y «What is Git?» (problema de las copias a mano, local/centralizado/distribuido, instantáneas, trabajo local, SHA-1 de 40 caracteres, tres estados); «Installing Git» y «First-Time Git Setup» (`sudo apt install git-all`, niveles y `--list --show-origin`); «Getting Help» (`git help`, `--help`, `man git-<verbo>`, `-h`). Todas obligatorias y gratuitas.

## B5. Consignas

Cinco, en `subtema.md`: predecir (cinco comandos y sus códigos), romper (tres errores seguros), explicar (copias a mano frente a control de versiones), implementar (configurar la identidad en el nivel global y comprobarla), explicar (usar `-h` y el manual en tres subcomandos nuevos). Ninguna regala la respuesta; cada una dice qué entregar. La de implementar cambia la configuración real del estudiante y lo avisa.

## B6. Preguntas del cuestionario

Tres, en `content/unidades/e0-git/cuestionario.yaml`, correctas en c, a y d (la correcta es la más larga en 0 de 3). Texto actual:

```yaml
# Cuestionario de la unidad. Por ahora, solo las preguntas de los subtemas escritos.
unidad: e0-git
preguntas:
  - id: q1
    subtema: e0-git-concepto-config
    tipo: razonamiento
    enunciado: "Un equipo de tres personas trabaja con un sistema de control de versiones distribuido. El disco del servidor donde compartían el proyecto se rompe. ¿Qué pasa con la historia del proyecto?"
    correcta: c
    explicacion: "En un sistema distribuido cada persona tiene una copia completa del repositorio, con toda la historia. El servidor era cómodo para compartir, pero no era el único lugar donde la historia existía."
    opciones:
      - id: a
        texto: "Se pierde toda la historia, porque el servidor era el único lugar donde estaba guardada"
        error: "Describe un sistema centralizado: acá cada copia tiene la historia completa."
      - id: b
        texto: "Queda solo la última versión que cada persona bajó, sin el resto de la historia"
        error: "Cree que cada persona guarda únicamente lo más reciente, como pasa en un sistema centralizado."
      - id: c
        texto: "La historia sigue completa en la copia del repositorio que tiene cada persona"
      - id: d
        texto: "Se puede reconstruir solo si alguien había guardado antes copias a mano con nombres como informe-v2"
        error: "Cree que sin copias manuales no hay vuelta atrás, que es justamente el problema que el control de versiones resuelve."
  - id: q2
    subtema: e0-git-concepto-config
    tipo: razonamiento
    enunciado: "Estrenás una computadora. Escribís git config --get user.name, no aparece nada en la pantalla y echo $? muestra 1. ¿Qué significa?"
    correcta: a
    explicacion: "Git reconoció el comando y buscó la clave user.name en todos los niveles, pero no la encontró: tu nombre todavía no está configurado. No es un error de sintaxis ni de instalación."
    opciones:
      - id: a
        texto: "Que Git buscó ese ajuste en sus niveles y no está configurado todavía"
      - id: b
        texto: "Que escribiste mal el comando y Git no lo reconoció"
        error: "Si no lo hubiera reconocido, Git mostraría un mensaje de error y sugeriría un subcomando parecido."
      - id: c
        texto: "Que Git no está instalado en esa computadora, así que no puede responder"
        error: "Si Git no estuviera instalado, el shell diría «command not found»; acá Git respondió con un código."
      - id: d
        texto: "Que user.name existe pero guarda un texto vacío"
        error: "Un valor vacío se mostraría como una línea en blanco y terminaría con 0: el 1 indica que no encontró la clave."
  - id: q3
    subtema: e0-git-concepto-config
    tipo: razonamiento
    enunciado: "Cambiaste a.txt y b.txt. Después marcaste solo a.txt para que entre en el próximo commit. ¿En qué estado está cada archivo?"
    correcta: d
    explicacion: "Marcar un archivo modificado, en su versión actual, para el próximo commit lo deja preparado. b.txt cambió pero no se marcó: sigue modificado. Ninguno está confirmado, porque todavía no se guardó el commit."
    opciones:
      - id: a
        texto: "a.txt confirmado y b.txt modificado"
        error: "Confunde preparar con confirmar: la confirmación recién ocurre al guardar el commit."
      - id: b
        texto: "Los dos quedan preparados ya"
        error: "Cree que cambiar un archivo alcanza para prepararlo; hace falta marcarlo."
      - id: c
        texto: "a.txt modificado y b.txt preparado"
        error: "Invierte los estados: el archivo marcado queda preparado, no vuelve a modificado."
      - id: d
        texto: "a.txt preparado y b.txt modificado"
```

## B7. Verificación de comandos

Todo bloque `bash` de la presentación se extrajo del archivo y se ejecutó en Ubuntu (Git 2.53.0) con `sesion.sh`, en una carpeta temporal con `HOME` propio y sin configuración de Git. Una segunda herramienta comparó cada bloque `salida` con la salida real: coinciden los 9 bloques con salida. Antes y después, `~/.bash_history` quedó igual (998 bytes, fecha 1796166860, suma 1c44e2f5ee1fe5b0b28e99537c2ee7df) y la carpeta temporal fue eliminada.

**No probado:** `sudo apt install git-all` (instala programas), `git config --global user.name "Ana Perez"` y `git config --global user.email ana@ejemplo.com` (cambiarían la configuración real). Se citan de Pro Git y el texto lo avisa.

Transcripción real:

```
## diapositiva 2
estudiante@equipo:~/practica$ echo borrador > informe.txt
estudiante@equipo:~/practica$ cp informe.txt informe-v2.txt
estudiante@equipo:~/practica$ cp informe.txt informe-final.txt
estudiante@equipo:~/practica$ cp informe.txt informe-final-ahora-si.txt
estudiante@equipo:~/practica$ ls
informe-final-ahora-si.txt
informe-final.txt
informe-v2.txt
informe.txt
## diapositiva 11
estudiante@equipo:~/practica$ type git
git is /usr/bin/git
estudiante@equipo:~/practica$ which git
/usr/bin/git
estudiante@equipo:~/practica$ git --version
git version 2.53.0
estudiante@equipo:~/practica$ echo $?
0
## diapositiva 12
## diapositiva 14
## diapositiva 15
estudiante@equipo:~/practica$ git config --get user.name
estudiante@equipo:~/practica$ echo $?
1
estudiante@equipo:~/practica$ git config --list
## diapositiva 16
estudiante@equipo:~/practica$ git -c user.name=Estudiante -c user.email=estudiante@equipo.example config --list --show-origin
command line:	user.name=Estudiante
command line:	user.email=estudiante@equipo.example
estudiante@equipo:~/practica$ git -c user.name=Estudiante config user.name
Estudiante
## diapositiva 17
estudiante@equipo:~/practica$ git help config | head -n 4
GIT-CONFIG(1)                                          Git Manual                                         GIT-CONFIG(1)

NAME
       git-config - Get and set repository or global options
## diapositiva 18
estudiante@equipo:~/practica$ git add -h | head -n 4
usage: git add [<options>] [--] <pathspec>...

    -n, --[no-]dry-run    dry run
    -v, --[no-]verbose    be verbose
estudiante@equipo:~/practica$ git config -h | head -n 2
usage: git config list [<file-option>] [<display-option>] [--includes]
   or: git config get [<file-option>] [<display-option>] [--includes] [--all] [--regexp] [--value=<pattern>] [--fixed-value] [--default=<default>] [--url=<url>] <name>
## diapositiva 19
estudiante@equipo:~/practica$ git confg
git: 'confg' is not a git command. See 'git --help'.

The most similar command is
	config
estudiante@equipo:~/practica$ echo $?
1
estudiante@equipo:~/practica$ git help noexiste
No manual entry for gitnoexiste
estudiante@equipo:~/practica$ echo $?
16
## diapositiva 21
estudiante@equipo:~/practica$ git --version
git version 2.53.0
estudiante@equipo:~/practica$ git config --get user.name
estudiante@equipo:~/practica$ echo $?
1
estudiante@equipo:~/practica$ git -c user.name=Estudiante config user.name
Estudiante
estudiante@equipo:~/practica$ git help noexiste
No manual entry for gitnoexiste
estudiante@equipo:~/practica$ echo $?
16
## diapositiva 24
estudiante@equipo:~/practica$ git config --local user.name Estudiante
fatal: --local can only be used inside a git repository
estudiante@equipo:~/practica$ echo $?
128
estudiante@equipo:~/practica$ git config user.name "Ana Perez"
fatal: not in a git directory
estudiante@equipo:~/practica$ echo $?
128
## carpeta temporal eliminada: /tmp/verif-c3.iluTzO ya no existe
```

## B8. Decisiones y dudas

- El título real difiere del provisorio de la tabla; se actualizó el plan.
- `requiere` declara los tres subtemas de la terminal.
- Las líneas con `--global` no se ejecutaron; la consigna 4 sí las hace hacer al estudiante en su máquina.
- No se trata `core.editor` ni `init.defaultBranch`: son del subtema siguiente o posteriores.
- Los hashes de ejemplo de Pro Git se muestran como tales; los reales se ven en el subtema 7.
- Se evitó «control de versiones» e «instantánea» antes de su diapositiva de definición (incluida la 1).
