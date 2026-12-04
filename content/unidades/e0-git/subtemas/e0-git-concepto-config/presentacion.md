# Qué es Git y cómo configurarlo

Antes de usar una herramienta conviene saber qué problema resuelve. Acá vas a ver qué problema aparece cuando varias versiones de un trabajo conviven, cómo lo resuelve Git y cómo dejar Git listo para usarlo en tu Ubuntu.

Al terminar vas a poder:

- explicar con tus palabras qué problema resuelve guardar la historia de un trabajo y qué hace distinto a Git;
- comprobar que Git está instalado y qué versión tenés;
- decirle a Git quién sos y leer cómo quedó su configuración;
- pedir ayuda sobre cualquier comando de Git.

Todavía no vas a guardar cambios de ningún proyecto: eso es del próximo subtema.

Note: **Por qué importa:** casi todo el desarrollo de software se hace con Git. Entender de qué se trata antes de tocar comandos evita aprenderlos como recetas sueltas.

**Qué necesitás saber:** moverte por la terminal, crear y copiar archivos, usar `|` y leer el código de salida con `echo $?`, de los tres subtemas de la unidad anterior.

**Tiempo previsto:** unos 90 minutos entre presentación, lectura y consignas.

> [!OJO]
> En este subtema los comandos se prueban en Ubuntu, dentro de tu carpeta de práctica. No hace falta ninguna cuenta ni conexión a internet.

---

## El problema: copias a mano

Cuando trabajás en algo que va cambiando, es natural guardar copias para poder volver atrás. Mirá qué pasa con un archivo de texto que querés conservar en varias etapas:

```bash
echo borrador > informe.txt
cp informe.txt informe-v2.txt
cp informe.txt informe-final.txt
cp informe.txt informe-final-ahora-si.txt
ls
```

- `echo borrador > informe.txt`: crea el archivo con una palabra.
- `cp ...`: tres copias con nombres cada vez más optimistas.
- `ls`: la lista de lo que quedó.

```salida
informe-final-ahora-si.txt
informe-final.txt
informe-v2.txt
informe.txt
```

Note: Con cuatro archivos ya no se sabe cuál es el último, qué cambió entre uno y otro ni quién lo cambió. Si dos personas hacen su propia copia, el desorden se duplica. Es un problema de organización, no de memoria: nadie falla por olvidarse.

Los nombres no registran el orden ni el motivo de cada cambio. Esa información hay que anotarla aparte, y casi nunca se anota.

---

## Qué es el control de versiones

El {{t:control-de-versiones}} es un sistema que registra los cambios de un proyecto a lo largo del tiempo. Con él podés volver a una versión anterior, ver qué cambió entre dos versiones y saber quién hizo cada cambio. No hace falta renombrar archivos: el sistema guarda la historia por vos.

El libro oficial de Git (Pro Git) cuenta que el primer método, copiar archivos a otro directorio, es muy propenso a errores: es fácil olvidar en qué directorio estás y escribir en el archivo equivocado.

> [!MODELO]
> Es como el historial de versiones de un documento compartido en línea, pero para cualquier archivo del proyecto y bajo tu control.

Note: La palabra «versión» no es solo para código: sirve para textos, imágenes o configuraciones. Pro Git lo dice así: si trabajás con imágenes o maquetas y querés conservar cada versión, usar un sistema de control de versiones es una decisión muy sensata.

La idea central es siempre la misma: en vez de cuatro archivos con nombres distintos, uno solo con una historia.

---

## Varias personas, un servidor

Cuando hay que colaborar con personas que usan otras computadoras, aparecieron los sistemas centralizados: un único servidor guarda todas las versiones y cada persona pide archivos a ese servidor.

Tiene una ventaja clara: todos saben qué hace cada uno. Y una desventaja que Pro Git señala: el servidor es un único punto de falla.

> [!OJO]
> Si el servidor se rompe durante una hora, nadie puede guardar cambios ni colaborar. Si su disco se daña y no hay copias, se pierde toda la historia, salvo lo que cada persona tenga en su computadora.

Note: El problema no es el servidor en sí sino que todo dependa de él. Las personas que trabajan solo tienen en su máquina la última versión que pidieron, no la historia. Por eso se buscó otra forma de organizarlo, que es la siguiente.

---

## Sistemas distribuidos: cada copia es completa

En un sistema distribuido, cada persona no solo baja la última versión: copia el {{t:repositorio}} completo, con toda su historia. Un repositorio es la carpeta de un proyecto junto con todo el registro de sus cambios.

Pro Git lo resume así: cada copia es en realidad un respaldo completo de todos los datos. Si un servidor se rompe, se puede restaurar el proyecto desde cualquiera de las copias.

> [!MODELO]
> Es como si cada integrante del equipo guardara no solo el último capítulo de un libro, sino el libro entero con todas sus correcciones.

Note: Distribuido no quiere decir que no haya un lugar de referencia. Quiere decir que ese lugar no es imprescindible para trabajar: cada copia tiene la historia completa. Cómo se comparten los cambios entre copias es un tema de más adelante en la unidad.

---

## Qué es Git

{{t:git}} es un sistema de control de versiones distribuido. Es el que vas a usar durante toda la formación, y es el más usado en el desarrollo de software. Se usa desde la terminal, escribiendo comandos que empiezan con la palabra `git`.

Dos ideas que lo distinguen y que se ven enseguida:

- cómo guarda la información;
- cómo trabaja: casi todo en tu propia computadora.

Note: Git no es una página web ni un sitio donde subir archivos: es un programa que se instala en tu computadora, como `ls` o `cp`. Con ese programa creás y consultás repositorios en tu propio disco.

Para saber qué hace cada cosa, te conviene mirar primero el funcionamiento en tu máquina y, más adelante, cómo se conecta con otras.

---

## Instantáneas, no diferencias

Muchos sistemas guardan, para cada archivo, la lista de cambios que se le hicieron a lo largo del tiempo. Git piensa distinto: cada vez que guardás el estado del proyecto, saca una {{t:instantanea}} de cómo se ven todos los archivos en ese momento y la conserva.

Pro Git lo explica con una comparación: Git piensa en sus datos como una serie de instantáneas de un sistema de archivos en miniatura.

> [!MODELO]
> Es como sacarle una foto a tu carpeta de trabajo cada vez que algo importante está listo. Para volver atrás, volvés a mirar una foto.

Note: La consecuencia práctica es que volver a un momento anterior es mirar una instantánea que ya existe, no reconstruirla a partir de una lista de cambios. Más adelante vas a ver que Git también sabe mostrarte los cambios entre dos instantáneas.

Git mira el proyecto entero cada vez, no archivo por archivo.

---

## Casi todo es local

La mayoría de las operaciones de Git necesitan solo los archivos y recursos de tu computadora. Como tenés la historia completa del proyecto en tu disco, mirar el pasado o guardar un cambio no depende de una conexión ni de un servidor.

Pro Git lo dice así: la mayoría de las operaciones necesitan solo archivos y recursos locales para funcionar.

- Podés trabajar en el colectivo, en un avión o sin internet.
- Es rápido: no hay que esperar una respuesta de otra computadora.
- Cuando vuelva la conexión, se comparten los cambios.

Note: Esto cambia el hábito de trabajo. Con un sistema centralizado, cada acción espera al servidor. Con Git, tu repositorio es tuyo y funciona por sí solo. La conexión recién hace falta para compartir.

---

## Integridad: el hash

Todo lo que Git guarda recibe un {{t:hash}} que lo identifica. Pro Git explica que Git calcula una suma de verificación llamada SHA-1, una cadena de 40 caracteres hexadecimales, y la usa como nombre del contenido.

Eso significa que el nombre depende del contenido: si el contenido cambia, el hash cambia. Por eso, dice Pro Git, es imposible cambiar el contenido de un archivo o directorio sin que Git se entere.

> [!EJEMPLO]
> Así muestra Pro Git un hash de ejemplo: `24b9da6552252987aa493b52f8696cd6d3b00373`. Son letras de la a a la f y números, siempre 40 caracteres. Más adelante vas a ver hashes reales de tu propio repositorio.

Note: No hace falta que entiendas cómo se calcula. Alcanza con saber que cada instantánea tiene un nombre único que Git deriva del contenido, y que en la práctica se suelen usar solo los primeros caracteres. Además, Pro Git señala que casi todas las acciones de Git solo agregan datos: es muy difícil perder algo que ya registraste.

---

## Los tres estados

Para Git, un archivo puede estar en uno de tres estados. Entenderlos es entender cómo funciona todo lo demás:

- **modificado**: lo cambiaste, pero todavía no le dijiste a Git que lo tenga en cuenta;
- **preparado**: marcaste ese archivo, tal como está ahora, para que entre en la próxima instantánea guardada;
- **confirmado**: la instantánea ya está guardada en la historia.

Una instantánea guardada en la historia, con un mensaje, un autor y una fecha, se llama {{t:commit}}. El lugar donde se eligen los cambios que irán en el próximo commit se llama {{t:area-de-preparacion}}.

> [!MODELO]
> Es como preparar una foto de grupo: primero alguien se mueve (modificado), después lo ubicás en el encuadre (preparado) y por último apretás el botón (confirmado).

Note: Ese paso intermedio parece de más, pero permite elegir qué entra en cada instantánea: podés haber cambiado cinco archivos y guardar solo dos. Los comandos para pasar de un estado a otro son del próximo subtema; acá solo importa el vocabulario.

---

## ¿Está instalado Git?

Git es un {{t:programa}} y se busca en el `PATH` como cualquier otro. Para saber si tu Ubuntu lo tiene, podés preguntarle al shell dónde está y qué versión es:

```bash
type git
which git
git --version
echo $?
```

- `type git`: cómo interpreta el shell la palabra `git`.
- `which git`: en qué carpeta está el programa.
- `git --version`: la versión instalada.
- `echo $?`: el código de salida del último comando.

```salida
git is /usr/bin/git
/usr/bin/git
git version 2.53.0
0
```

Note: En el ejemplo, el programa está en `/usr/bin/git` y es la versión 2.53.0. La tuya puede ser otra: lo importante es que `git --version` responda y que el código de salida sea 0. Las versiones nuevas de Git cambian pequeños detalles, pero lo que se enseña acá no depende de ellas.

Si en vez de eso aparece «command not found», Git no está instalado: lo que sigue explica qué dice la documentación.

**Probalo vos:** `git --version` en tu carpeta de práctica, y `echo $?` a continuación.

---

## Si no está instalado

Pro Git indica, para Debian y Ubuntu, instalar Git con el administrador de paquetes, con esta línea:

```bash
sudo apt install git-all
```

- `sudo apt install git-all`: la forma que da la documentación oficial. Se muestra tal como está en la fuente.

> [!OJO]
> Esta línea no se probó al escribir este texto, porque instalaría programas en una máquina. Si tu `git --version` no responde, pedí ayuda antes de instalar nada, y mirá la sección de instalación de Pro Git.

Note: Instalar programas pide permisos especiales y cambia tu sistema. Es una decisión para tomar con calma y con la documentación abierta. Si ya tenés Git, como se vio en la diapositiva anterior, no necesitás nada de esto.

---

## Dónde guarda Git sus ajustes

Git tiene ajustes que cambian su comportamiento, por ejemplo tu nombre. Se guardan en archivos de texto, en tres {{t:nivel-de-configuracion}}:

- **sistema** (`--system`): vale para todas las personas de la computadora;
- **global** (`--global`): vale para tu usuario, en `~/.gitconfig` o en `~/.config/git/config`;
- **local** (`--local`): vale solo para un repositorio, en el archivo `.git/config` de ese repositorio.

Si un mismo ajuste está en dos niveles, gana el más específico: el local sobre el global, y el global sobre el del sistema.

Note: Esa lista sigue lo que dice Pro Git. El nivel local solo existe dentro de un repositorio, que todavía no tenemos: se ve en el próximo subtema. Para los ajustes de identidad, que son tuyos y de todo lo que hagas, se usa el nivel global.

---

## Tu nombre y tu correo

Lo primero que Git te pide es saber quién sos, porque cada commit lleva esa información. Se configura una sola vez por máquina, en el nivel global:

```bash
git config --global user.name "Ana Perez"
git config --global user.email ana@ejemplo.com
```

- `git config`: el subcomando que lee y escribe ajustes.
- `--global`: guardalo en el nivel de tu usuario.
- `user.name` y `user.email`: el nombre del ajuste (una clave), y a continuación su valor.

> [!OJO]
> Estas dos líneas no se ejecutaron al escribir este texto, para no tocar la configuración real de ninguna máquina; son las que indica Pro Git. No muestran nada al ejecutarse bien. Usá tu nombre y un correo que quieras que otras personas vean.

Note: Pro Git avisa que cada commit usa esta información y que queda fija en los commits que empieces a crear. Por eso conviene escribirla bien desde el principio. Si el nombre tiene espacios, va entre comillas, como un solo {{t:argumento}}.

---

## Leer un ajuste

Para ver el valor de un ajuste se usa `git config` con el nombre de la clave. Si no está configurado, no muestra nada y el código de salida es distinto de cero:

```bash
git config --get user.name
echo $?
git config --list
```

- `git config --get user.name`: «mostrá el valor de `user.name`».
- `echo $?`: cómo terminó.
- `git config --list`: todos los ajustes que Git encuentra.

```salida
1
```

Note: En el ejemplo no había nada configurado, así que `--get` no mostró nada y terminó con 1, y `--list` tampoco mostró ningún ajuste. En tu máquina, si ya configuraste tu identidad, vas a ver tu nombre y una lista con tus ajustes. Que `--get` termine con 1 no es un error de sintaxis: significa que no encontró esa clave.

`git config user.name` hace lo mismo que `--get`: es la forma abreviada.

---

## De dónde viene cada ajuste

`--show-origin` agrega, antes de cada ajuste, de dónde viene. Como en el ejemplo no hay nada configurado, probamos con valores que valen solo para un comando, usando `-c` (que se pone justo después de `git`):

```bash
git -c user.name=Estudiante -c user.email=estudiante@equipo.example config --list --show-origin
git -c user.name=Estudiante config user.name
```

- `-c clave=valor`: pone ese ajuste solo para este comando.
- `--show-origin`: mostrá el origen de cada ajuste.
- La segunda línea lee `user.name` con ese valor puntual.

```salida
command line:	user.name=Estudiante
command line:	user.email=estudiante@equipo.example
Estudiante
```

Note: El origen «command line» quiere decir que el valor viene de la línea de comandos y no de un archivo. Cuando configures tu identidad con `--global`, el origen que vas a ver será un archivo, con su ruta. Pro Git recomienda `--show-origin` justamente para saber de dónde sale un valor cuando Git hace algo inesperado.

---

## Pedir ayuda: el manual

Git trae su propia ayuda. Pro Git da tres formas equivalentes de abrir el {{t:manual}} de un subcomando: `git help <subcomando>`, `git <subcomando> --help` y `man git-<subcomando>`. Cualquiera abre la página completa, que se lee con las flechas y se cierra con `q`.

```bash
git help config | head -n 4
```

- `git help config`: el manual de `config`.
- `| head -n 4`: solo las primeras cuatro líneas, para verlas acá sin abrir el lector.

```salida
GIT-CONFIG(1)                                          Git Manual                                         GIT-CONFIG(1)

NAME
       git-config - Get and set repository or global options
```

Note: El manual está en inglés. No hace falta leerlo todo: buscá la sección que necesitás. Es la fuente más precisa sobre lo que hace cada opción en tu versión de Git.

**Probalo vos:** `git help config` sin `| head`, y salí con `q`.

---

## Pedir ayuda: la versión corta

El manual completo es largo. Para un recordatorio rápido, la opción `-h` muestra un resumen de cómo se usa un subcomando:

```bash
git add -h | head -n 4
git config -h | head -n 2
```

- `git add -h`: resumen de uso de `add`.
- `git config -h`: resumen de uso de `config`.
- Los dos terminan en `| head` para mostrar solo el comienzo.

```salida
usage: git add [<options>] [--] <pathspec>...

    -n, --[no-]dry-run    dry run
    -v, --[no-]verbose    be verbose
usage: git config list [<file-option>] [<display-option>] [--includes]
   or: git config get [<file-option>] [<display-option>] [--includes] [--all] [--regexp] [--value=<pattern>] [--fixed-value] [--default=<default>] [--url=<url>] <name>
```

Note: La ayuda corta empieza con `usage:` y la forma de escribir el comando. Lo que va entre `<` y `>` es algo que reemplazás vos, y lo que va entre `[` y `]` es opcional. Cuando no recuerdes una opción, `-h` es más rápido que el manual.

---

## Cuando te equivocás al escribir

Un error de tipeo en el subcomando no rompe nada: Git avisa y, si puede, sugiere uno parecido. Pedir ayuda de algo que no existe también termina con un código distinto de cero:

```bash
git confg
echo $?
git help noexiste
echo $?
```

- `git confg`: falta una letra.
- `git help noexiste`: un subcomando que no existe.

```salida
git: 'confg' is not a git command. See 'git --help'.

The most similar command is
	config
1
No manual entry for gitnoexiste
16
```

Note: Los dos mensajes dicen qué pasó, y los códigos de salida son distintos de cero: 1 y 16. Tomalos como señal de que algo no salió bien, sin memorizar el número. Con `git --help` o con solo `git` aparece la lista de subcomandos más usados.

---

## Cuándo usar control de versiones

Pro Git lo dice sin vueltas: si querés conservar cada versión de lo que hacés, usar un sistema de control de versiones es una decisión muy sensata. Eso incluye código, pero también textos, configuraciones o maquetas.

Un criterio práctico para decidirlo:

- **Sí:** archivos que vas a seguir cambiando y a los que querrías poder volver, o en los que trabaja más de una persona.
- **No hace falta todavía:** algo que escribís una vez y no cambia, o que podés volver a generar fácilmente.

Note: El criterio de «sí» y «no hace falta» es una orientación nuestra, no una regla de la fuente. En la duda, es más barato registrar de más que lamentar no tener una versión. Qué conviene no registrar, por ejemplo archivos que se regeneran solos, se ve más adelante.

---

## Ejemplo guiado: Git listo en tu máquina

Juntá todo lo visto, en una carpeta de práctica nueva:

```bash
git --version
git config --get user.name
echo $?
git -c user.name=Estudiante config user.name
git help noexiste
echo $?
```

- `git --version`: Git responde y dice su versión.
- `git config --get user.name`: pregunta por tu identidad; sin configurar, no muestra nada.
- `echo $?`: el 1 confirma que no estaba configurado.
- La cuarta línea muestra un valor puntual.
- `git help noexiste`: pedir ayuda de algo inexistente y leer su código.

```salida
git version 2.53.0
1
Estudiante
No manual entry for gitnoexiste
16
```

Note: La secuencia sirve de lista de comprobación cada vez que prepares un equipo nuevo: la versión responde, la identidad está o no, y sabés pedir ayuda y leer el código. Con tu identidad configurada, la segunda línea mostraría tu nombre y el código sería 0.

---

## Lectura

Antes de las consignas, leé la fuente oficial. Los tres tramos son del capítulo 1 de Pro Git, en el sitio oficial, gratis y en inglés.

- {{ref:pg-versiones}}
- {{ref:pg-instalar-config}}
- {{ref:pg-ayuda}}

Note: Leelos en ese orden: primero el problema y las ideas de Git, después la instalación y la configuración, por último la ayuda. Si una sección habla de otros sistemas operativos, saltala: nos interesa Linux.

---

## Cuándo configurar a nivel global y cuándo no

Tu identidad va en el nivel global: es tuya y no cambia entre proyectos. Un ajuste que solo tiene sentido en un proyecto, o que difiere de lo que usás siempre, va en el nivel local de ese repositorio, que se ve en el próximo subtema.

> [!EJEMPLO]
> Tu nombre y tu correo personales: global. Un correo distinto para un proyecto de otra organización: local, solo en ese repositorio.

Note: Elegir bien el nivel evita que un ajuste puntual se filtre a todo lo demás. Como gana el más específico, un valor local siempre pisa el global. Por eso `git config --get` te dice el valor que Git va a usar en este momento, y `--show-origin` de dónde sale.

---

## Errores frecuentes: el nivel del ajuste

`--local` solo funciona dentro de un repositorio. Y un ajuste sin ningún nivel también se guarda en el nivel local, así que fuera de un repositorio tampoco funciona:

```bash
git config --local user.name Estudiante
echo $?
git config user.name "Ana Perez"
echo $?
```

- `git config --local ...`: pide guardar un ajuste local, sin repositorio.
- `git config user.name "Ana Perez"`: sin `--global`, fuera de un repositorio.
- `echo $?`: el código de salida de cada uno.

```salida
fatal: --local can only be used inside a git repository
128
fatal: not in a git directory
128
```

Note: Los dos fallan con 128, el código que Git usa para errores graves. La causa es la misma: no hay un repositorio donde guardar un ajuste local. Para tu identidad hace falta `--global`. Otro error típico es escribir mal la clave, como `user.nombre`: leerla no da error, solo no muestra nada y termina con 1.

> [!ERROR]
> Creer que `git config --list` vacío es un fallo. Solo quiere decir que no hay ajustes configurados que Git encuentre.

---

## Errores frecuentes: identidad mal puesta

Dejar el nombre o el correo sin configurar, o con datos de otra persona, es el error más común al empezar. Cada commit lleva esos datos y, según Pro Git, quedan fijos en los commits que empieces a crear.

- Comprobá siempre con `git config --get user.name` y `git config --get user.email`.
- Si el nombre tiene espacios, escribilo entre comillas.
- Usá una identidad que quieras que otras personas vean.

> [!OJO]
> Escribí el nombre entre comillas, como en el ejemplo: así el shell se lo pasa a Git como un solo argumento.

Note: Los datos de identidad se pueden cambiar con el mismo comando, pero los commits ya creados con la identidad anterior la conservan. Por eso conviene prevenir: configurar una vez y verificar.

---

## Consignas

Se hacen en tu Ubuntu, en una carpeta de práctica propia, sin copiar y pegar de acá. Ninguna toca archivos que vos no hayas creado en la consigna.

1. Predecir resultados y códigos de salida de cinco comandos de Git.
2. Provocar a propósito tres errores distintos con Git y diagnosticarlos.
3. Explicar con ejemplos propios qué problema resuelve el control de versiones y qué cambia con Git.
4. Configurar tu identidad y comprobar cómo y dónde quedó.
5. Usar la ayuda de Git para entender tres subcomandos que no se vieron.

Note: Cada consigna dice qué entregar. Hacelas en orden: la cuarta cambia tu configuración real de Git, que es justamente lo que este subtema te pide. Si ya la tenías configurada, tu respuesta a esa consigna muestra lo que ya había.

---

## Cierre

Hoy aprendiste de qué problema sale el control de versiones, qué hace distinto a Git y cómo dejarlo listo en tu máquina.

- Un sistema de control de versiones guarda la historia de un proyecto; Git es distribuido: cada copia tiene toda la historia.
- Git guarda instantáneas, trabaja casi todo en local y se vale de hashes.
- Un archivo pasa por tres estados: modificado, preparado y confirmado.
- Se configura una vez, a nivel global, y se lee con `git config`.
- Para saber más: `git help`, `-h` y el manual.

Note: Todavía no guardaste ningún cambio. En el próximo subtema vas a crear tu primer repositorio y a ver los tres estados en funcionamiento. Antes de seguir, comprobá que `git --version` responde y que tu identidad está configurada.
