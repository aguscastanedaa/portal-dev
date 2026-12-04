---
id: e0-git-commits-historial
unidad: e0-git
titulo: "Repositorio, cambios, historia y cómo deshacer"
resumen: "Creás un repositorio, registrás cambios paso a paso con git add y git commit, revisás qué cambió y la historia con git diff y git log, y deshacés errores con git restore y git commit --amend."
orden: 2
nivel: F
opcional: false
requiere:
  - e0-git-concepto-config
  - e0-terminal-archivos-comandos
  - e0-terminal-redireccion-pipes
terminos:
  - seguimiento
  - mensaje-de-commit
  - historial
  - diferencia
minutosEstimados: 100
estadoRevision: borrador
referencias:
  - id: pg-repositorio
    recurso: pro-git
    parteTipo: seccion
    parte: "Capítulo 2, «Git Basics»: sección «Getting a Git Repository», solo la parte de crear un repositorio con git init"
    parteVerificada: true
    obligatoria: true
    motivo: "Cómo convertir una carpeta en un repositorio. Esa sección también explica cómo clonar uno existente: saltá esa parte, todavía no se pide. Está en inglés."
  - id: pg-grabar
    recurso: pro-git
    parteTipo: seccion
    parte: "Capítulo 2, «Git Basics»: sección «Recording Changes to the Repository»"
    parteVerificada: true
    obligatoria: true
    motivo: "El ciclo completo: estados de los archivos, git status, git add, git diff, git commit y el formato corto de git status. Las subsecciones sobre ignorar archivos y sobre borrar o mover archivos no se piden: podés saltarlas. Está en inglés."
  - id: pg-historial
    recurso: pro-git
    parteTipo: seccion
    parte: "Capítulo 2, «Git Basics»: sección «Viewing the Commit History»"
    parteVerificada: true
    obligatoria: true
    motivo: "Las opciones de git log: -p, --stat, --oneline y -n. Habla también de formatos y filtros avanzados: leé lo que usa la presentación y el resto como curiosidad. Está en inglés."
  - id: pg-deshacer
    recurso: pro-git
    parteTipo: seccion
    parte: "Capítulo 2, «Git Basics»: sección «Undoing Things»"
    parteVerificada: true
    obligatoria: true
    motivo: "Corregir el último commit con --amend, sacar un archivo de la preparación y descartar cambios de un archivo, con sus advertencias. Muestra también git reset y git checkout, que acá no se usan. Está en inglés."
  - id: gt-tutorial
    recurso: git-gittutorial
    parteTipo: seccion
    parte: "Secciones «Importing a new project», «Making changes» y «Viewing project history»; las siguientes (ramas y colaboración) todavía no"
    parteVerificada: true
    obligatoria: true
    motivo: "La misma secuencia de este subtema explicada en la documentación oficial de Git, en un solo recorrido corto. Está en inglés."
  - id: lgb-commits
    recurso: learn-git-branching
    parteTipo: seccion
    parte: "«Introduction Sequence», primer nivel: «Introduction to Git Commits»"
    parteVerificada: true
    obligatoria: false
    motivo: "Práctica opcional dentro del navegador: simula un repositorio y no reemplaza practicar en la terminal. Exige JavaScript y está en inglés. Los niveles siguientes tratan ramas, que se ven más adelante."
consignas:
  - tipo: predecir
    enunciado: |-
      **Predecir el estado después de cada paso.** Sin ejecutar nada, anotá qué esperás ver en cada `git status -s` de esta secuencia, qué mostraría `git diff --staged` justo antes del commit y cuántas líneas tendría `git log --oneline` al final. Para ejecutarla después, creá una carpeta nueva dentro de `practica` (por ejemplo, `consigna1`) y, si tu identidad no está configurada en el nivel global, configurala solo en ese repositorio.

      ```bash
      git init
      echo uno > a.txt
      git add a.txt
      echo dos >> a.txt
      git status -s
      git diff --staged
      git commit -m "Primero"
      git status -s
      git log --oneline
      ```

      Después ejecutala paso a paso y explicá cada diferencia entre tu predicción y lo que pasó.

      **Para darla por resuelta:** las predicciones escritas antes de ejecutar, la salida real de cada comando y, por cada diferencia, una explicación de por qué Git se comportó así.
  - tipo: romper
    enunciado: |-
      **Provocar y diagnosticar tres errores.** En un repositorio nuevo dentro de `practica/consigna2`, provocá a propósito tres errores distintos: uno por intentar guardar un commit sin haber preparado nada, uno por pedir a Git el historial de un repositorio recién creado, y uno por usar un comando de Git fuera de cualquier repositorio. Para cada uno, copiá el comando y lo que mostró, señalá en el mensaje de Git qué te dice sobre la causa y escribí cómo se corrige, ejecutando la corrección.

      **Para darla por resuelta:** tres entradas con «comando, mensaje de Git, causa en una frase» y el comando corregido con su resultado.
  - tipo: explicar
    enunciado: |-
      **Explicar con un ejemplo propio.** Armá en `practica/consigna3` un repositorio con un archivo de texto y un commit. Después construí tres situaciones: un cambio sin preparar, un cambio preparado, y el mismo archivo con un cambio preparado y otro más nuevo sin preparar. En cada una corré `git diff` y `git diff --staged` y explicá con tus palabras qué muestra cada comando y por qué, usando tu propio archivo y tus propios cambios, distintos de los de la presentación.

      **Para darla por resuelta:** la salida real de los seis comandos y, por cada situación, una explicación propia de qué compara cada comando.
  - tipo: implementar
    enunciado: |-
      **Un repositorio con historia.** Creá en `practica/consigna4` un repositorio para un proyecto tuyo, a elección: una lista de tareas, apuntes de una materia, una receta. Hacé tres commits, cada uno con un solo motivo y un mensaje que lo cuente en una frase, y mirá cada cambio con `git diff` antes de prepararlo. Al final mostrá la historia de dos maneras y respondé con tus palabras qué ve cada una que la otra no.

      **Para darla por resuelta:** los tres mensajes, la salida de `git diff` previa a cada commit, el resultado de `git log --oneline` y de `git log --stat`, y tu comparación de las dos vistas.
  - tipo: implementar
    enunciado: |-
      **Equivocarse y deshacerlo.** En `practica/consigna5`, partiendo de un repositorio con al menos dos commits, provocá tres errores de los que se pueden arreglar y arreglalos con el comando adecuado para cada uno: un archivo que preparaste sin querer, un cambio en un archivo que querés descartar y un mensaje de commit mal escrito en el último commit. Antes de cada arreglo anotá cuál comando vas a usar y qué esperás que cambie; después comprobá con `git status` y `git log --oneline`. Cuidado: uno de los comandos no tiene vuelta atrás, así que probalo solo sobre cambios que hiciste en esta consigna.

      **Para darla por resuelta:** por cada error, el comando elegido, lo que esperabas, el resultado real de `git status` o `git log --oneline` y una frase que diga qué cambió y qué quedó igual.
---
