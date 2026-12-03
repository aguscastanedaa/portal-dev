---
id: e0-terminal-archivos-comandos
unidad: e0-terminal
titulo: "Archivos y comandos: explorar, crear, mover, borrar y encontrar programas"
resumen: "Aprendés a ver qué es un archivo, a crear, copiar, mover y borrar archivos y directorios en una carpeta de práctica, y a entender cómo el shell encuentra el programa de cada comando."
orden: 2
nivel: F
opcional: false
requiere:
  - e0-terminal-shell-basico
terminos:
  - archivo
  - programa
  - archivo-de-texto
  - ruta-absoluta
  - opcion
  - comodin
  - comando-interno
  - path
  - shell
  - directorio-de-trabajo
minutosEstimados: 100
estadoRevision: borrador
referencias:
  - id: ms-disponible
    recurso: missing-semester
    parteTipo: seccion
    parte: "Clase 1, «Course Overview + Introduction to the Shell»: sección «What is available in the shell?» (los primeros párrafos, sobre `$PATH` y `which`)"
    parteVerificada: true
    obligatoria: true
    motivo: "Explica cómo el shell busca los programas con la lista PATH y muestra `which`. Sigue con muchos programas que acá no se piden. Está en inglés."
  - id: tlcl-cap4
    recurso: the-linux-command-line
    parteTipo: capitulo
    parte: "Capítulo 4, «Manipulating Files and Directories»: desde «Wildcards» hasta «Be Careful with rm!» (páginas 26 a 34 de la versión 25.12A)"
    parteVerificada: true
    obligatoria: true
    motivo: "Los comodines, mkdir, cp, mv y rm, con el aviso de cuidado para rm. Incluye opciones que acá no se piden. Está en inglés."
  - id: tlcl-cap3
    recurso: the-linux-command-line
    parteTipo: capitulo
    parte: "Capítulo 3, «Exploring the System»: «Determining a File's Type with file» y «Viewing File Contents with less» (páginas 16 a 19 de la versión 25.12A)"
    parteVerificada: true
    obligatoria: true
    motivo: "Cómo saber qué es un archivo y cómo leerlo de a poco. Está en inglés."
  - id: tlcl-cap5
    recurso: the-linux-command-line
    parteTipo: capitulo
    parte: "Capítulo 5, «Working with Commands»: «What Exactly Are Commands?» e «Identifying Commands», con type y which (páginas 44 a 46 de la versión 25.12A)"
    parteVerificada: true
    obligatoria: true
    motivo: "Qué es un comando y cómo averiguar si es un programa o parte del shell. Está en inglés."
  - id: tlcl-cap4-practica
    recurso: the-linux-command-line
    parteTipo: capitulo
    parte: "Capítulo 4, «Let's Build a Playground» (páginas 35 a 42 de la versión 25.12A)"
    parteVerificada: true
    obligatoria: false
    motivo: "Un recorrido paso a paso con los mismos comandos. Usa también otros comandos que acá no se piden. Está en inglés."
consignas:
  - tipo: predecir
    enunciado: |-
      **Predecir un resultado.** Sin ejecutar nada, anotá qué va a mostrar cada `ls` y cada `cat` de esta secuencia. Para ejecutarla después, creá una carpeta nueva dentro de `practica` (por ejemplo, `consigna1`) y trabajá ahí; los archivos con texto salen de una copia de `/usr/lib/os-release`.

      ```bash
      cp /usr/lib/os-release a.txt
      touch b.txt
      mv b.txt a.txt
      ls
      cat a.txt
      cp /usr/lib/os-release b.txt
      mv a.txt c.txt
      ls
      ```

      Después ejecutala y explicá cada diferencia entre tu predicción y la salida.

      **Para darla por resuelta:** las predicciones escritas antes de ejecutar, las salidas reales y una explicación de cada diferencia, o de por qué no hubo ninguna.
  - tipo: romper
    enunciado: |-
      Provocá a propósito tres errores distintos con comandos de este subtema: uno en el que el mensaje diga que no existe un archivo o directorio, otro en el que diga que algo es un directorio y otro en el que falte un argumento. Copiá cada mensaje, señalá qué parte del texto indica el problema, corregí la línea y mostrá que funciona. Hacelo dentro de `practica` y sin borrar nada que no hayas creado vos en esta consigna.

      **Para darla por resuelta:** tres pares «comando con error y mensaje» y «comando corregido y resultado», con una frase sobre la causa de cada uno.
  - tipo: explicar
    enunciado: |-
      **Explicar lo que ves.** Imaginá que se lo explicás a alguien que solo usó el explorador de archivos. Con tus palabras, explicá qué hace `mv` cuando el último argumento es un directorio que existe y qué hace cuando es un nombre nuevo. Después explicá por qué `which ls` muestra una ruta y `which cd` no muestra nada; apoyate en lo que responde `type`.

      **Para darla por resuelta:** una explicación propia de cada punto y las salidas copiadas de `type ls`, `type cd` y `which cd`. No vale copiar una definición.
  - tipo: implementar
    enunciado: |-
      **Armar y ordenar una carpeta.** Dentro de `practica`, creá una carpeta `consigna4` y trabajá solo ahí. Armá este resultado final: tres directorios llamados `texto`, `copias` y `pendiente`; en `texto`, dos archivos de texto, `uno.txt` y `dos.txt`, copiados de `/usr/lib/os-release`; en `copias`, una copia de cada uno con otro nombre; y adentro de `pendiente`, un archivo vacío. Después movés `pendiente` adentro de `copias`, borrás `dos.txt` de `texto` y borrás el directorio `pendiente` con su contenido. Antes de cada borrado, comprobá con `ls` qué vas a borrar.

      **Para darla por resuelta:** la lista de comandos que usaste, en orden, y el `ls` de `consigna4`, de `texto` y de `copias` al final.
  - tipo: explicar
    enunciado: |-
      **Clasificar con la herramienta.** Elegí cinco comandos que ya usaste y predecí, para cada uno, si es un comando interno o un programa. Comprobalo con `type`. Después predecí qué clase de archivo es cada uno de estos tres (`/usr/bin/bash`, `/usr/lib/os-release` y `/usr`) y comprobalo con `file`.

      **Para darla por resuelta:** una tabla con el comando, tu predicción y el resultado de `type`; las tres respuestas de `file`; y una frase sobre qué te hizo acertar o equivocarte en alguna predicción.
---
