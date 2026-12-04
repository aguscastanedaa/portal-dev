---
id: e0-terminal-entorno-scripts
unidad: e0-terminal
titulo: "Variables de entorno y scripts: guardar valores y automatizar comandos"
resumen: "Aprendés a guardar valores en variables, a distinguir las que reciben los programas que lanzás, a guardar comandos en un script y a hacer que decida con if y repita con for."
orden: 5
nivel: F
opcional: false
requiere:
  - e0-terminal-redireccion-pipes
  - e0-terminal-permisos-procesos
terminos:
  - variable
  - variable-de-entorno
  - script
  - shebang
  - condicional
  - bucle
minutosEstimados: 90
estadoRevision: borrador
referencias:
  - id: tlcl-entorno
    recurso: the-linux-command-line
    parteTipo: capitulo
    parte: "Capítulo 11, «The Environment»: desde «What is Stored in the Environment?» hasta «Some Interesting Variables», y desde «Exploring How Child Processes Inherit Their Environments» hasta «Launching a Program with a Temporary Environment» (páginas 134 a 137 y 140 a 142 de la versión 25.12A)"
    parteVerificada: true
    obligatoria: true
    motivo: "Qué es el entorno, `printenv`, las variables más comunes, `export` y por qué un proceso hijo recibe una copia y no puede cambiar la de su padre. El resto del capítulo trata los archivos de inicio, los editores de texto y `source`, que acá no se piden. Está en inglés."
  - id: tlcl-scripts
    recurso: the-linux-command-line
    parteTipo: capitulo
    parte: "Capítulo 24, «Writing Your First Script»: desde «What are Shell Scripts?» hasta «Executable Permissions» (páginas 382 a 384 de la versión 25.12A)"
    parteVerificada: true
    obligatoria: true
    motivo: "Qué es un script, el shebang, los comentarios y el permiso de ejecución. Más adelante el capítulo enseña a guardar scripts en `~/bin` y a editar `.bashrc`, que acá no se piden. Está en inglés."
  - id: tlcl-if
    recurso: the-linux-command-line
    parteTipo: capitulo
    parte: "Capítulo 27, «Flow Control: Branching with if»: desde «if» hasta «Integer Expressions» (páginas 412 a 420 de la versión 25.12A)"
    parteVerificada: true
    obligatoria: true
    motivo: "`if` con el código de salida, `test` y `[ ]`, y las pruebas sobre archivos, textos y números. Siguen `[[ ]]`, `(( ))` y las expresiones combinadas, que acá no se piden. Está en inglés."
  - id: tlcl-for
    recurso: the-linux-command-line
    parteTipo: capitulo
    parte: "Capítulo 33, «Flow Control: Looping with for»: la forma tradicional de `for`, con listas, llaves y comodines (páginas 493 y 494 de la versión 25.12A)"
    parteVerificada: true
    obligatoria: true
    motivo: "El `for` sobre una lista de palabras, con llaves y con nombres de archivo. El resto del capítulo usa sustitución de comandos con programas que acá no se usan y la forma estilo C. Está en inglés."
  - id: ms-shell
    recurso: missing-semester
    parteTipo: seccion
    parte: "Clase 1, «Course Overview + Introduction to the Shell»: sección «The shell language (bash)», los párrafos sobre condicionales (`if`, `test`, `[ ]`), bucles `for` y el shebang"
    parteVerificada: true
    obligatoria: false
    motivo: "Un repaso corto de `if`, `[ ]`, `for` y el shebang. El script de ejemplo del final de la sección corre un programa que consume el procesador y una repetición que puede no terminar: no se pide ni se ejecuta. Está en inglés."
  - id: ms-entorno
    recurso: missing-semester
    parteTipo: seccion
    parte: "Clase 2, «Command-line Environment»: secciones «Arguments» (`$1` y `$#`), «Environment variables» y «Return codes» (`exit` y `$?`)"
    parteVerificada: true
    obligatoria: true
    motivo: "Asignar y usar variables, las comillas simples y dobles, `$(...)`, `printenv`, `export`, `unset`, los argumentos de un script y `exit`. En «Return codes» siguen `&&`, `||` y un `while`, que acá no se piden. Está en inglés."
consignas:
  - tipo: predecir
    enunciado: |-
      **Predecir variables.** Sin ejecutar nada, anotá qué va a mostrar cada `echo` y cada `bash -c` de esta secuencia. Para ejecutarla después, creá una carpeta nueva dentro de `practica` (por ejemplo, `consigna1`) y trabajá ahí.

      ```bash
      a=uno
      b="$a dos"
      echo "$b"
      echo '$b'
      bash -c 'echo "[$b]"'
      export b
      bash -c 'echo "[$b]"'
      b=otro
      bash -c 'echo "[$b]"'
      ```

      Después ejecutala y explicá cada diferencia entre tu predicción y lo que apareció.

      **Para darla por resuelta:** las predicciones escritas antes de ejecutar, las salidas reales y una explicación de cada diferencia, o de por qué no hubo ninguna.
  - tipo: romper
    enunciado: |-
      Provocá a propósito tres problemas distintos con comandos de este subtema: uno en el que el shell diga que no encuentra un comando por una asignación mal escrita, otro en el que un script tuyo exista y no se ejecute, y otro en el que un `if` con corchetes o una comparación termine con un error del shell. Copiá cada comando y lo que pasó, señalá la causa, corregí la línea y mostrá que funciona. Trabajá dentro de `practica`, con archivos que hayas creado en esta consigna.

      **Para darla por resuelta:** tres pares «comando con el problema y lo que pasó» y «comando corregido y resultado», con una frase sobre la causa de cada uno.
  - tipo: explicar
    enunciado: |-
      **Explicar con ejemplos propios.** Para alguien que recién empieza, explicá con tus palabras dos diferencias: una variable común y una variable de entorno, y las comillas simples y las dobles. Apoyate en comandos tuyos, ejecutados en tu carpeta de práctica, y decí qué muestran. Para la primera diferencia, usá `printenv` y `bash -c`.

      **Para darla por resuelta:** los comandos ejecutados con lo que mostraron, y una explicación propia de cada diferencia. No vale copiar una definición.
  - tipo: implementar
    enunciado: |-
      **Escribir un script que recibe una carpeta.** Dentro de `practica`, creá una carpeta `consigna4` y trabajá solo ahí. Creá una carpeta `datos` con dos archivos de texto y una subcarpeta. Escribí un script `contar.sh`, con shebang, que reciba el nombre de una carpeta como argumento y haga esto: si no recibe ningún argumento, muestra cómo se usa y termina con el código 2; si lo que recibe no es una carpeta, lo dice y termina con el código 1; si es una carpeta, muestra cuántas entradas tiene y, para cada una, una línea que diga si es un archivo o no. Probalo con `datos`, con un nombre que no existe y sin argumentos, y mirá el código de salida de cada vez. El script solo lee: no debe crear, mover ni borrar nada.

      **Para darla por resuelta:** el contenido de `contar.sh`, los tres comandos de prueba con lo que mostraron y el valor de `echo $?` después de cada uno.
  - tipo: predecir
    enunciado: |-
      **Predecir un script.** Sin ejecutar nada, anotá qué va a mostrar este script y qué número va a mostrar `echo $?` después de ejecutarlo. Para probarlo, creá una carpeta `consigna5` dentro de `practica` y guardalo ahí como `letras.sh`, con permiso de ejecución.

      ```bash
      #!/bin/bash
      for letra in a b c; do
        if [ "$letra" = "b" ]; then
          echo "$letra: la del medio"
        else
          echo "$letra: no es la del medio"
        fi
      done
      echo "listo"
      exit 4
      ```

      Después cambiá el `=` por `!=`, volvé a predecir y comparalo con lo que muestra.

      **Para darla por resuelta:** las dos predicciones por escrito antes de ejecutar, las salidas reales y una explicación de cada diferencia, o de por qué no hubo ninguna.
---
