---
id: e0-terminal-shell-basico
unidad: e0-terminal
titulo: "Qué es el shell y la terminal; navegar; rutas absolutas y relativas; pedir ayuda"
resumen: "Aprendés a saber en qué carpeta estás, mirar qué hay, moverte escribiendo órdenes y pedir ayuda, sin modificar ningún archivo."
orden: 1
nivel: F
opcional: false
requiere: []
terminos:
  - interfaz-grafica
  - comando
  - ubuntu
  - wsl
  - terminal
  - shell
  - argumento
  - directorio
  - directorio-de-trabajo
  - ruta
  - directorio-raiz
  - ruta-absoluta
  - ruta-relativa
  - directorio-padre
  - directorio-personal
  - prompt
  - opcion
  - archivo-oculto
  - ayuda
  - manual
minutosEstimados: 75
estadoRevision: borrador
referencias:
  - recurso: missing-semester
    parteTipo: seccion
    parte: "Clase 1, «Course Overview + Introduction to the Shell»: secciones «What is the shell?» y «Navigating in the shell»"
    parteVerificada: true
    obligatoria: true
    motivo: "Explica qué es el shell y recorre el prompt, las rutas, cd, man y --help. Está en inglés."
  - id: tlcl-cap2
    recurso: the-linux-command-line
    parteTipo: capitulo
    parte: "Capítulo 2, «Navigation» (páginas 7 a 12 de la versión 25.12A)"
    parteVerificada: true
    obligatoria: true
    motivo: "El árbol de directorios y las rutas absolutas y relativas, paso a paso. Está en inglés."
  - id: tlcl-cap1
    recurso: the-linux-command-line
    parteTipo: capitulo
    parte: "Capítulo 1, «What Is the Shell?» (páginas 2 a 6 de la versión 25.12A)"
    parteVerificada: true
    obligatoria: false
    motivo: "Otra explicación de shell y terminal, con teclas útiles. Usa comandos que acá no se piden. Está en inglés."
consignas:
  - tipo: predecir
    enunciado: |-
      **Predecir un recorrido.** Sin ejecutar nada, anotá qué va a mostrar cada `pwd` de esta secuencia:

      ```bash
      cd /usr/share
      cd ..
      pwd
      cd ./lib
      pwd
      cd /
      cd ..
      pwd
      ```

      Después ejecutala y explicá cada diferencia entre tu predicción y la salida.

      **Para darla por resuelta:** las tres predicciones escritas antes de ejecutar, las tres salidas reales y, en particular, una explicación de lo que hizo el último `cd ..`.
  - tipo: romper
    enunciado: |-
      **Romper y diagnosticar.** Provocá a propósito dos errores distintos: uno en el que el shell diga que no encontró la orden y otro en el que diga que no existe el directorio. Copiá cada mensaje, señalá qué parte del texto indica el problema, corregí la línea y mostrá que funciona.

      **Para darla por resuelta:** dos pares «comando con error y mensaje» y «comando corregido y resultado», con una frase sobre la causa de cada uno. Causas posibles: mayúsculas, un espacio que falta o sobra, o una ruta relativa usada desde el lugar equivocado.
  - tipo: explicar
    enunciado: |-
      **Explicar lo que ves.** Escribí con tus palabras qué indica cada parte del prompt cuando estás en tu directorio personal y cuando estás en `/usr/share`. Después explicale a alguien que solo usó botones la diferencia entre la terminal y el shell.

      **Para darla por resuelta:** los dos prompts copiados, cada parte identificada (usuario, equipo, directorio y `$`) y una explicación propia que distinga la terminal del shell. No vale copiar una definición.
  - tipo: implementar
    enunciado: |-
      **Armar un recorrido propio.** Diseñá un recorrido de al menos 5 movimientos que salga de tu directorio personal, pase por la raíz y termine en un directorio que esté dentro de `/usr/share`, elegido por vos mirando con `ls`. Tiene que usar al menos una ruta absoluta, una relativa y `..`. Predecí y comprobá la posición después de cada movimiento.

      **Para darla por resuelta:** una tabla con movimiento, tipo de ruta, posición prevista y salida de `pwd`, más la línea de `ls` donde elegiste el destino.

      **Ejemplo**, con salidas reales. Mirá la forma y armá tu recorrido. Punto de partida: el directorio personal (`cd`, y `pwd` muestra `/home/estudiante`).

      | Movimiento | Tipo de ruta | Posición prevista | Salida de `pwd` |
      |---|---|---|---|
      | `cd /` | absoluta | `/` | `/` |
      | `cd usr` | relativa | `/usr` | `/usr` |
      | `cd share` | relativa | `/usr/share` | `/usr/share` |
      | `cd man` | relativa | `/usr/share/man` | `/usr/share/man` |
      | `cd ../doc` | relativa, con `..` | `/usr/share/doc` | `/usr/share/doc` |

      El destino se eligió con `ls` en `/usr/share`. Estas son las líneas donde aparecen `man` y `doc`:

      ```salida
      base-passwd      fonts                man              sudo-common
      […]
      doc              java                 publicsuffix
      ```
  - tipo: explicar
    enunciado: |-
      **Averiguar una opción.** Usando solo la ayuda de tu propio sistema (`ls --help` o `man ls`), encontrá una opción que cambie el orden o la forma en que `ls` muestra los nombres y que no sea `-a`. Anticipá qué va a cambiar, probala en `/usr` y explicá dónde la encontraste y qué hizo.

      **Para darla por resuelta:** la línea de la ayuda copiada, tu predicción, las salidas con y sin la opción y una explicación.
---
