---
id: e0-terminal-redireccion-pipes
unidad: e0-terminal
titulo: "Redirección y tuberías: guardar y combinar la salida de los comandos"
resumen: "Aprendés a distinguir los resultados de los errores, a guardarlos en archivos, a leer desde un archivo, a combinar comandos con tuberías y a leer el código con que terminó un comando."
orden: 3
nivel: F
opcional: false
requiere:
  - e0-terminal-archivos-comandos
terminos:
  - salida-estandar
  - error-estandar
  - terminal
  - redireccion
  - entrada-estandar
  - tuberia
  - filtro
  - codigo-de-salida
  - shell
minutosEstimados: 100
estadoRevision: borrador
referencias:
  - id: ms-bash
    recurso: missing-semester
    parteTipo: seccion
    parte: "Clase 1, «Course Overview + Introduction to the Shell»: sección «The shell language (bash)» (los párrafos sobre tuberías y redirecciones, que son los primeros de la sección)"
    parteVerificada: true
    obligatoria: true
    motivo: "Presenta la tubería `|` y las redirecciones `>`, `>>` y `<` en pocos párrafos. Sigue con temas que acá no se piden. Está en inglés."
  - id: tlcl-cap6
    recurso: the-linux-command-line
    parteTipo: capitulo
    parte: "Capítulo 6, «Redirection»: desde «Standard Input, Output, and Error» hasta «head / tail» (páginas 56 a 68 de la versión 25.12A)"
    parteVerificada: true
    obligatoria: true
    motivo: "La entrada, la salida y el error estándar, las redirecciones, `/dev/null`, las tuberías y los filtros. Incluye comandos agrupados, que acá no se piden. Está en inglés."
  - id: tlcl-cap27-salida
    recurso: the-linux-command-line
    parteTipo: seccion
    parte: "Capítulo 27, «Flow Control: Branching with if»: sección «Exit Status» (páginas 413 y 414 de la versión 25.12A)"
    parteVerificada: true
    obligatoria: true
    motivo: "Qué es el código de salida y cómo verlo con `echo $?`. El resto del capítulo trata otros temas que acá no se piden. Está en inglés."
consignas:
  - tipo: predecir
    enunciado: |-
      **Predecir un contenido.** Sin ejecutar nada, anotá qué va a mostrar cada comando que muestra algo de esta secuencia. Para ejecutarla después, creá una carpeta nueva dentro de `practica` (por ejemplo, `consigna1`) y trabajá ahí.

      ```bash
      echo rojo > colores.txt
      echo verde >> colores.txt
      echo azul > colores.txt
      echo verde >> colores.txt
      cat colores.txt | wc -l
      cat colores.txt | grep e | wc -l
      sort colores.txt | uniq -c
      ls /noexiste > salida.txt 2> errores.txt
      cat salida.txt
      wc -l < errores.txt
      ```

      Después ejecutala y explicá cada diferencia entre tu predicción y la salida.

      **Para darla por resuelta:** las predicciones escritas antes de ejecutar, las salidas reales y una explicación de cada diferencia, o de por qué no hubo ninguna.
  - tipo: romper
    enunciado: |-
      Provocá a propósito tres problemas distintos con comandos de este subtema: uno en el que un archivo quede vacío sin que lo hayas querido, otro en el que un mensaje de error aparezca en la pantalla aunque hayas usado una redirección, y otro en el que el shell diga que no puede abrir el archivo de entrada. Copiá cada comando y lo que pasó, señalá la causa, corregí la línea y mostrá que funciona. Trabajá dentro de `practica` y con archivos que hayas creado en esta consigna.

      **Para darla por resuelta:** tres pares «comando con el problema y lo que pasó» y «comando corregido y resultado», con una frase sobre la causa de cada uno.
  - tipo: explicar
    enunciado: |-
      **Explicar con ejemplos propios.** Para alguien que recién empieza, explicá con tus palabras la diferencia entre `>` y `|`, y la diferencia entre `>` y `2>`. Apoyate en dos líneas tuyas por cada diferencia, ejecutadas en tu carpeta de práctica, y decí qué se ve en la pantalla y qué queda en cada archivo.

      **Para darla por resuelta:** las cuatro líneas ejecutadas con lo que mostraron, y una explicación propia de cada diferencia. No vale copiar una definición.
  - tipo: implementar
    enunciado: |-
      **Armar una tubería que cuente.** Dentro de `practica`, creá una carpeta `consigna4` y trabajá solo ahí. Creá un archivo `registro.txt` de ocho líneas, cada una con una sola palabra de entre tres que elijas (por ejemplo, tipos de mensaje), repetidas en distinta cantidad y en desorden. Armá una línea con tuberías que muestre cuántas veces aparece cada palabra, de la más repetida a la menos repetida, y guardá ese resultado en `resumen.txt`. Antes de ejecutarla, anotá qué esperás ver.

      **Para darla por resuelta:** los comandos que usaste, en orden; el contenido de `registro.txt`; tu predicción; y el contenido de `resumen.txt`.
  - tipo: explicar
    enunciado: |-
      **Averiguar códigos de salida.** Elegí cinco comandos distintos y, para cada uno, anotá el código de salida que esperás antes de ejecutarlo. Comprobalo con `echo $?` escrito inmediatamente después. Incluí al menos un comando que no muestre nada y termine con un código distinto de cero, y una tubería en la que falle el primer comando.

      **Para darla por resuelta:** una tabla con el comando, tu predicción y el código real, y una frase sobre alguna predicción en la que te equivocaste o dudaste.
---
