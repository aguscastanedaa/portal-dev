---
# Listado orientativo: se ajusta al armar el contenido.
id: e0-terminal
etapa: e0
titulo: "Terminal y Linux"
orden: 1
contenido: parcial
estadoRevision: borrador
# Plan de subtemas (docs/referencia/e0-subtemas.md). Los títulos y alcances de los subtemas todavía no escritos son PROVISORIOS:
# usan solo palabras de la tabla de ese documento y se reemplazan al escribirlos. «lectura» es la lectura prevista de su tabla de referencias.
subtemasPlan:
  - id: e0-terminal-shell-basico
    titulo: "La terminal y el shell: navegar y pedir ayuda"
    alcance: "Qué es el shell y la terminal; navegar; rutas absolutas y relativas; pedir ayuda."
    nivel: F
    minutos: 100
    requiere: []
  - id: e0-terminal-archivos-comandos
    titulo: "Archivos y comandos: explorar, crear, mover, borrar y encontrar programas"
    alcance: "Explorar el sistema, crear, mover y borrar archivos, y cómo el shell encuentra programas (PATH)."
    nivel: F
    minutos: 100
    requiere: [e0-terminal-shell-basico]
  - id: e0-terminal-redireccion-pipes
    titulo: "Redirección y tuberías: guardar y combinar la salida de los comandos"
    alcance: "stdin, stdout y stderr; redirección; tuberías; códigos de salida."
    nivel: F
    minutos: 100
    requiere: [e0-terminal-archivos-comandos]
  - id: e0-terminal-permisos-procesos
    titulo: "Permisos y procesos: quién puede hacer qué y cómo controlar lo que está corriendo"
    alcance: "Permisos de archivos y carpetas (ls -l, chmod); qué es un proceso; interrumpir, pausar y terminar con el teclado y con señales."
    nivel: F
    minutos: 100
    requiere: [e0-terminal-archivos-comandos, e0-terminal-redireccion-pipes]
  - id: e0-terminal-entorno-scripts
    titulo: "Variables de entorno y scripts"
    alcance: "Variables de entorno; primer script de shell, condicionales y bucles."
    lectura: "The Linux Command Line, cap. 11, 24, 27 y 33; Missing Semester, clase 1 (el lenguaje del shell) y clase 2."
    nivel: F
    minutos: 90
    requiere: [e0-terminal-redireccion-pipes, e0-terminal-permisos-procesos]
---

Cómo funciona el shell, cómo se navega y se manipula el sistema de archivos, cómo se combinan programas y cómo se automatiza una tarea con un script.
