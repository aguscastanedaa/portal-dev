---
id: e0-git-remotos
unidad: e0-git
titulo: "Repositorios remotos"
resumen: "Armás un repositorio compartido y una copia con git clone, mandás y traés cambios con git push, git fetch y git pull, resolvés un envío rechazado, y creás con ssh-keygen un par de claves para entender cómo un servicio como GitHub te reconoce."
orden: 4
nivel: F
opcional: false
requiere:
  - e0-git-ramas-merge
terminos:
  - repositorio-remoto
  - repositorio-desnudo
  - clon
  - origin
  - rama-remota
  - autenticacion
  - ssh
  - par-de-claves
  - clave-privada
  - clave-publica
minutosEstimados: 100
estadoRevision: borrador
referencias:
  - id: pg-remotos
    recurso: pro-git
    parteTipo: seccion
    parte: "Capítulo 2, «Git Basics»: sección «Working with Remotes»"
    parteVerificada: true
    obligatoria: true
    motivo: "Ver los remotos, clonar, traer con fetch y pull, enviar con push y por qué un envío se rechaza. También muestra git remote add (que se usa para conectar un repositorio que ya existe), rename y remove (que acá no se usan). Está en inglés."
  - id: pg-ramas-remotas
    recurso: pro-git
    parteTipo: seccion
    parte: "Capítulo 3, «Git Branching»: sección «Remote Branches», subsecciones «Pushing» y «Tracking Branches» y «Pulling»"
    parteVerificada: true
    obligatoria: true
    motivo: "Qué son las ramas remotas como origin/main, cómo se mueven con fetch, y cómo se envía una rama nueva. La subsección «Deleting Remote Branches» no se pide. Está en inglés."
  - id: pg-contribuir
    recurso: pro-git
    parteTipo: seccion
    parte: "Capítulo 5, «Distributed Git»: sección «Contributing to a Project», solo la parte «Private Small Team»"
    parteVerificada: true
    obligatoria: true
    motivo: "El mismo caso de dos personas que trabajan sobre un remoto compartido, con el envío rechazado y cómo se resuelve. Las partes sobre equipos grandes, copias públicas y correo no se piden. Está en inglés."
  - id: gh-ssh-generar
    recurso: github-docs-ssh
    parteTipo: seccion
    parte: "Página «Generating a new SSH key and adding it to the ssh-agent»: secciones «About SSH key passphrases» y «Generating a new SSH key»"
    parteVerificada: true
    obligatoria: true
    motivo: "Cómo crea GitHub la clave con ssh-keygen y por qué conviene una frase de contraseña. Sus ejemplos usan la carpeta .ssh de tu usuario y ssh-agent: en las consignas de este curso no se tocan; leela como referencia. Está en inglés."
  - id: gh-ssh-agregar
    recurso: github-docs-ssh
    parteTipo: seccion
    parte: "Página «Adding a new SSH key to your GitHub account»"
    parteVerificada: true
    obligatoria: false
    motivo: "Los pasos en la web de GitHub para cargar la clave pública. Hace falta una cuenta para practicarlos, por eso es opcional y no se probó. Está en inglés."
  - id: ssh-keygen-man
    recurso: openssh-ssh-keygen
    parteTipo: seccion
    parte: "Página de manual ssh-keygen(1): descripción general, opciones -t, -f, -C y -N, y la sección FILES"
    parteVerificada: true
    obligatoria: false
    motivo: "Referencia exacta de las opciones que usa la presentación y de qué dice sobre el archivo .pub y la frase de contraseña. Es un manual, no un tutorial. Está en inglés."
consignas:
  - tipo: predecir
    enunciado: |-
      **Predecir una secuencia de envíos.** Sin ejecutar nada, anotá qué esperás de cada `git push` de esta secuencia (si se acepta o se rechaza), qué dirá `git status` en `ana` después del `git fetch` y qué commits mostrará `git log --oneline --all`. Para ejecutarla después, creá una carpeta nueva dentro de `practica` (por ejemplo, `consigna1`) y, en cada copia, configurá una identidad distinta solo en ese repositorio con `git config user.name` y `git config user.email`.

      ```bash
      git init --bare -b main remoto.git
      git clone remoto.git ana
      cd ana
      echo uno > a.txt
      git add a.txt
      git commit -m "Uno"
      git push -u origin main
      cd ..
      git clone remoto.git beto
      cd beto
      echo dos > b.txt
      git add b.txt
      git commit -m "Dos"
      git push
      cd ../ana
      echo tres > c.txt
      git add c.txt
      git commit -m "Tres"
      git push
      git fetch
      git status
      git log --oneline --all
      ```

      Después ejecutala paso a paso y explicá cada diferencia entre tu predicción y lo que pasó.

      **Para darla por resuelta:** las predicciones escritas antes de ejecutar, la salida real de cada `git push`, del `git status` y del `git log`, y, por cada diferencia, una explicación de por qué Git se comportó así.
  - tipo: romper
    enunciado: |-
      **Provocar y diagnosticar tres errores.** Con un remoto desnudo y dos copias creadas por vos dentro de `practica/consigna2`, provocá a propósito tres errores distintos: un envío rechazado porque la otra copia se adelantó, un `git pull` que se detiene porque las dos historias avanzaron por separado, y un `git clone` de una dirección que no existe. Para cada uno, copiá el comando y lo que mostró Git, señalá en el mensaje qué te dice sobre la causa y escribí cómo se corrige, ejecutando la corrección. No uses ninguna opción que fuerce el envío.

      **Para darla por resuelta:** tres entradas con «comando, mensaje de Git, causa en una frase» y el comando que lo corrige con su resultado.
  - tipo: explicar
    enunciado: |-
      **Explicar fetch y pull con un ejemplo propio.** En `practica/consigna3`, armá un remoto desnudo y dos copias. Hacé que una copia mande un cambio a un archivo de texto tuyo, distinto del de la presentación, y en la otra mirá `git log --oneline --all` antes y después de `git fetch`, y mirá `git status`. Después hacé `git pull` y volvé a mirar. Explicá con tus palabras qué cambió en cada paso, qué es `origin/main` y por qué `git fetch` no modifica tus archivos.

      **Para darla por resuelta:** la salida de los cuatro comandos de revisión y una explicación propia de qué hace cada uno y qué pasa con `origin/main` y con `main`.
  - tipo: implementar
    enunciado: |-
      **Un ciclo de trabajo entre dos personas.** En `practica/consigna4`, simulá a dos personas con un remoto desnudo y dos copias, con identidades distintas. Una crea el proyecto y lo manda. La otra lo clona, agrega un archivo propio y lo manda. La primera, sin haber traído nada, agrega otro archivo y lo manda: tiene que ser rechazado. Resolvé el rechazo con `git fetch`, `git merge` y `git push`, y hacé que la otra copia quede igual con `git pull`. Al final las dos copias tienen que mostrar la misma historia.

      **Para darla por resuelta:** la salida del envío rechazado, de la integración y del último `git push`, y el dibujo de `git log --oneline --graph --all` de las dos copias, iguales.
  - tipo: implementar
    enunciado: |-
      **Un par de claves de práctica.** En `practica/consigna5`, creá una carpeta `claves` y generá adentro un par de claves con `ssh-keygen`, eligiendo el tipo, el archivo con `-f`, un comentario con `-C` y, solo para esta práctica, sin frase de contraseña. Mostrá los permisos de los dos archivos con `ls -l`, mostrá el contenido del archivo que se puede compartir, y volvé a pedir la misma clave para ver qué hace `ssh-keygen` cuando el archivo ya existe (respondé que no). Explicá qué archivo subirías a un servicio, cuál no mostrarías nunca y por qué una clave real merece una frase de contraseña. Por último, borrá solo los dos archivos que creaste. No uses la carpeta `.ssh` de tu usuario, no uses `ssh-add` ni `ssh-agent`, y no muestres el contenido del archivo privado.

      **Para darla por resuelta:** la salida de `ls -l`, el contenido del archivo compartible, la pregunta de `ssh-keygen` ante el archivo repetido, tu explicación de las tres preguntas y el listado vacío de la carpeta al final.
---
