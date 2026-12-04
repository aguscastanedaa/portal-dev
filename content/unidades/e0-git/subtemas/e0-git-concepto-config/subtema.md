---
id: e0-git-concepto-config
unidad: e0-git
titulo: "Control de versiones, Git y configuración inicial"
resumen: "Aprendés qué problema resuelve el control de versiones, qué hace distinto a Git, cómo comprobar que está instalado, cómo decirle quién sos y cómo pedir ayuda sobre sus comandos."
orden: 1
nivel: F
opcional: false
requiere:
  - e0-terminal-shell-basico
  - e0-terminal-archivos-comandos
  - e0-terminal-redireccion-pipes
terminos:
  - control-de-versiones
  - repositorio
  - git
  - instantanea
  - hash
  - commit
  - area-de-preparacion
  - nivel-de-configuracion
  - programa
  - argumento
  - manual
minutosEstimados: 90
estadoRevision: borrador
referencias:
  - id: pg-versiones
    recurso: pro-git
    parteTipo: seccion
    parte: "Capítulo 1, «Getting Started»: secciones «About Version Control» y «What is Git?»"
    parteVerificada: true
    obligatoria: true
    motivo: "El problema de las copias a mano, los sistemas locales, centralizados y distribuidos, y las ideas de Git (instantáneas, trabajo local, integridad y los tres estados). Está en inglés y no pide ninguna instalación."
  - id: pg-instalar-config
    recurso: pro-git
    parteTipo: seccion
    parte: "Capítulo 1, «Getting Started»: secciones «Installing Git» y «First-Time Git Setup»"
    parteVerificada: true
    obligatoria: true
    motivo: "La instalación en Debian y Ubuntu, los tres niveles de configuración, tu nombre y tu correo, y cómo leer los ajustes. También habla de Windows y macOS, y de elegir un editor: saltalo, acá no se pide. Está en inglés."
  - id: pg-ayuda
    recurso: pro-git
    parteTipo: seccion
    parte: "Capítulo 1, «Getting Started»: sección «Getting Help»"
    parteVerificada: true
    obligatoria: true
    motivo: "Las tres formas equivalentes de abrir el manual de un subcomando y la ayuda corta con -h. Es una sección muy corta. Está en inglés."
consignas:
  - tipo: predecir
    enunciado: |-
      **Predecir resultados y códigos de salida.** Sin ejecutar nada, anotá qué esperás ver en la pantalla y qué número esperás de `echo $?` inmediatamente después de cada uno de estos cinco comandos. Para ejecutarlos después, trabajá en una carpeta nueva dentro de `practica` (por ejemplo, `consigna1`).

      ```bash
      git --version
      git config --get user.nombre
      git confg
      git help noexiste
      git config --local user.name Estudiante
      ```

      Después ejecutalos uno por uno, con `echo $?` a continuación, y explicá cada diferencia entre tu predicción y lo que pasó. En tu máquina la identidad puede estar ya configurada: tenelo en cuenta al explicar.

      **Para darla por resuelta:** las cinco predicciones escritas antes de ejecutar, lo que mostró cada comando y su código real, y una explicación de cada diferencia, o de por qué no hubo ninguna.
  - tipo: romper
    enunciado: |-
      **Provocar y diagnosticar tres errores.** Dentro de `practica/consigna2`, provocá a propósito tres errores distintos al usar Git: uno por escribir mal el nombre de un subcomando, uno por pedir algo que solo funciona dentro de un repositorio, y uno por pedir ayuda sobre algo que no existe. Para cada uno, copiá el comando y lo que mostró, anotá el código de salida, señalá la causa y escribí cómo corregirlo. No hace falta que ninguno cambie nada de tu configuración.

      **Para darla por resuelta:** tres entradas con «comando, lo que mostró y su código de salida», una frase con la causa y el comando corregido, ejecutado con su resultado.
  - tipo: explicar
    enunciado: |-
      **Explicar con tus palabras.** Imaginá que le explicás a un compañero que nunca usó Git por qué no alcanza con guardar copias de un trabajo con nombres como `informe-v2.txt`. Armá en `practica/consigna3` una carpeta con cuatro copias con nombres de ese estilo, mostrala con `ls`, y apoyate en ella para explicar tres cosas con tus palabras: qué información no podés recuperar con ese método, qué cambia en un sistema de control de versiones y qué cambia más si es distribuido. Usá un ejemplo propio para cada una, distinto del de la presentación.

      **Para darla por resuelta:** la carpeta creada y su `ls`, y una explicación propia de cada una de las tres cosas. No vale copiar una definición.
  - tipo: implementar
    enunciado: |-
      **Configurar tu identidad y comprobarla.** Esta consigna cambia la configuración real de Git de tu Ubuntu, y es justamente lo que este subtema pide. Primero anotá lo que `git config --get user.name` y `git config --get user.email` muestran ahora. Después configurá, en el nivel global, el nombre y el correo con los que querés firmar tu trabajo. Por último comprobá cómo quedó: leé los dos valores y mostrá la lista de ajustes con su origen.

      **Para darla por resuelta:** el estado antes (lo que mostraron los dos comandos), los dos comandos de configuración que escribiste, las lecturas posteriores, la lista de ajustes con el origen de cada uno, y una frase que diga en qué archivo quedó guardada tu identidad, según lo que mostró el origen.
  - tipo: explicar
    enunciado: |-
      **Usar la ayuda para entender subcomandos nuevos.** Mirá la lista de subcomandos que muestra `git` sin argumentos y elegí tres que no se vieron en este subtema. Para cada uno, usá la ayuda corta (`-h`) y, si hace falta, el manual, y escribí con tus palabras qué hace según la ayuda, sin ejecutar el subcomando en sí. Marcá una opción de cada uno que no entendés y buscala en el manual.

      **Para darla por resuelta:** los tres subcomandos, lo que mostró la ayuda corta de cada uno (solo las primeras líneas), tu explicación de qué hace, y la opción que marcaste con lo que encontraste o tu duda.
---
