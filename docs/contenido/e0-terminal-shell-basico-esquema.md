# Esquema del subtema `e0-terminal-shell-basico` (paso 1)

- Estado: **aprobado por el usuario, con las correcciones del paso 1.1 aplicadas**. Fecha: 2026-11-30.
- No es contenido del portal: no hay nada nuevo en `content/`. El texto final (diapositivas, `Note:`, glosario, consignas y preguntas) es el paso 2, después de M3.
- Unidad `e0-terminal`, nivel F, 75 minutos, sin requisitos.

## B1. Lector, alcance y entorno

### Lector

Estudiante de primer año de Ingeniería en Informática. Copió comandos de terminal sin entender qué pasaba. Desarrolla en Windows y practica en Ubuntu (WSL2). Ya usó un editor (IDE) e hizo commits desde él.

Se da por sabido: carpeta, archivo, programa, sistema operativo, editor, commit, página web.

### Alcance

| Entra | No entra |
|---|---|
| Qué son la terminal y el shell | Crear, copiar, mover o borrar archivos (`mkdir`, `touch`, `cp`, `mv`, `rm`) |
| Navegar: `pwd`, `ls`, `cd` | `PATH`, tuberías, redirecciones |
| Rutas absolutas y relativas, `..`, `.`, `~` | Permisos, procesos |
| Pedir ayuda: `--help`, `man` | Variables y scripts |
| `echo`, para ver qué recibe un comando | |

Todos los comandos son de solo lectura: `pwd`, `ls`, `cd`, `echo`, `--help` y `man`.

### Dónde se abre la terminal

Ubuntu en WSL2. Se abre desde el menú Inicio de Windows, que arranca la distribución (Ubuntu por defecto). Desde PowerShell, `wsl ~` la abre en el directorio personal. Las dos formas salen de la documentación de Microsoft (Microsoft Learn, páginas de configuración del entorno y de comandos básicos de WSL). Microsoft recomienda además guardar el trabajo en el sistema de archivos de Linux y no bajo `/mnt/c`.

### Diferencias mínimas con PowerShell y Git Bash

Probado en esta computadora, con comandos de solo lectura.

| Aspecto | Ubuntu (WSL2) | PowerShell 5.1 | Git Bash 5.2.37 |
|---|---|---|---|
| Separador de rutas | `/` | `\`; también aceptó `C:/Windows` | `/`; la unidad `C:` se ve como `/c` |
| Mayúsculas en rutas | Distingue: `cd /Usr` falla | No distinguió: `c:\windows` y `C:\WINDOWS` existen | No distinguió: `cd /C/WINDOWS` funcionó |
| `pwd`, `cd`, `ls` | `pwd` y `cd` son del shell; `ls` es uutils 0.8.0 | Son alias de `Get-Location`, `Set-Location` y `Get-ChildItem` | `ls` es GNU coreutils 8.32 |
| `ls -a` y `ls --help` | Funcionan | Fallan: `-a` es un parámetro ambiguo y `--help` se toma como una ruta | `ls --help` funciona |
| `man` | man 2.13.1 | Es un alias de `help` | No está |

Qué entra en las diapositivas: el separador (diapositiva 8), las mayúsculas (22) y qué son PowerShell y Git Bash frente a este shell (5). El resto no entra: la explicación ampliada lo menciona solo donde ayuda a no confundirse.

## B2. Esquema diapositiva por diapositiva

### Resumen

| N.º | Título | Bloque | Conceptos nuevos | Palabras previstas |
|---|---|---|---|---|
| 1 | Moverte por tu computadora escribiendo | Portada e introducción | — | 110 |
| 2 | Un botón y una frase | Motivación | interfaz gráfica, comando | 100 |
| 3 | Dónde vas a practicar: Ubuntu dentro de Windows | Motivación (entorno) | Ubuntu (Linux), WSL | 120 |
| 4 | La terminal | Concepto | terminal | 130 |
| 5 | El shell: quien interpreta lo que escribís | Concepto | shell | 140 |
| 6 | Comando y argumentos | Concepto | argumento | 140 |
| 7 | Siempre estás parado en una carpeta | Concepto | directorio, directorio de trabajo | 90 |
| 8 | ¿Dónde estoy? pwd y la ruta | Concepto | ruta, directorio raíz | 150 |
| 9 | Mirar qué hay: ls | Concepto | — | 120 |
| 10 | Moverte: cd con una ruta absoluta | Concepto | ruta absoluta | 140 |
| 11 | Rutas relativas: desde donde estás | Concepto y error típico | ruta relativa | 140 |
| 12 | Subir y quedarte: .. y . | Concepto | directorio padre (..) | 140 |
| 13 | Tu casa: \~ | Concepto | directorio personal (\~) | 130 |
| 14 | El prompt: el cartel antes del cursor | Concepto | prompt | 110 |
| 15 | Opciones: cambiar cómo responde un comando | Concepto | opción, archivo oculto | 140 |
| 16 | Pedir ayuda: --help | Concepto | ayuda (--help) | 160 |
| 17 | El manual: man | Concepto | manual (man) | 140 |
| 18 | El recorrido completo | En el sistema completo | — | 110 |
| 19 | Ejemplo guiado: ida y vuelta | Ejemplo guiado | — | 130 |
| 20 | Lectura | Lectura | — | 100 |
| 21 | Cuándo escribir y cuándo hacer clic | Cuándo sí y cuándo no | — | 130 |
| 22 | Errores: las mayúsculas | Errores frecuentes | — | 100 |
| 23 | Errores: los espacios | Errores frecuentes | — | 100 |
| 24 | Consignas | Consignas | — | 90 |
| 25 | Cierre | Cierre | — | 90 |

Plantilla del esquema de contenido, en su orden: portada (1), motivación (2 y 3), concepto (4 a 17), en el sistema completo (18), ejemplo guiado (19), lectura (20), cuándo sí y cuándo no (21), errores frecuentes (22 y 23; además hay un error típico en la 5 y la 11), consignas (24) y cierre (25).

### Duración

Fórmula del validador (`estimarMinutos`): diapositivas × 0,5 + palabras (visibles y de `Note:`, incluido el código) / 130.

| Cálculo | Diapositivas | Palabras | Minutos |
|---|---|---|---|
| Lo escrito en este esquema | 25 | 2340 | 30,5 |
| **Texto final previsto (presupuesto)** | 25 | 3050 | **36,0** |
| Tope: mitad de 75 minutos | 25 | hasta 3250 | 37,5 |

Es una **estimación**: el texto final no está escrito. El presupuesto deja un margen de 200 palabras (1,5 min) antes del tope. Si el paso 2 lo supera, primero se recortan las `Note:` y, si no alcanza, se unen las diapositivas 22 y 23.

### Detalle

En el paso 2, cada comando llevará su traducción línea por línea como está acá. Las salidas son las reales de B7. Hasta la diapositiva 14, que explica el prompt, las salidas se muestran sin él.

#### 1. Moverte por tu computadora escribiendo

- **Bloque:** Portada e introducción.
- **Conceptos nuevos:** ninguno.
- **Dice:** Al terminar vas a poder saber en qué carpeta estás, mirar qué hay y moverte a otra escribiendo órdenes, y pedir ayuda cuando no recuerdes cómo. Todo lo que hacés acá es de mirar: no se cambia ningún archivo.
- **La `Note:` desarrolla:** Por qué importa: es la forma de trabajo de las etapas siguientes y la que usa la documentación que vas a leer. Qué necesitás saber: usar carpetas y archivos, haber trabajado con un editor y haber hecho un commit desde él. No hace falta saber programar. Tiempo previsto: unos 75 minutos entre presentación, lectura y consignas.

#### 2. Un botón y una frase

- **Bloque:** Motivación.
- **Conceptos nuevos:** interfaz gráfica y comando.
- **Dice:** En tu editor hacés un commit apretando un botón: eso es una interfaz gráfica. También se pueden pedir cosas escribiendo una orden con palabras: un comando.
- **La `Note:` desarrolla:** Situación conocida: el botón de commit y los enlaces de una web. Con botones elegís entre lo que alguien dibujó en pantalla. Escribiendo podés pedir cosas que no tienen botón, repetirlas tal cual y copiarlas para pedir ayuda. No se afirma nada sobre cómo está hecho el botón por dentro.

#### 3. Dónde vas a practicar: Ubuntu dentro de Windows

- **Bloque:** Motivación (entorno).
- **Conceptos nuevos:** Ubuntu (Linux) y WSL.
- **Dice:** Vas a practicar en Ubuntu, una versión de Linux. WSL es la parte de Windows que permite usarlo sin reiniciar la computadora.
- **La `Note:` desarrolla:** Abrí Ubuntu desde el menú Inicio. Seguís desarrollando en Windows; Ubuntu es tu lugar de práctica. Las carpetas de Ubuntu son otras que las de Windows. Lo que escribas en esta presentación es para la ventana de Ubuntu, no para PowerShell.

#### 4. La terminal

- **Bloque:** Concepto.
- **Conceptos nuevos:** terminal.
- **Dice:** La ventana que se abre es una terminal: ahí escribís un comando, apretás Enter y leés la respuesta debajo.
- **La `Note:` desarrolla:** El texto que ya aparece a la izquierda del cursor se explica más adelante; por ahora ignoralo. La flecha hacia arriba recupera el comando anterior. En la terminal, copiar y pegar suele usar otras teclas (Ctrl+Shift+C y Ctrl+Shift+V). El panel de terminal de tu editor es otra ventana del mismo tipo: según cómo esté configurado, puede no abrir Ubuntu.
- **A confirmar por el usuario:** Ctrl+Shift+C y Ctrl+Shift+V para copiar y pegar; abrir Ubuntu desde el menú Inicio (diapositiva 3); `wsl ~` escrito en PowerShell (diapositiva 13); y el panel de terminal del editor. Ninguna de las cuatro se probó así en B7.

**Comandos**

1. `echo Hola`. echo: «mostrá este texto». Hola: el texto a mostrar. Salida esperada:

   ```text
   Hola
   ```

#### 5. El shell: quien interpreta lo que escribís

- **Bloque:** Concepto.
- **Conceptos nuevos:** shell.
- **Dice:** La terminal muestra texto; el programa que lee tu comando y lo hace cumplir es el shell. En Ubuntu se llama bash.
- **La `Note:` desarrolla:** Leé el error: «no se encontró la orden». Quien responde es el shell: no conoce nada con ese nombre. No se rompió nada. Modelo mental: la terminal es la ventana; el shell, quien contesta adentro. En Windows podés tener PowerShell, que es otro shell, y Git Bash, que también es bash pero no está dentro de Ubuntu.

**Comandos**

1. `asdfg`. asdfg: una orden que no existe, escrita a propósito. Salida esperada:

   ```text
   asdfg: command not found
   ```

#### 6. Comando y argumentos

- **Bloque:** Concepto.
- **Conceptos nuevos:** argumento.
- **Dice:** La primera palabra dice qué hacer; lo que viene después son los argumentos: con qué hacerlo. Los espacios separan.
- **La `Note:` desarrolla:** Entre comillas, el shell trata todo como un solo argumento y respeta los espacios: echo "Hola      mundo" imprime Hola      mundo. Idea para llevarse: un espacio nunca es decorativo en un comando. Vuelve en «Errores: los espacios».

**Comandos**

1. `echo Hola mundo`. echo recibe dos argumentos: Hola y mundo. Salida esperada:

   ```text
   Hola mundo
   ```

2. `echo Hola      mundo`. Los espacios de más no cambian nada: siguen siendo dos argumentos. Salida esperada:

   ```text
   Hola mundo
   ```

#### 7. Siempre estás parado en una carpeta

- **Bloque:** Concepto.
- **Conceptos nuevos:** directorio y directorio de trabajo.
- **Dice:** En la terminal, a las carpetas se les dice directorios. El shell siempre está «parado» en uno: el directorio de trabajo.
- **La `Note:` desarrolla:** Situación conocida: en el explorador de archivos siempre estás mirando alguna carpeta, y tu editor trabaja sobre la carpeta que abriste. Acá pasa lo mismo, pero no hay una ventana que lo dibuje: lo tenés que preguntar. Los comandos actúan sobre ese lugar si no les decís otro.

#### 8. ¿Dónde estoy? pwd y la ruta

- **Bloque:** Concepto.
- **Conceptos nuevos:** ruta y directorio raíz.
- **Dice:** pwd muestra dónde estás como una ruta: la lista de directorios para llegar, separados por /. La primera / es el directorio raíz, del que cuelga todo.
- **La `Note:` desarrolla:** /home/estudiante se lee de izquierda a derecha: raíz, adentro home, adentro estudiante. Modelo mental: un árbol con una sola raíz. En Windows las rutas suelen empezar con una letra, como C:, y usar \\; en Linux no hay letras de unidad y se usa /.

**Comandos**

1. `pwd`. pwd: «mostrame el directorio de trabajo». El último nombre es tu usuario de Ubuntu: acá se muestra estudiante como ejemplo y el tuyo será otro. Salida esperada:

   ```text
   /home/estudiante
   ```

#### 9. Mirar qué hay: ls

- **Bloque:** Concepto.
- **Conceptos nuevos:** ninguno.
- **Dice:** ls lista lo que hay en un directorio. Sin argumento, en el directorio de trabajo; con una ruta, en ese lugar.
- **La `Note:` desarrolla:** Mirar no cambia nada: podés listar cualquier lugar sin moverte. No hace falta saber para qué sirve cada nombre de la raíz; ubicá home, usr y mnt, que vuelven a aparecer. Los colores ayudan a distinguir tipos de elementos.

**Comandos**

1. `ls /`. ls: «listá». /: el directorio raíz. La lista exacta depende de la instalación y las columnas, del ancho de la ventana. Salida esperada:

   ```text
   bin   dev  home  lib    lost+found  mnt  proc  run   snap  sys  usr
   boot  etc  init  lib64  media       opt  root  sbin  srv   tmp  var
   ```

#### 10. Moverte: cd con una ruta absoluta

- **Bloque:** Concepto.
- **Conceptos nuevos:** ruta absoluta.
- **Dice:** cd cambia el directorio de trabajo. Una ruta que empieza con / es absoluta: dice el camino completo desde la raíz y sirve estés donde estés.
- **La `Note:` desarrolla:** Que cd no responda nada es buena señal: en general, sin mensaje no hubo error. Tab completa nombres: escribí cd /usr/sha y apretá Tab. Si no completa, revisá lo escrito o puede haber más de una posibilidad.

**Comandos**

1. `cd /usr`. cd: «andá a». /usr: desde la raíz, el directorio usr. No muestra nada.
2. `pwd`. Confirmá dónde quedaste. Salida esperada:

   ```text
   /usr
   ```

3. `ls`. Sin argumento: lista donde estás. Salida esperada:

   ```text
   bin  games  include  lib  lib64  libexec  local  sbin  share  src
   ```

#### 11. Rutas relativas: desde donde estás

- **Bloque:** Concepto y error típico.
- **Conceptos nuevos:** ruta relativa.
- **Dice:** Una ruta que no empieza con / es relativa: se cuenta desde el directorio de trabajo. El mismo texto puede funcionar en un lugar y fallar en otro.
- **La `Note:` desarrolla:** El error dice «no existe ese archivo o directorio». Antes de repetir el comando, hacé dos preguntas: ¿dónde estoy? (pwd) y ¿qué hay acá? (ls). Analogía: «la segunda puerta a la izquierda» solo sirve si sabés desde dónde se cuenta.

**Comandos**

1. `cd share`. Estando en /usr: «entrá a share, que está acá». No muestra nada.
2. `pwd`. Quedaste en /usr/share. Salida esperada:

   ```text
   /usr/share
   ```

3. `cd /`. Volvé a la raíz. No muestra nada.
4. `cd share`. Mismo comando, otro punto de partida: en la raíz no hay share. Salida esperada:

   ```text
   bash: cd: share: No such file or directory
   ```

#### 12. Subir y quedarte: .. y .

- **Bloque:** Concepto.
- **Conceptos nuevos:** directorio padre (..).
- **Dice:** .. es el directorio padre: el que contiene al actual. . es el directorio actual. Los dos se usan dentro de rutas relativas.
- **La `Note:` desarrolla:** Seguí una ruta de a un tramo: ../lib es «subir» y después «entrar a lib». En la raíz, cd .. no sube más: seguís en /. El . casi no se necesita con cd; conviene reconocerlo porque aparece en instrucciones que vas a leer.

**Comandos**

1. `cd /usr/share`. Punto de partida. No muestra nada.
2. `cd ..`. Subí un nivel. No muestra nada.
3. `pwd`. Estás en /usr. Salida esperada:

   ```text
   /usr
   ```

4. `cd ./share`. «Desde acá (.), entrá a share». Igual que cd share. No muestra nada.
5. `pwd`. Otra vez en /usr/share. Salida esperada:

   ```text
   /usr/share
   ```

6. `cd ../lib`. Subí un nivel y entrá a lib. No muestra nada.
7. `pwd`. Comprobalo. Salida esperada:

   ```text
   /usr/lib
   ```

#### 13. Tu casa: \~

- **Bloque:** Concepto.
- **Conceptos nuevos:** directorio personal (\~).
- **Dice:** Cada usuario tiene un directorio personal. cd sin argumentos te lleva ahí, y \~ es su abreviatura.
- **La `Note:` desarrolla:** cd \~ hace lo mismo que cd. Guardá acá tus trabajos de práctica. Desde Ubuntu, las carpetas de Windows aparecen bajo /mnt (por ejemplo, /mnt/c): Microsoft recomienda guardar tus trabajos del lado de Linux y no ahí. Si abrís Ubuntu desde PowerShell, wsl \~ te deja en tu casa.

**Comandos**

1. `cd`. Sin argumento: «andá a mi directorio personal». No muestra nada.
2. `pwd`. Esa es tu casa. Salida esperada:

   ```text
   /home/estudiante
   ```

3. `echo ~`. El shell reemplaza \~ por la ruta antes de que echo la muestre. Salida esperada:

   ```text
   /home/estudiante
   ```

#### 14. El prompt: el cartel antes del cursor

- **Bloque:** Concepto.
- **Conceptos nuevos:** prompt.
- **Dice:** El texto que el shell muestra cuando espera un comando es el prompt. En Ubuntu dice quién sos, en qué equipo y en qué directorio estás.
- **La `Note:` desarrolla:** Se lee por partes: usuario, @, nombre del equipo, dos puntos, directorio de trabajo, $. Todo cambia según la máquina y se puede configurar. Cuando una guía muestra $ delante de un comando, el $ no se escribe: representa al prompt.

**Comandos**

1. `cd /usr`. Mirá cómo cambia el cartel: el final pasa de \~ a /usr. No muestra nada.
2. `cd`. Volvé: el final vuelve a ser \~. No muestra nada.

Lo que se ve, con el prompt (cambia según usuario y equipo):

```text
estudiante@equipo:~$ cd /usr
estudiante@equipo:/usr$ cd
estudiante@equipo:~$
```

#### 15. Opciones: cambiar cómo responde un comando

- **Bloque:** Concepto.
- **Conceptos nuevos:** opción y archivo oculto.
- **Dice:** Una opción empieza con - y cambia el comportamiento. ls no muestra los archivos ocultos (su nombre empieza con punto); con -a, sí.
- **La `Note:` desarrolla:** «No muestra nada» no es lo mismo que «está vacío». Reconocé . y .. en la lista: son los de la diapositiva sobre subir y quedarte. Las opciones largas empiezan con -- (ls --all). Cada comando tiene las suyas: no las supongas, buscalas en la ayuda.

**Comandos**

1. `ls /etc/skel`. Listá lo que se ve en /etc/skel. No muestra nada.
2. `ls -a /etc/skel`. -a: «mostrá todo», incluidos los ocultos. Salida esperada:

   ```text
   .  ..  .bash_logout  .bashrc  .profile
   ```

#### 16. Pedir ayuda: --help

- **Bloque:** Concepto.
- **Conceptos nuevos:** ayuda (--help).
- **Dice:** Muchos comandos explican su uso con --help. En la línea de uso, lo que está entre corchetes es optativo y los puntos suspensivos indican que se puede repetir.
- **La `Note:` desarrolla:** No se lee entera: buscá la línea «Usage» y después la opción que te interesa. cd también la tiene (cd --help), con palabras que todavía no vimos: alcanza con las primeras líneas. No todo comando la ofrece: echo --help imprime --help. Mirá siempre la ayuda de tu propio sistema: en este Ubuntu ls es el de uutils, y su ayuda puede diferir de la de un libro o una guía.

**Comandos**

1. `ls --help`. --help: «explicame cómo se usa ls». Se muestran las primeras líneas; la salida completa tiene 171. Salida esperada:

   ```text
   List directory contents.
   Ignore files and directories starting with a '.' by default

   Usage: ls [OPTION]... [FILE]...
   […]
   ```

#### 17. El manual: man

- **Bloque:** Concepto.
- **Conceptos nuevos:** manual (man).
- **Dice:** man abre la página del manual de un comando, más extensa que --help. Se avanza con la barra espaciadora y se sale con q.
- **La `Note:` desarrolla:** Según la instalación, man cd puede mostrar una página distinta o ninguna: en este Ubuntu no hay. Lo que importa es saber que cd es parte del shell y se consulta con cd --help. Si parece que la terminal «se trabó», probablemente estés dentro de man: apretá q. Las páginas están en inglés en esta instalación; practicá leer solo el nombre, la sinopsis y la opción que buscás.

**Comandos**

1. `man ls`. man: «abrí el manual». ls: de este comando. Es una vista interactiva: acá van las primeras líneas. Salida esperada:

   ```text
   LS(1)                       General Commands Manual                       LS(1)

   NAME
   […]
   ```

2. `man cd`. En esta instalación no hay una página para cd. Salida esperada:

   ```text
   No manual entry for cd
   ```

#### 18. El recorrido completo

- **Bloque:** En el sistema completo.
- **Conceptos nuevos:** ninguno.
- **Dice:** Vos escribís en la terminal; el shell lee la línea, la separa en comando y argumentos, lo hace cumplir en el directorio de trabajo y la terminal muestra la respuesta.
- **La `Note:` desarrolla:** Con un ejemplo: ls -a /etc/skel. Separá la línea en comando, opción y argumento, y contá qué hace cada pieza. Conexión con lo conocido: git también se puede usar como comando, y entonces actúa según el directorio de trabajo en el que estés parado.
- **Diagrama:** vos → terminal → shell → comando → respuesta en la terminal

#### 19. Ejemplo guiado: ida y vuelta

- **Bloque:** Ejemplo guiado.
- **Conceptos nuevos:** ninguno.
- **Dice:** Antes de cada pwd, decí en voz alta qué va a mostrar. Después comparalo.
- **La `Note:` desarrolla:** En cada paso, tres preguntas: desde dónde parto, la ruta es absoluta o relativa, dónde voy a quedar. Si una predicción falla, no sigas: dibujá el árbol (/, usr, share, lib, home) y marcá tu posición.

**Comandos**

1. `cd`. Empezá en tu casa. No muestra nada.
2. `cd /usr/share`. Salto con ruta absoluta. No muestra nada.
3. `pwd`. Predicción y control. Salida esperada:

   ```text
   /usr/share
   ```

4. `cd ../lib`. Paso al vecino con ruta relativa. No muestra nada.
5. `pwd`. Predicción y control. Salida esperada:

   ```text
   /usr/lib
   ```

6. `cd`. Vuelta a casa. No muestra nada.
7. `pwd`. Control final. Salida esperada:

   ```text
   /home/estudiante
   ```

#### 20. Lectura

- **Bloque:** Lectura.
- **Conceptos nuevos:** ninguno.
- **Dice:** Missing Semester 2026, clase 1: «What is the shell?» y «Navigating in the shell». The Linux Command Line, capítulo 2, «Navigation»; el capítulo 1 es opcional. Las dos fuentes están en inglés.
- **La `Note:` desarrolla:** Qué buscar al leer: cómo definen shell y terminal, y cómo explican rutas absolutas y relativas. Podés saltear lo que use ideas que acá no se vieron. No copies los comandos sin predecir antes qué van a mostrar. El formato del prompt y la ayuda de tu sistema pueden verse distintos que en las fuentes.

#### 21. Cuándo escribir y cuándo hacer clic

- **Bloque:** Cuándo sí y cuándo no.
- **Conceptos nuevos:** ninguno.
- **Dice:** Escribir conviene cuando querés repetir, explicar o seguir una instrucción exacta; la interfaz gráfica, cuando explorás algo visual. Absoluta para instrucciones; relativa para moverte cerca.
- **La `Note:` desarrolla:** No es una competencia: usás las dos. Un instructivo con rutas absolutas funciona desde cualquier lugar. Una ruta relativa es más corta y sigue valiendo si el conjunto de directorios se muda junto, pero depende de dónde estés. En ambos casos la decisión se justifica por el punto de partida.

#### 22. Errores: las mayúsculas

- **Bloque:** Errores frecuentes.
- **Conceptos nuevos:** ninguno.
- **Dice:** En Linux, usr y Usr son nombres distintos, y ls y Ls también. Windows, en cambio, no los distingue.
- **La `Note:` desarrolla:** Dos mensajes distintos: uno habla de un directorio que no está; el otro, de una orden desconocida. A veces Ubuntu agrega sugerencias de instalar algo (pasa con Pwd): no instales nada, revisá primero cómo escribiste. Hábito: completar con Tab evita estos errores.

**Comandos**

1. `cd /Usr`. U mayúscula: ese directorio no existe. Salida esperada:

   ```text
   bash: cd: /Usr: No such file or directory
   ```

2. `Ls`. L mayúscula: esa orden no existe. Salida esperada:

   ```text
   Ls: command not found
   ```

#### 23. Errores: los espacios

- **Bloque:** Errores frecuentes.
- **Conceptos nuevos:** ninguno.
- **Dice:** El espacio separa. Si falta, el shell lee una sola palabra; si sobra dentro de una ruta, lee dos argumentos.
- **La `Note:` desarrolla:** Volvé a la regla de comando y argumentos y contá las palabras de cada línea. Nombres con espacios existen (en Windows son comunes) y entonces se usan comillas. Método ante cualquier error: leer el mensaje completo, identificar qué parte nombra y recién después corregir.

**Comandos**

1. `cd..`. Sin espacio: busca una orden llamada «cd..». Salida esperada:

   ```text
   cd..: command not found
   ```

2. `cd /usr/ share`. Espacio de más: cd recibe dos argumentos. Salida esperada:

   ```text
   bash: cd: too many arguments
   ```

#### 24. Consignas

- **Bloque:** Consignas.
- **Conceptos nuevos:** ninguno.
- **Dice:** Cinco: predecir un recorrido, romper y diagnosticar, explicar el prompt, armar un recorrido propio y averiguar una opción con la ayuda.
- **La `Note:` desarrolla:** Se resuelven fuera del portal, en Ubuntu, sin crear ni modificar archivos. Anotá la predicción antes de ejecutar: la comparación es lo que enseña. Guardá lo que escribiste y lo que respondió el shell.

#### 25. Cierre

- **Bloque:** Cierre.
- **Conceptos nuevos:** ninguno.
- **Dice:** 1. La terminal muestra; el shell interpreta. 2. Siempre estás en un directorio. 3. / empieza una ruta absoluta; sin /, es relativa. 4. .., . y \~ acortan caminos. 5. Ante la duda: pwd, ls, --help, man.
- **La `Note:` desarrolla:** Sigue «Explorar el sistema, crear, mover y borrar archivos», donde vas a empezar a modificar cosas. Antes, asegurate de poder decir siempre dónde estás y adónde te lleva una ruta.

### Término, dónde se define y dónde se usa por primera vez

Generada y verificada por un programa que busca cada término (y su sintaxis) en título, texto, `Note:`, comandos, traducciones y salidas de las 25 diapositivas. Es una búsqueda por palabras: no detecta que una idea se use con otro nombre.

| Término o sintaxis | Se define en | Primer uso | ¿Antes de definirse? |
|---|---|---|---|
| interfaz gráfica | 2 | 2 | No |
| comando | 2 | 2 | No |
| Ubuntu (Linux) | 3 | 3 | No |
| WSL | 3 | 3 | No |
| terminal | 4 | 4 | No |
| shell | 5 | 5 | No |
| argumento | 6 | 6 | No |
| directorio | 7 | 7 | No |
| directorio de trabajo | 7 | 7 | No |
| ruta | 8 | 8 | No |
| directorio raíz | 8 | 8 | No |
| ruta absoluta | 10 | 10 | No |
| ruta relativa | 11 | 11 | No |
| directorio padre (..) | 12 | 12 | No |
| directorio personal (\~) | 13 | 13 | No |
| prompt | 14 | 14 | No |
| opción | 15 | 15 | No |
| archivo oculto | 15 | 15 | No |
| ayuda (--help) | 16 | 16 | No |
| manual (man) | 17 | 17 | No |
| `echo` | 4 | 4 | No |
| comillas `"…"` | 6 | 6 | No |
| `pwd` | 8 | 8 | No |
| `/` en rutas | 8 | 8 | No |
| `ls` | 9 | 9 | No |
| `cd` | 10 | 10 | No |

El punto como «directorio actual» (diapositiva 12) no se puede buscar automáticamente; lo revisé a mano.

## B3. Glosario borrador

El orden de la tabla es el de aparición, y cada definición usa solo términos anteriores (comprobado) más lo que se da por sabido. «Diapositivas» indica dónde aparece el término o su sintaxis.

| Término | Definición borrador | Diapositivas | ¿En e0-subtemas §5? |
|---|---|---|---|
| **interfaz gráfica** | La parte de un programa que usás mirando y haciendo clic en botones, menús y ventanas. | 2, 21 | No (agregado) |
| **comando** | Una orden escrita con palabras para que la computadora haga algo. | 2, 4, 5, 6, 7, 11, 14, 15, 16, 17, 18, 20, 23 | No (agregado) |
| **Ubuntu (Linux)** | Una versión de Linux, un sistema operativo distinto de Windows. | 3, 4, 5, 8, 13, 14, 16, 17, 20, 22, 24 | No (agregado) |
| **WSL** | La parte de Windows que permite usar Ubuntu sin reiniciar la computadora. | 3, 13 | No (agregado) |
| **terminal** | La ventana donde escribís un comando y leés la respuesta como texto. | 4, 5, 7, 17, 18, 20, 25 | Sí |
| **shell** | El programa que lee cada comando que escribís y lo hace cumplir; en Ubuntu se llama bash. | 5, 6, 7, 11, 13, 14, 17, 18, 20, 22, 23, 24, 25 | Sí |
| **argumento** | Cada dato que se escribe después del nombre de un comando para decirle con qué trabajar. | 6, 9, 10, 13, 18, 23 | Sí |
| **directorio** | El nombre que se le da en la terminal a una carpeta. | 7, 8, 9, 10, 11, 12, 13, 14, 18, 21, 22, 25 | No (agregado) |
| **directorio de trabajo** | El directorio en el que el shell está parado en este momento. | 7, 8, 9, 10, 11, 12, 14, 18 | Sí |
| **ruta** | La lista de directorios que hay que recorrer para llegar a un lugar, separados por /. | 8, 9, 10, 11, 12, 13, 19, 20, 21, 23, 25 | No (agregado) |
| **directorio raíz** | El directorio del que cuelgan todos los demás; se escribe /. | 8, 9, 10, 11, 12 | No (agregado) |
| **ruta absoluta** | Una ruta que empieza en el directorio raíz y vale desde cualquier lugar. | 10, 19, 20, 21, 25 | Sí |
| **ruta relativa** | Una ruta que se cuenta desde el directorio de trabajo; no empieza con /. | 11, 12, 19, 20, 21, 25 | Sí |
| **directorio padre (..)** | El directorio que contiene a otro; en una ruta se escribe .. (y un solo punto, ., es el actual). | 12, 15, 19, 25 | No (agregado) |
| **directorio personal (\~)** | El directorio propio de cada usuario; se abrevia \~. | 13, 14, 25 | No (agregado) |
| **prompt** | El texto que el shell muestra cuando espera un comando. | 14, 20, 24 | Sí |
| **opción** | Un argumento que empieza con - y cambia cómo trabaja un comando. | 15, 16, 17, 18, 24, 25 | No (agregado) |
| **archivo oculto** | Un archivo cuyo nombre empieza con punto y que ls no muestra si no se lo pedís. | 15 | No (agregado) |
| **ayuda (--help)** | La explicación de uso que muchos comandos muestran con la opción --help. | 16, 17, 25 | No (agregado) |
| **manual (man)** | Las páginas de explicación de los comandos que se abren con man. | 17, 25 | No (agregado) |

De la lista de la sección 5 de `e0-subtemas.md` quedan fuera de este subtema: variable de entorno, `PATH`, tubería, redirección, entradas y salida estándar, error estándar, código de salida, permisos, proceso, señal, script y shebang.

## B4. Referencias

Verificadas en la fuente el 2026-11-30.

| N.º | Recurso | Id de la referencia | Parte | Tipo | ¿Obligatoria? | Motivo (borrador) |
|---|---|---|---|---|---|---|
| 1 | `missing-semester` | (el del recurso) | Clase 1, «Course Overview + Introduction to the Shell»: secciones «What is the shell?» y «Navigating in the shell» | `seccion` | Sí | Explica qué es el shell y recorre prompt, rutas, `cd`, `man` y `--help`. En inglés. |
| 2 | `the-linux-command-line` | `tlcl-cap2` | Capítulo 2, «Navigation» (páginas 7 a 12 de la versión 25.12A) | `capitulo` | Sí | El árbol de directorios y las rutas absolutas y relativas, paso a paso. En inglés. |
| 3 | `the-linux-command-line` | `tlcl-cap1` | Capítulo 1, «What Is the Shell?» (páginas 2 a 6 de la versión 25.12A) | `capitulo` | No | Otra explicación de shell y terminal, con teclas útiles. Usa comandos que acá no se piden. En inglés. |

Las tres irían con `parteVerificada: true`, así que no generan aviso C13.

### Cómo se verificó cada una

| Parte | Cómo | Títulos exactos vistos |
|---|---|---|
| Missing Semester, clase 1 | Descargué `https://missing.csail.mit.edu/2026/course-shell/` (HTTP 200, `last-modified` 8 de octubre de 2026, SHA-256 que empieza en `e2b0b59eae326af6`) y leí las dos secciones | Página: «Course Overview + Introduction to the Shell». Tema: «Topic 1: The Shell». Secciones: «What is the shell?», «Why should you care about it?», «Navigating in the shell», «What is available in the shell?», «The shell language (bash)» |
| TLCL, capítulo 1 | Descargué el PDF 25.12A (18 de julio de 2026, «Seventh Internet Edition») desde el enlace de `https://linuxcommand.sourceforge.io/tlcl.php` (6 519 800 bytes, SHA-256 que empieza en `c6c564db237ea1d5`), extraje el texto y leí el capítulo completo | «What Is the Shell?»: «Terminal Emulators», «Making Your First Keystrokes», «Try Some Simple Commands», «Ending a Terminal Session», «Summing Up», «Further Reading» |
| TLCL, capítulo 2 | El mismo PDF, leído completo | «Navigation»: «Understanding the Filesystem Tree», «The Current Working Directory», «Listing the Contents of a Directory», «Changing the Current Working Directory», «Important Facts About Filenames», «Summing Up» |

No verificado y por eso no citado: las demás secciones de la clase 1 no se citan; ningún otro capítulo ni clase.

### Observaciones sobre las fuentes

- **Tiempo de lectura (hipótesis):** las partes obligatorias suman cerca de 2400 palabras (unas 1080 de Missing Semester y 1350 del capítulo 2, contadas sobre el texto extraído, con encabezados incluidos). A 130 palabras por minuto son unos 19 minutos; en inglés probablemente más. El capítulo opcional agrega unas 1180.
- «Navigating in the shell» también menciona `$PWD` (una variable): la diapositiva de lectura dice que se puede saltear lo que use ideas no vistas.
- TLCL, capítulo 2, afirma que el directorio personal es «the only place a regular user is allowed to write files». Es una simplificación: en este Ubuntu, `ls -ld /tmp` muestra `drwxrwxrwt`, es decir, cualquier usuario puede escribir ahí (lo comprobé mirando los permisos, sin crear nada). El texto del portal no la repite.
- `man` y `--help` no están en los capítulos 1 y 2 de TLCL; la lectura de ese tema es la sección de Missing Semester.
- Licencia: el PDF dice Creative Commons Atribución, No Comercial, Sin Obras Derivadas (el enlace de la página es la versión 3.0). La ficha del recurso dice solo «Creative Commons». No la cambié.

## B5. Consignas

Todas se hacen en Ubuntu desde cero, solo mirando directorios que ya existen.

### Consigna 1 (predecir): Predecir un recorrido

**Enunciado.** Sin ejecutar nada, anotá qué va a mostrar cada `pwd` de esta secuencia: `cd /usr/share`, `cd ..`, `pwd`, `cd ./lib`, `pwd`, `cd /`, `cd ..`, `pwd`. Después ejecutala y explicá cada diferencia entre tu predicción y la salida.

**Evidencia razonable de resolución.** Las tres predicciones escritas antes de ejecutar, las tres salidas (`/usr`, `/usr/lib`, `/`) y, en particular, por qué el último `cd ..` no cambió nada.

### Consigna 2 (romper): Romper y diagnosticar

**Enunciado.** Provocá a propósito dos errores distintos: uno en el que el shell diga que no encontró la orden y otro en el que diga que no existe el directorio. Copiá cada mensaje, señalá qué parte del texto indica el problema, corregí la línea y mostrá que funciona.

**Evidencia razonable de resolución.** Dos pares «comando con error + mensaje» y «comando corregido + resultado», con una frase por cada uno sobre la causa. Por ejemplo: mayúsculas, falta o sobra de un espacio, o ruta relativa desde el lugar equivocado.

### Consigna 3 (explicar): Explicar lo que ves

**Enunciado.** Escribí con tus palabras qué indica cada parte del prompt cuando estás en tu directorio personal y cuando estás en `/usr/share`. Después explicá, a alguien que solo usó botones, la diferencia entre la terminal y el shell.

**Evidencia razonable de resolución.** Los dos prompts copiados, cada parte identificada (usuario, equipo, directorio, `$`) y una explicación propia en la que la terminal es la ventana y el shell es el programa que interpreta. No vale copiar una definición.

### Consigna 4 (implementar): Armar un recorrido propio

**Enunciado.** Diseñá un recorrido de al menos 5 movimientos que salga de tu directorio personal, pase por la raíz y termine en un directorio que esté dentro de `/usr/share`, elegido por vos mirando con `ls`. Tiene que usar al menos una ruta absoluta, una relativa y `..`. Predecí y comprobá la posición después de cada movimiento.

**Evidencia razonable de resolución.** Tabla de movimiento, tipo de ruta, posición prevista y salida de `pwd`, más la línea de `ls` donde se eligió el destino.

**Ejemplo comprobado** (salida real; sesión 2 de B7). Punto de partida: el directorio personal (`cd`, y `pwd` muestra `/home/estudiante`).

| Movimiento | Tipo de ruta | Posición prevista | Salida de `pwd` |
|---|---|---|---|
| `cd /` | absoluta | `/` | `/` |
| `cd usr` | relativa | `/usr` | `/usr` |
| `cd share` | relativa | `/usr/share` | `/usr/share` |
| `cd man` | relativa | `/usr/share/man` | `/usr/share/man` |
| `cd ../doc` | relativa, con `..` | `/usr/share/doc` | `/usr/share/doc` |

El destino se eligió con `ls` en `/usr/share`. Las líneas donde aparecen `man` y `doc` (la salida completa, de 31 líneas, está en B7):

```text
base-passwd      fonts                man              sudo-common
doc              java                 publicsuffix
```

Recorrido tal como se ejecutó (la salida de `ls` está recortada a esas líneas):

```text
estudiante@equipo:/tmp/verif-portal.AcQh99$ cd
estudiante@equipo:~$ pwd
/home/estudiante
estudiante@equipo:~$ cd /
estudiante@equipo:/$ pwd
/
estudiante@equipo:/$ cd usr
estudiante@equipo:/usr$ pwd
/usr
estudiante@equipo:/usr$ cd share
estudiante@equipo:/usr/share$ pwd
/usr/share
estudiante@equipo:/usr/share$ ls
[…]
base-passwd      fonts                man              sudo-common
doc              java                 publicsuffix
[…]
estudiante@equipo:/usr/share$ cd man
estudiante@equipo:/usr/share/man$ pwd
/usr/share/man
estudiante@equipo:/usr/share/man$ cd ../doc
estudiante@equipo:/usr/share/doc$ pwd
/usr/share/doc
```

### Consigna 5 (explicar): Averiguar una opción

**Enunciado.** Usando solo la ayuda de tu propio sistema (`ls --help` o `man ls`), encontrá una opción que cambie el orden o la forma en que `ls` muestra los nombres (que no sea `-a`). Anticipá qué va a cambiar, probala en `/usr` y explicá dónde la encontraste y qué hizo.

**Evidencia razonable de resolución.** La línea de la ayuda copiada, la predicción, las salidas con y sin la opción y una explicación. Ejemplos comprobados: `-r` (orden inverso) y `-1` (un nombre por línea).

## B6. Preguntas del cuestionario (borrador)

Las tres son `tipo: razonamiento`. En la app las opciones se mezclan; la posición se varió igual.

### Pregunta 1: Predecir qué imprime un comando

Estás en `/usr/share`. Escribís `cd ..`, después `cd lib` y después `pwd`. ¿Qué se muestra?

| Opción | Texto | Largo | Error de razonamiento que representa |
|---|---|---|---|
| a | /usr/share/lib | 14 | Ignora el `..` y entra a `lib` desde donde estaba. |
| **b (correcta)** | /usr/lib | 8 | — |
| c | /usr/share | 10 | Cree que ninguno de los dos movimientos cambia el directorio de trabajo. |
| d | /share/lib | 10 | Cree que `..` quita la primera parte de la ruta en lugar de la última. |

**Explicación.** `cd ..` sube al directorio padre, `/usr`. Desde ahí, `lib` es una ruta relativa y lleva a `/usr/lib`.

### Pregunta 2: Diagnosticar un error

En Ubuntu escribís `cd /Usr/share` y aparece `bash: cd: /Usr/share: No such file or directory`. ¿Cuál es el problema?

| Opción | Texto | Largo | Error de razonamiento que representa |
|---|---|---|---|
| a | Falta una barra al final de la ruta | 35 | Cree que las rutas de directorios necesitan terminar en `/`. |
| b | El comando cd solo acepta rutas relativas | 41 | Cree que `cd` no admite rutas que empiezan en la raíz. |
| **c (correcta)** | El nombre es usr, con la u en minúscula | 39 | — |
| d | En la ruta hay que usar \\ como en Windows | 41 | Traslada a Linux el separador de Windows. |

**Explicación.** Linux distingue mayúsculas de minúsculas: `Usr` y `usr` son nombres distintos y solo existe `usr`.

### Pregunta 3: Justificar una decisión (absoluta o relativa)

Tenés que escribir en un instructivo una sola línea que lleve a `/usr/share/doc` a alguien que puede estar parado en cualquier directorio. ¿Cuál elegís y por qué?

| Opción | Texto | Largo | Error de razonamiento que representa |
|---|---|---|---|
| **a (correcta)** | cd /usr/share/doc, porque vale desde cualquier directorio | 57 | — |
| b | cd usr/share/doc, porque es más corta y significa lo mismo | 58 | No distingue una ruta relativa de una absoluta. |
| c | cd ../share/doc, porque los dos puntos vuelven a la raíz | 56 | Cree que `..` lleva a la raíz y no al directorio padre. |
| d | cd \~/usr/share/doc, porque \~ marca el comienzo de todo | 54 | Confunde el directorio personal con la raíz. |

**Explicación.** Una ruta absoluta empieza en la raíz, así que no depende de dónde esté parada la persona. Las otras tres dependen del punto de partida o apuntan a otro lugar.

Comprobación automática de las 3 preguntas con las funciones del validador: 4 opciones, una correcta y `error` en cada incorrecta; ninguna opción mide más del doble que otra; la correcta es la más larga en 0 de 3; posiciones de la correcta: b, c, a.

## B7. Verificación de comandos

> **Nota:** el usuario y el equipo reales fueron reemplazados por `estudiante` y `equipo`; la longitud del prompt puede cambiar, pero las salidas son las reales. En tu máquina los nombres serán otros.

### Cómo se hizo

- Sesión interactiva real (pseudo-terminal) en Ubuntu 26.04.1 LTS sobre WSL2, lanzada con `wsl.exe -d Ubuntu`, desde la carpeta temporal `~/verif-portal`, creada y eliminada en la misma ejecución.
- Solo comandos de solo lectura. No se instaló nada, no se leyó ni escribió ningún archivo de Windows y no se creó nada fuera de la carpeta temporal. El historial de bash se desactivó y `.bash_history` quedó igual (mismo tamaño y fecha).
- Esa primera sesión es anterior a la regla de la especificación v1.1.3: su carpeta temporal estaba dentro del directorio personal y se consultaron el tamaño y la fecha de `.bash_history`.
- Segunda sesión (paso 1.1, consigna 4), ya con la regla nueva: carpeta temporal en `/tmp`, creada y eliminada en la misma ejecución; el shell no leyó archivos de inicio ni historial del directorio personal; solo `cd`, `pwd` y `ls` (en `/usr/share`). Se entra al directorio personal con `cd` y se muestra su ruta, sin listar ni leer su contenido.
- La transcripción se limpió de códigos de color; las salidas largas están recortadas y lo dicen. `man` se capturó con `MANPAGER=cat` para que no quedara esperando teclas.

### Comandos

| Comando | Dónde se usa | Estado |
|---|---|---|
| `echo Hola` | D4 | Ejecutado |
| `asdfg` | D5, C2 | Ejecutado |
| `echo Hola mundo` | D6 | Ejecutado |
| `echo Hola      mundo` | D6 | Ejecutado |
| `pwd` | D8, D10, D11, D12, D13, D19, C1, C4, P1 | Ejecutado |
| `ls /` | D9 | Ejecutado |
| `cd /usr` | D10, D14 | Ejecutado |
| `ls` | D10, C4 | Ejecutado |
| `cd share` | D11, C2, C4 | Ejecutado |
| `cd /` | D11, C1, C4 | Ejecutado |
| `cd /usr/share` | D12, D19, C1, C3, P1 | Ejecutado |
| `cd ..` | D12, C1, P1 | Ejecutado |
| `cd ./share` | D12 | Ejecutado |
| `cd ../lib` | D12, D19 | Ejecutado |
| `cd` | D13, D14, D19, C3, C4 | Ejecutado |
| `echo ~` | D13 | Ejecutado |
| `ls /etc/skel` | D15 | Ejecutado |
| `ls -a /etc/skel` | D15, D18 (Note) | Ejecutado |
| `ls --help` | D16, C5 | Ejecutado |
| `man ls` | D17 | Ejecutado (con `MANPAGER=cat` para capturarlo) |
| `man cd` | D17 | Ejecutado (con `MANPAGER=cat` para capturarlo) |
| `cd /Usr` | D22, C2 | Ejecutado |
| `Ls` | D22 | Ejecutado |
| `cd..` | D23, C2 | Ejecutado |
| `cd /usr/ share` | D23 | Ejecutado |
| `echo "Hola      mundo"` | D6 (Note) | Ejecutado |
| `cd ~` | D13 (Note) | Ejecutado |
| `ls --all /etc/skel` | D15 (Note) | Ejecutado |
| `cd --help` | D16 (Note) | Ejecutado |
| `echo --help` | D16 (Note) | Ejecutado |
| `Pwd` | D22 (Note) | Ejecutado |
| `cd ./lib` | C1 | Ejecutado |
| `cd usr` | C4 | Ejecutado |
| `cd man` | C4 | Ejecutado |
| `cd ../doc` | C4 | Ejecutado |
| `ls -r /usr` | C5 | Ejecutado |
| `ls -1 /usr` | C5 | Ejecutado |
| `cd lib` | P1 | Ejecutado |
| `cd /Usr/share` | P2 | Ejecutado |
| `cd /etc` | P3 | Ejecutado |
| `cd /usr/share/doc` | P3 | Ejecutado |
| `cd usr/share/doc` | P3 | Ejecutado |
| `cd ../share/doc` | P3 | Ejecutado |
| `cd ~/usr/share/doc` | P3 | Ejecutado |

### Teclas y otras comprobaciones

| Qué | Estado |
|---|---|
| Tab completa `cd /usr/sha` en `cd /usr/share/` | Probado en sesión interactiva |
| Flecha hacia arriba recupera el comando anterior | Probado en sesión interactiva |
| En `man ls`, la barra espaciadora avanza y `q` sale | Probado en sesión interactiva |
| `wsl ~` deja en `/home/estudiante` | Probado desde Git Bash, enviándole `pwd` sin sesión interactiva |
| `wsl ~` escrito en una ventana de PowerShell | **No probado** · a confirmar por el usuario |
| Abrir Ubuntu desde el menú Inicio | **No probado** (es una acción gráfica; fuente: Microsoft Learn) · a confirmar por el usuario |
| Ctrl+Shift+C y Ctrl+Shift+V para copiar y pegar | **No probado** · a confirmar por el usuario |
| `ls /mnt/c` | **No probado** a propósito: habría leído archivos de Windows |
| El panel de terminal del editor del usuario | **No probado** · a confirmar por el usuario |

### Qué cambia según el entorno

- El usuario y el equipo (acá `estudiante` y `equipo`) y, por lo tanto, `/home/estudiante` y el prompt.
- La lista de `ls /` y de `ls /usr`, y la cantidad de columnas según el ancho de la ventana.
- El contenido de `/etc/skel`.
- La redacción y el largo de `ls --help` y `man ls`: este Ubuntu usa `ls` de **uutils** 0.8.0, no de GNU, así que difiere de TLCL y de la mayoría de las guías.
- El mensaje de orden no encontrada: para nombres parecidos a uno real (`Pwd`, `echo~`), Ubuntu sugiere instalar paquetes.

### Transcripción real

#### Sesión 1 (paso 1)

El bloque `# CONSIGNA-4` de esta sesión corresponde al ejemplo anterior, que terminaba en `/usr/share` y no cumplía el enunciado. El ejemplo vigente es el de la sesión 2.

```text
SISTEMA: Ubuntu 26.04.1 LTS | 6.18.58.1-microsoft-standard-WSL2
BASH: GNU bash, version 5.3.9(1)-release (x86_64-pc-linux-gnu)
LS: ls (uutils coreutils) 0.8.0
MAN: man 2.13.1
estudiante@equipo:~/verif-portal$ # DIAPOSITIVA-4
estudiante@equipo:~/verif-portal$ echo Hola
Hola
estudiante@equipo:~/verif-portal$ # DIAPOSITIVA-5
estudiante@equipo:~/verif-portal$ asdfg
asdfg: command not found
estudiante@equipo:~/verif-portal$ # DIAPOSITIVA-6
estudiante@equipo:~/verif-portal$ echo Hola mundo
Hola mundo
estudiante@equipo:~/verif-portal$ echo Hola      mundo
Hola mundo
estudiante@equipo:~/verif-portal$ echo "Hola      mundo"
Hola      mundo
estudiante@equipo:~/verif-portal$ # DIAPOSITIVA-8
estudiante@equipo:~/verif-portal$ cd
estudiante@equipo:~$ pwd
/home/estudiante
estudiante@equipo:~$ # DIAPOSITIVA-9
estudiante@equipo:~$ ls /
bin   dev  home  lib    lost+found  mnt  proc  run   snap  sys  usr
boot  etc  init  lib64  media       opt  root  sbin  srv   tmp  var
estudiante@equipo:~$ # DIAPOSITIVA-10
estudiante@equipo:~$ cd /usr
estudiante@equipo:/usr$ pwd
/usr
estudiante@equipo:/usr$ ls
bin  games  include  lib  lib64  libexec  local  sbin  share  src
estudiante@equipo:/usr$ # DIAPOSITIVA-11
estudiante@equipo:/usr$ cd share
estudiante@equipo:/usr/share$ pwd
/usr/share
estudiante@equipo:/usr/share$ cd /
estudiante@equipo:/$ cd share
bash: cd: share: No such file or directory
estudiante@equipo:/$ # DIAPOSITIVA-12
estudiante@equipo:/$ cd /usr/share
estudiante@equipo:/usr/share$ cd ..
estudiante@equipo:/usr$ pwd
/usr
estudiante@equipo:/usr$ cd ./share
estudiante@equipo:/usr/share$ pwd
/usr/share
estudiante@equipo:/usr/share$ cd ../lib
estudiante@equipo:/usr/lib$ pwd
/usr/lib
estudiante@equipo:/usr/lib$ cd /
estudiante@equipo:/$ cd ..
estudiante@equipo:/$ pwd
/
estudiante@equipo:/$ # DIAPOSITIVA-13
estudiante@equipo:/$ cd
estudiante@equipo:~$ pwd
/home/estudiante
estudiante@equipo:~$ echo ~
/home/estudiante
estudiante@equipo:~$ cd /usr
estudiante@equipo:/usr$ cd ~
estudiante@equipo:~$ pwd
/home/estudiante
estudiante@equipo:~$ # DIAPOSITIVA-14
estudiante@equipo:~$ cd /usr
estudiante@equipo:/usr$ cd
estudiante@equipo:~$ # DIAPOSITIVA-15
estudiante@equipo:~$ ls /etc/skel
estudiante@equipo:~$ ls -a /etc/skel
.  ..  .bash_logout  .bashrc  .profile
estudiante@equipo:~$ ls --all /etc/skel
.  ..  .bash_logout  .bashrc  .profile
estudiante@equipo:~$ # DIAPOSITIVA-16
estudiante@equipo:~$ ls --help
List directory contents.
Ignore files and directories starting with a '.' by default

Usage: ls [OPTION]... [FILE]...

Arguments:
  [paths]...

Options:
      --help
          Print help information.
      --format=<format>
          Set the display format.
  -C
          Display the files in columns.
  -l, --long
          Display detailed information.
  -x
          List entries in rows instead of in columns.
  -T, --tabsize <COLS>
          Assume tab stops at each COLS instead of 8 [env: TABSIZE=]
  -m
          List entries separated by commas.
      --zero
[... recortado: la salida completa tiene 171 líneas]
estudiante@equipo:~$ pwd --help
pwd: pwd [-LP]
    Print the name of the current working directory.

    Options:
      -L	print the value of $PWD if it names the current working
    		directory
      -P	print the physical directory, without any symbolic links

    By default, `pwd' behaves as if `-L' were specified.

    Exit Status:
    Returns 0 unless an invalid option is given or the current directory
    cannot be read.
estudiante@equipo:~$ cd --help
cd: cd [-L|[-P [-e]]] [-@] [dir]
    Change the shell working directory.

    Change the current directory to DIR.  The default DIR is the value of the
    HOME shell variable. If DIR is "-", it is converted to $OLDPWD.

    The variable CDPATH defines the search path for the directory containing
    DIR.  Alternative directory names in CDPATH are separated by a colon (:).
    A null directory name is the same as the current directory.  If DIR begins
    with a slash (/), then CDPATH is not used.

    If the directory is not found, and the shell option `cdable_vars' is set,
    the word is assumed to be  a variable name.  If that variable has a value,
    its value is used for DIR.
[... recortado: la salida completa tiene 34 líneas]
estudiante@equipo:~$ echo --help
--help
estudiante@equipo:~$ # DIAPOSITIVA-17
estudiante@equipo:~$ MANPAGER=cat man ls
LS(1)                       General Commands Manual                       LS(1)

NAME
       ls  -  List  directory  contents.  Ignore files and directories starting
       with a '.' by default

SYNOPSIS
       ls [--help] [--format] [-C ] [-l|--long]  [-x  ]  [-T|--tabsize]  [-m  ]
       [--zero]  [-D|--dired]  [--hyperlink]  [-1  ]  [-o  ]  [-g  ]  [-n|--nu‐
       meric-uid-gid]    [--quoting-style]     [-N|--literal]     [-b|--escape]
       [-Q|--quote-name]    [-q|--hide-control-chars]    [--show-control-chars]
       [--time]  [-c  ]  [-u  ]  [--hide]  [-I|--ignore]  [-B|--ignore-backups]
       [--sort]  [-S  ]  [-t ] [-v ] [-X ] [-U ] [-L|--dereference] [--derefer‐
       ence-command-line-symlink-to-dir]        [-H|--dereference-command-line]
       [-G|--no-group]  [--author] [-a|--all] [-A|--almost-all] [-f ] [-d|--di‐
       rectory] [-h|--human-readable]  [-k|--kibibytes]  [--si]  [--block-size]
       [-i|--inode]  [-r|--reverse]  [-R|--recursive]  [-w|--width] [-s|--size]
       [--color]  [--indicator-style]  [-F|--classify]  [--file-type]   [-p   ]
       [--time-style]  [--full-time] [-Z|--context] [--group-directories-first]
       [-V|--version] [paths]

DESCRIPTION
[... recortado: la salida completa tiene 314 líneas]
estudiante@equipo:~$ MANPAGER=cat man cd
No manual entry for cd
estudiante@equipo:~$ # DIAPOSITIVA-19
estudiante@equipo:~$ cd
estudiante@equipo:~$ cd /usr/share
estudiante@equipo:/usr/share$ pwd
/usr/share
estudiante@equipo:/usr/share$ cd ../lib
estudiante@equipo:/usr/lib$ pwd
/usr/lib
estudiante@equipo:/usr/lib$ cd
estudiante@equipo:~$ pwd
/home/estudiante
estudiante@equipo:~$ # DIAPOSITIVA-22
estudiante@equipo:~$ cd /Usr
bash: cd: /Usr: No such file or directory
estudiante@equipo:~$ Ls
Ls: command not found
estudiante@equipo:~$ ls /ETC
ls: cannot access '/ETC': No such file or directory
estudiante@equipo:~$ Pwd
Command 'Pwd' not found, did you mean:
  command 'pwd' from deb coreutils-from-gnu (0.0.0~ubuntu25)
  command 'pwd' from deb coreutils-from-uutils (0.0.0~ubuntu25)
Try: sudo apt install <deb name>
estudiante@equipo:~$ # DIAPOSITIVA-23
estudiante@equipo:~$ cd..
cd..: command not found
estudiante@equipo:~$ cd /usr/ share
bash: cd: too many arguments
estudiante@equipo:~$ echo~
Command 'echo~' not found, did you mean:
  command 'echo' from deb coreutils-from-gnu (0.0.0~ubuntu25)
  command 'echo' from deb coreutils-from-uutils (0.0.0~ubuntu25)
Try: sudo apt install <deb name>
estudiante@equipo:~$ # CONSIGNA-1
estudiante@equipo:~$ cd /usr/share
estudiante@equipo:/usr/share$ cd ..
estudiante@equipo:/usr$ pwd
/usr
estudiante@equipo:/usr$ cd ./lib
estudiante@equipo:/usr/lib$ pwd
/usr/lib
estudiante@equipo:/usr/lib$ cd /
estudiante@equipo:/$ cd ..
estudiante@equipo:/$ pwd
/
estudiante@equipo:/$ # CONSIGNA-4
estudiante@equipo:/$ cd
estudiante@equipo:~$ cd /
estudiante@equipo:/$ cd usr
estudiante@equipo:/usr$ cd share
estudiante@equipo:/usr/share$ ls -d doc
doc
estudiante@equipo:/usr/share$ cd doc
estudiante@equipo:/usr/share/doc$ pwd
/usr/share/doc
estudiante@equipo:/usr/share/doc$ cd ..
estudiante@equipo:/usr/share$ pwd
/usr/share
estudiante@equipo:/usr/share$ # CONSIGNA-5
estudiante@equipo:/usr/share$ ls -r /usr
src  share  sbin  local  libexec  lib64  lib  include  games  bin
estudiante@equipo:/usr/share$ ls -1 /usr
bin
games
include
lib
lib64
libexec
local
sbin
share
src
estudiante@equipo:/usr/share$ # PREGUNTA-1
estudiante@equipo:/usr/share$ cd /usr/share
estudiante@equipo:/usr/share$ cd ..
estudiante@equipo:/usr$ cd lib
estudiante@equipo:/usr/lib$ pwd
/usr/lib
estudiante@equipo:/usr/lib$ # PREGUNTA-2
estudiante@equipo:/usr/lib$ cd /Usr/share
bash: cd: /Usr/share: No such file or directory
estudiante@equipo:/usr/lib$ # PREGUNTA-3
estudiante@equipo:/usr/lib$ cd /etc
estudiante@equipo:/etc$ cd /usr/share/doc
estudiante@equipo:/usr/share/doc$ pwd
/usr/share/doc
estudiante@equipo:/usr/share/doc$ cd /etc
estudiante@equipo:/etc$ cd usr/share/doc
bash: cd: usr/share/doc: No such file or directory
estudiante@equipo:/etc$ cd ../share/doc
bash: cd: ../share/doc: No such file or directory
estudiante@equipo:/etc$ cd ~/usr/share/doc
bash: cd: /home/estudiante/usr/share/doc: No such file or directory
estudiante@equipo:/etc$ pwd
/etc
estudiante@equipo:/etc$ exit
exit
HISTORIAL: antes 517 1794528184 | despues 517 1794528184
RESTOS EN LA CARPETA: 0
carpeta temporal eliminada
```

#### Sesión 2 (paso 1.1): consigna 4

```text
CARPETA TEMPORAL: /tmp/verif-portal.AcQh99
estudiante@equipo:/tmp/verif-portal.AcQh99$ # CONSIGNA-4
estudiante@equipo:/tmp/verif-portal.AcQh99$ cd
estudiante@equipo:~$ pwd
/home/estudiante
estudiante@equipo:~$ cd /
estudiante@equipo:/$ pwd
/
estudiante@equipo:/$ cd usr
estudiante@equipo:/usr$ pwd
/usr
estudiante@equipo:/usr$ cd share
estudiante@equipo:/usr/share$ pwd
/usr/share
estudiante@equipo:/usr/share$ ls
GConf            dot.bashrc           keyrings         python-babel-localedata
PackageKit       dot.profile          landscape        python3
X11              dot.profile.md5sums  libc-bin         readline
applications     dpkg                 libdrm           rsync
apport           drirc.d              libgcrypt20      rsyslog
appstream        factory              libthai          screen
apt              file                 lintian          sgml
awk              fish                 locale           sgml-base
base-files       fontconfig           locales          snapd
base-passwd      fonts                man              sudo-common
bash-completion  gcc                  maven-repo       systemd
binfmts          gdb                  menu             tabset
bug              gettext              metainfo         terminfo
byobu            git-core             mime             themes
ca-certificates  gitweb               misc             thumbnailers
chrony           glib-2.0             motd             ubuntu-release-upgrader
cmake            glvnd                nano             ucf
common-licenses  glycin-loaders       netplan          unattended-upgrades
console-setup    gnupg                networks         user-session-migration
consolefonts     groff                pam              util-linux
consoletrans     gtk-3.0              pam-configs      vim
coreutils        i18n                 pastebin.d       vulkan
dbus-1           icons                perl             wsl
debconf          info                 perl5            xkeyboard-config-2
debhelper        info.dir             pixmaps          xml
debianutils      initramfs-tools      pkgconfig        xml-core
defaults         installed-tests      polkit-1         zoneinfo
dict             iproute2             profile          zsh
distro-info      iso-codes            profile.md5sums
doc              java                 publicsuffix
doc-base         javascript           python-apt
estudiante@equipo:/usr/share$ cd man
estudiante@equipo:/usr/share/man$ pwd
/usr/share/man
estudiante@equipo:/usr/share/man$ cd ../doc
estudiante@equipo:/usr/share/doc$ pwd
/usr/share/doc
estudiante@equipo:/usr/share/doc$ exit
exit
RESTOS EN LA CARPETA: 0
carpeta temporal eliminada
```

## B8. Decisiones propias y dudas

### Decisiones que tomé

1. **25 diapositivas**, con uno o dos conceptos nuevos como máximo. Si preferís menos, se pueden unir la 22 con la 23 y la 18 con la 19.
2. **Agregué términos** que no están en `e0-subtemas.md` (marcados en B3) porque el texto los necesita. «Ubuntu (Linux)» es un solo término.
3. **«Archivo» y «programa»** los trato como sabidos. El glosario ya los tiene como ejemplos de formato; en el paso 2 se decide si el subtema los declara.
4. **La primera diapositiva no dice «terminal» ni «shell»**, aunque están en el título del subtema, para no usar un término antes de definirlo.
5. **`echo`** aparece porque permite ver qué recibe un comando.
6. **`/etc/skel`** es el ejemplo de archivos ocultos: existe de antes, así que no hay que crear nada.
7. **Capítulo 1 de TLCL opcional**: repite ideas y trae comandos que no se piden.
8. **El diagrama** de la diapositiva 18 es texto; no uso Mermaid, que sigue sin probar.
9. Las salidas anteriores a la diapositiva 14 van **sin prompt**.

### Dudas

1. **Carpeta temporal y navegación.** La sección 8 de la especificación dice que los comandos se ejecutan en una carpeta temporal, «nunca sobre archivos de Windows ni fuera de esa carpeta», pero un subtema de navegación necesita mirar `/`, `/usr` y `/etc`. Lo leí como: parto de la carpeta temporal y fuera de ella solo leo; no creo ni modifico nada. ¿Confirmás esa lectura?
2. **Tiempo de las consignas.** Los 75 minutos dejan unos 15 para 5 consignas (3 por consigna), y me parece poco; la lectura en inglés también puede pasar de 25. Recomiendo dejarlas así, medir tu primera pasada y ajustar entonces. La alternativa es bajar a 4 ahora (sacaría la 3).
3. **Consigna de dibujar.** No incluí ninguna. Si la querés, reemplazaría la 3 por «dibujá el árbol desde `/` hasta `/usr/share` y tu directorio personal, y marcá una ruta absoluta y una relativa».
4. **Tu usuario en las salidas.** La transcripción y las diapositivas mostraban el usuario y el equipo reales, que quedaban en el repositorio. ¿Dejar las salidas reales o reemplazarlos por nombres genéricos avisando que son un ejemplo?
5. **Ficha de TLCL.** ¿Actualizo su licencia a «CC BY-NC-ND 3.0» en el paso 2?
6. **`cd --help`** habla de variables, que están fuera de alcance. Lo mantuve solo en una `Note:` con la indicación de leer las primeras líneas.

### Respuestas del usuario a las dudas

Recibidas el 2026-11-30, con la aprobación del esquema.

1. **Lectura confirmada:** se puede leer fuera de la carpeta temporal solo directorios del sistema (`/`, `/usr`, `/etc`), nunca el directorio personal ni `/mnt/c`, y nunca se escribe fuera de la carpeta temporal.
2. **Tiempo:** se mantienen las 5 consignas y se mide tu primera pasada.
3. **Dibujar:** no se agrega una consigna de dibujar.
4. **Usuario genérico:** `estudiante` y `equipo` en todo el documento. Hecho en el paso 1.1.
5. **Ficha de TLCL:** se actualiza a CC BY-NC-ND en el paso 2, verificando antes la licencia en el PDF.
6. **TLCL y `--help`:** no se repite la afirmación de TLCL sobre escribir solo en el directorio personal, y las instrucciones sobre `--help` dicen que se mire la ayuda del sistema propio, porque `ls` es de uutils (aplicado en la diapositiva 16 y en la consigna 5).

## Cambios del paso 2

Fecha: 2026-12-01. El contenido está en `content/unidades/e0-terminal/`. Se mantienen las 25 diapositivas, sus títulos y su orden; no hizo falta unir la 22 con la 23 (estimación: 32,4 min de un tope de 37,5). Lo de arriba queda como se aprobó.

### Consignas

| Cambio | Por qué |
|---|---|
| La evidencia va como último párrafo del enunciado («Para darla por resuelta») | El esquema de datos solo tiene `tipo` y `enunciado` |
| Consigna 1: la evidencia no nombra las salidas (`/usr`, `/usr/lib`, `/`) ni que el último `cd ..` no cambia nada | El estudiante la lee antes de predecir |
| Consigna 3: la evidencia no dice cuál es la terminal y cuál el shell | Era la respuesta |
| Consigna 5: sin los ejemplos `-r` y `-1` | Resolvían la consigna |
| Consigna 4: `[…]` entre las dos líneas de `ls` y la aclaración de que el ejemplo muestra la forma | Esas líneas no son seguidas en la salida real |
| Consigna 2: sin título propio dentro del enunciado | Repetía el nombre del tipo |

### Diapositivas

| Cambio | Dónde | Por qué |
|---|---|---|
| Se marca como no probado lo que está «a confirmar por el usuario» | 3, 4 y 13 | La especificación pide marcarlo (sección 8) |
| Bloques `consola` con el prompt real | 14, 15, 16, 22 y 23 | A partir de la 14 el prompt ya está explicado |
| `bash` y `salida`, sin prompt | 17 y 19 | En la 17, `man` se capturó con `MANPAGER=cat`; en la 19, el prompt adelantaría la respuesta |
| Comandos agregados a la `Note:`, con su salida real | 15 (`ls --all`), 18 (`ls -a /etc/skel`) y 22 (`Pwd`) | Cada comando nombrado muestra qué responde |
| «La clase de Missing Semester es de la edición 2026» en lugar de «Missing Semester 2026, clase 1» | 20 | La referencia ya muestra el título y la parte |
| Frases agregadas: «`estudiante` y `equipo` son de ejemplo» y «Están debajo del visor» | 14 y 24 | Aviso pedido en el paso 1.1 y ubicación de las consignas |

### Términos, glosario y datos

- `{{t:id}}` marca la primera aparición en cada diapositiva cuando el nombre calza en la frase (en singular). «Ubuntu (Linux)» se marca solo en la 3 y «ayuda (--help)» solo en la 16.
- La palabra «ayuda», en su sentido común, aparece en las diapositivas 1, 2 y 15, antes de la definición. El término se comprueba por `--help`.
- Los `ejemplo` del glosario son nuevos (el borrador no los tenía). Las definiciones suman marcas `{{t:id}}` y formato de código.
- Las preguntas van sin formato de código: la pantalla del cuestionario es de M4.
- Título del subtema: el de `e0-subtemas.md`. El resumen es nuevo. La descripción de la unidad es la de ese documento.
- Licencia de TLCL: «CC BY-NC-ND 3.0 US», como dice el PDF 25.12A; la página del libro enlaza la 3.0 genérica.

La duda 6 de la lista anterior (`cd --help` habla de variables) no tiene una respuesta específica: se mantiene como está, solo en una `Note:`.

## Cambios del paso 3

Fecha: 2026-12-01 (especificación v1.1.4). Se mantienen las 25 diapositivas, sus títulos y su orden; las consignas y las preguntas no cambiaron.

| Cambio | Dónde | Por qué |
|---|---|---|
| Título: «La terminal y el shell: navegar y pedir ayuda» | `subtema.md` | Decisión del usuario tras leerlo |
| `minutosEstimados`: 100 (antes 75); reparto 45 de presentación y explicación, 30 de lectura, 25 de consignas | `subtema.md`, diapositiva 1 | v1.1.4 |
| Término «Ubuntu» (antes «Ubuntu (Linux)»), con la definición de Linux; el id `ubuntu` no cambia | Glosario | Decisión del usuario |
| Se quitan las marcas «todavía no se probó» (Inicio, `wsl ~`, Ctrl+Shift+C/V, panel del editor); se mantiene que el panel del editor puede no abrir Ubuntu | 3, 4 y 13 | El usuario lo confirmó |
| Las salidas de los pasos de predicción pasan a la `Note:` | 19 | Decisión del usuario |
| Cada diapositiva de concepto explica más (el porqué y un ejemplo) y su `Note:` también; aparecen cuadros destacados | 1 a 25 | v1.1.4 |
| «PowerShell» deja de nombrarse en la 3, antes de definir el shell | 3 | Regla: nada se usa antes de su definición |
| Ejemplos nuevos en el texto: `echo Hola Ubuntu`, `echo uno dos tres`, `ls usr`, `cd ../..`, `ls ..` | 4, 6, 11 y 12 | Ejecutados en Ubuntu, de solo lectura; sin bloques de código nuevos |

Duración (fórmula del validador): 25 diapositivas y 4360 palabras, **46,0 minutos** (tope: 50). Las dos mediciones de este paso, el orden de los conceptos y los comandos nuevos están en el [ADR 008](../adr/008-cuadros-portada-enlaces-y-tipografia.md).

**E0 y las horas:** la hipótesis de E0 (15 h) sale de 720 minutos de subtemas más 2 h de prueba y 1 h de repaso. Este subtema pasó de 75 a 100 minutos (los 9 subtemas suman 745 min, 12,4 h, con los demás sin cambio). Si los 9 subtemas fueran de unos 100 minutos, el núcleo sería de 15 h y E0, de 18 h: **no cierra con 15 h** y queda para decidir.

## Verificaciones del paso C2 (ajustes A3)

Fecha: 2026-12-02.

- **«`home` guarda los directorios personales»** (diapositiva 9, nota). Verificado con la fuente oficial, el Filesystem Hierarchy Standard 3.0, sección 3.8: «/home : User home directories (optional)» (<https://refspecs.linuxfoundation.org/FHS_3.0/fhs/ch03s08.html>), y con `ls /home` en Ubuntu (WSL2, solo lectura): lista una única entrada, el directorio personal del usuario de la sesión. La afirmación se mantiene.
- **«`..` equivale al botón de subir un nivel del explorador»** (diapositiva 12, nota). Era una equivalencia; ahora se presenta como analogía: «Como analogía: subir con `..` se parece al botón «subir un nivel» que tienen muchos exploradores de archivos.»
