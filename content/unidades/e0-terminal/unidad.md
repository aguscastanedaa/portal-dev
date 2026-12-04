---
# Unidad completa: sus cinco subtemas están escritos.
id: e0-terminal
etapa: e0
titulo: "Terminal y Linux"
orden: 1
contenido: escrita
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
  - archivo
  - programa
  - archivo-de-texto
  - comodin
  - comando-interno
  - path
  - salida-estandar
  - error-estandar
  - redireccion
  - entrada-estandar
  - tuberia
  - filtro
  - codigo-de-salida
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
  - variable
  - variable-de-entorno
  - script
  - shebang
  - condicional
  - bucle
estadoRevision: borrador
# Plan de subtemas (docs/referencia/e0-subtemas.md). Los cinco están escritos: los títulos y alcances son los reales.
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
    titulo: "Variables de entorno y scripts: guardar valores y automatizar comandos"
    alcance: "Variables y variables de entorno; primer script de shell, con argumentos, condicionales (if) y bucles (for)."
    nivel: F
    minutos: 90
    requiere: [e0-terminal-redireccion-pipes, e0-terminal-permisos-procesos]
---

Cómo funciona el shell, cómo se navega y se manipula el sistema de archivos, cómo se combinan programas y cómo se automatiza una tarea con un script.
