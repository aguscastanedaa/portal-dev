---
id: e0-git-ramas-merge
unidad: e0-git
titulo: "Ramas y fusión"
resumen: "Creás versiones paralelas de un proyecto con git branch y git switch, las juntás con git merge (avance rápido o commit de fusión), resolvés un conflicto leyendo los marcadores y cancelás una fusión con git merge --abort."
orden: 3
nivel: F
opcional: false
requiere:
  - e0-git-commits-historial
terminos:
  - rama
  - head
  - fusion
  - avance-rapido
  - commit-de-fusion
  - conflicto
  - marcadores-de-conflicto
minutosEstimados: 100
estadoRevision: borrador
referencias:
  - id: pg-ramas
    recurso: pro-git
    parteTipo: seccion
    parte: "Capítulo 3, «Git Branching»: sección «Branches in a Nutshell» (con «Creating a New Branch» y «Switching Branches»)"
    parteVerificada: true
    obligatoria: true
    motivo: "Qué es una rama, cómo se crea y cómo se cambia de una a otra, con el dibujo de los commits y de HEAD. Usa git checkout donde la presentación usa git switch, y también muestra git switch. Está en inglés."
  - id: pg-fusion
    recurso: pro-git
    parteTipo: seccion
    parte: "Capítulo 3, «Git Branching»: sección «Basic Branching and Merging» (con «Basic Branching», «Basic Merging» y «Basic Merge Conflicts»)"
    parteVerificada: true
    obligatoria: true
    motivo: "El recorrido completo de crear una rama, fusionarla (avance rápido y commit de fusión), borrarla y resolver un conflicto leyendo los marcadores. Menciona git mergetool, que acá no se usa. Está en inglés."
  - id: pg-gestion
    recurso: pro-git
    parteTipo: seccion
    parte: "Capítulo 3, «Git Branching»: sección «Branch Management», hasta «Changing a branch name» inclusive"
    parteVerificada: true
    obligatoria: true
    motivo: "Listar ramas y ver cuáles ya están fusionadas con git branch --merged, borrar con -d y renombrar. También nombra git branch -D y comandos de ramas remotas: saltá esas partes, todavía no se piden. Está en inglés."
consignas:
  - tipo: predecir
    enunciado: |-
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
  - tipo: romper
    enunciado: |-
      **Provocar y diagnosticar tres errores.** En un repositorio nuevo dentro de `practica/consigna2`, con al menos un commit en `main`, provocá a propósito tres errores distintos: uno al intentar borrar con `git branch -d` una rama que tiene un commit que `main` no tiene, uno al cambiar de rama con un cambio sin guardar en un archivo que es distinto en las dos ramas, y uno al intentar guardar un commit en medio de una fusión con conflicto. Para cada uno, copiá el comando y lo que mostró Git, señalá en el mensaje qué te dice sobre la causa y escribí cómo se corrige, ejecutando la corrección. En ninguno uses la opción que borra sin preguntar.

      **Para darla por resuelta:** tres entradas con «comando, mensaje de Git, causa en una frase» y el comando que lo corrige con su resultado.
  - tipo: explicar
    enunciado: |-
      **Explicar un conflicto propio.** En `practica/consigna3`, armá un archivo de tres líneas con un texto tuyo, distinto del de la presentación. Creá una rama que cambie solo la segunda línea y, en `main`, cambiá esa misma línea de otra manera. Fusioná la rama, mostrá el archivo con `cat` y explicá, línea por línea, qué significan los tres marcadores y qué texto de cada versión queda entre ellos. Después resolvelo dejando una mezcla de las dos versiones, cerrá la fusión y explicá con tus palabras por qué Git no pudo resolverlo solo.

      **Para darla por resuelta:** la salida de `cat` con los marcadores, tu explicación de cada línea, el archivo ya resuelto y el dibujo de `git log --oneline --graph`.
  - tipo: implementar
    enunciado: |-
      **Un proyecto con dos versiones paralelas.** Creá en `practica/consigna4` un repositorio para algo tuyo: una lista de compras, apuntes, una receta. Con un primer commit en `main`, hacé dos ramas que salgan de ahí, cada una con un commit que agregue un archivo distinto. Fusioná las dos en `main`, una después de la otra, y fijate en cuál de las dos fusiones aparece `Fast-forward` y en cuál un commit de fusión. Al final mostrá el dibujo de la historia, borrá las dos ramas ya fusionadas y comprobá cuáles quedan.

      **Para darla por resuelta:** la salida de las dos fusiones, el dibujo de `git log --oneline --graph --all`, la salida de `git branch --merged` antes de borrar y de `git branch` después, y una explicación de por qué una fusión fue avance rápido y la otra no.
  - tipo: implementar
    enunciado: |-
      **Abortar y después resolver.** En `practica/consigna5`, creá un archivo con una sola línea y un commit. Hacé que una rama y `main` cambien esa línea de maneras distintas, y fusioná: tiene que haber conflicto. Primero cancelá la fusión y comprobá con `git status` y `cat` que todo volvió a como estaba antes de fusionar. Después repetí la fusión y esta vez resolvela quedándote con el texto de la rama y no con el de `main`. Cerrá la fusión y mostrá la historia.

      **Para darla por resuelta:** la salida de `git status` y de `cat` después de abortar, la de `cat` después de resolver, el dibujo de `git log --oneline --graph` y una frase que diga qué se perdió y qué se conservó en cada uno de los dos caminos.
---
