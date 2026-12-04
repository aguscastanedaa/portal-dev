---
id: e0-terminal-permisos-procesos
unidad: e0-terminal
titulo: "Permisos y procesos: quién puede hacer qué y cómo controlar lo que está corriendo"
resumen: "Aprendés a leer y cambiar los permisos de tus archivos y carpetas, a distinguir un programa en marcha de un archivo, y a pausarlo, reanudarlo o terminarlo con el teclado y con señales."
orden: 4
nivel: F
opcional: false
requiere:
  - e0-terminal-archivos-comandos
  - e0-terminal-redireccion-pipes
terminos:
  - usuario
  - grupo
  - propietario
  - permisos
  - administrador
  - proceso
  - pid
  - segundo-plano
  - trabajo
  - senal
minutosEstimados: 100
estadoRevision: borrador
referencias:
  - id: tlcl-permisos
    recurso: the-linux-command-line
    parteTipo: capitulo
    parte: "Capítulo 9, «Permissions»: desde «Users, Group Members, and Everybody Else» hasta «What the Heck is Octal?» (páginas 94 a 100 de la versión 25.12A)"
    parteVerificada: true
    obligatoria: true
    motivo: "Los tres bloques de permisos, qué significan `r`, `w` y `x` en archivos y en carpetas, `chmod` en forma simbólica y octal. El resto del capítulo trata `umask`, permisos especiales, `su`, `chown` y `chgrp`, que acá no se piden. Está en inglés."
  - id: tlcl-procesos
    recurso: the-linux-command-line
    parteTipo: capitulo
    parte: "Capítulo 10, «Processes»: «How a Process Works», «Viewing Processes» (hasta antes de «Viewing Processes Dynamically with top») y desde «Controlling Processes» hasta «Sending Signals to Processes with kill», sin «Changing Process Priority» (páginas 113 a 116 y 119 a 127 de la versión 25.12A)"
    parteVerificada: true
    obligatoria: true
    motivo: "Qué es un proceso, `ps`, interrumpir con Ctrl-C, segundo plano, `jobs`, `bg`, `fg`, pausar con Ctrl-Z y mandar señales con `kill`. Los ejemplos usan programas gráficos (`xlogo`) que acá no se usan; en la terminal alcanza con `sleep`. Está en inglés."
  - id: ms-senales
    recurso: missing-semester
    parteTipo: seccion
    parte: "Clase 2, «Command-line Environment»: sección «Signals» (`#signals`), los párrafos sobre Ctrl-C, `SIGTERM`, Ctrl-Z, `jobs`, `fg`, `bg` y `&`"
    parteVerificada: true
    obligatoria: false
    motivo: "Otra explicación breve de las señales y del control de trabajos, con una sesión de ejemplo. La sección sigue con `nohup`, `disown`, un programa en Python y `trap`, que acá no se piden. Está en inglés."
  - id: ms-permisos
    recurso: missing-semester
    parteTipo: seccion
    parte: "Clase 1, «Course Overview + Introduction to the Shell»: sección «Exercises», los ejercicios 2 (qué significan los diez primeros caracteres de `ls -l`) y 9 (qué pasa al ejecutar un archivo antes y después de `chmod +x`)"
    parteVerificada: true
    obligatoria: false
    motivo: "Dos ejercicios cortos sobre lo mismo que este subtema. El ejercicio 9 usa el script del ejercicio 8, que se trata en el subtema siguiente: podés probarlo con un archivo propio con un `echo`. Está en inglés."
consignas:
  - tipo: predecir
    enunciado: |-
      **Predecir permisos.** Sin ejecutar nada, anotá qué va a mostrar cada `ls -l` y cada `cat` de esta secuencia, y el valor que muestra `echo $?`. Para ejecutarla después, creá una carpeta nueva dentro de `practica` (por ejemplo, `consigna1`) y trabajá ahí.

      ```bash
      echo hola > a.txt
      chmod 640 a.txt
      ls -l a.txt
      chmod g-r a.txt
      chmod o+w a.txt
      ls -l a.txt
      chmod u-r a.txt
      cat a.txt
      echo $?
      chmod 400 a.txt
      ls -l a.txt
      ```

      Después ejecutala y explicá cada diferencia entre tu predicción y lo que apareció. Al terminar, devolvele al archivo el permiso de escritura del propietario para poder borrarlo sin problemas.

      **Para darla por resuelta:** las predicciones escritas antes de ejecutar, las salidas reales y una explicación de cada diferencia, o de por qué no hubo ninguna.
  - tipo: romper
    enunciado: |-
      Provocá a propósito tres problemas distintos con comandos de este subtema: uno en el que el shell se niegue a ejecutar un archivo que creaste, otro en el que no puedas leer un archivo que está dentro de una carpeta tuya aunque el archivo exista, y otro en el que `kill` te diga que el trabajo no existe. Copiá cada comando y lo que pasó, señalá la causa, corregí la línea y mostrá que funciona. Trabajá dentro de `practica`, con archivos y carpetas que hayas creado en esta consigna, y usá `kill` solo con el número de un `sleep` que hayas iniciado vos.

      **Para darla por resuelta:** tres pares «comando con el problema y lo que pasó» y «comando corregido y resultado», con una frase sobre la causa de cada uno, y la comprobación de que no quedó ningún trabajo tuyo corriendo.
  - tipo: explicar
    enunciado: |-
      **Explicar con ejemplos propios.** Para alguien que recién empieza, explicá con tus palabras dos diferencias: qué significa la `x` en un archivo y qué significa en una carpeta, y qué diferencia hay entre el número de un trabajo y el PID de un proceso. Apoyate en comandos tuyos, ejecutados en tu carpeta de práctica, y decí qué muestran.

      **Para darla por resuelta:** los comandos ejecutados con lo que mostraron, y una explicación propia de cada diferencia. No vale copiar una definición.
  - tipo: implementar
    enunciado: |-
      **Controlar un trabajo de punta a punta.** Dentro de `practica`, creá una carpeta `consigna4` y trabajá solo ahí. Creá un archivo `pausa.sh` cuyo único contenido sea una espera de 90 segundos. Dale permisos, con la notación octal, para que el propietario pueda leerlo, escribirlo y ejecutarlo, y para que el grupo y los demás solo puedan leerlo. Ejecutalo en segundo plano, mostrá que figura como trabajo, pausalo con una señal, comprobá que quedó detenido, reanudalo y terminalo, siempre por el número del trabajo.

      **Para darla por resuelta:** los comandos en orden, con el resultado de `ls -l pausa.sh` y de cada `jobs`, y una frase que explique por qué usaste el número que usaste para elegir los permisos.
  - tipo: predecir
    enunciado: |-
      **Predecir una lista de trabajos.** Sin ejecutar nada, anotá qué va a mostrar cada `jobs` de esta secuencia, con el número y el estado de cada trabajo. Después ejecutala en una terminal nueva y compará.

      ```bash
      sleep 100 &
      sleep 200 &
      jobs
      kill %1
      jobs
      kill %2
      jobs
      ```

      **Para darla por resuelta:** las predicciones por escrito antes de ejecutar, las tres salidas de `jobs` reales y una explicación de cada diferencia, o de por qué no hubo ninguna. Los dos `sleep` los terminás vos con `kill`: no dejes ninguno corriendo.
---
