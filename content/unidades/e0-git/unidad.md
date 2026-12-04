---
# Listado orientativo: se ajusta al armar el contenido.
id: e0-git
etapa: e0
titulo: "Git y flujos de trabajo"
orden: 2
contenido: planificada
estadoRevision: borrador
# Plan de subtemas (docs/referencia/e0-subtemas.md). Los títulos y alcances de los subtemas todavía no escritos son PROVISORIOS:
# usan solo palabras de la tabla de ese documento y se reemplazan al escribirlos. «lectura» es la lectura prevista de su tabla de referencias.
subtemasPlan:
  - id: e0-git-concepto-config
    titulo: "Qué es Git y configuración inicial"
    alcance: "Qué es el control de versiones y qué es Git; instalación y configuración inicial."
    lectura: "Pro Git, cap. 1."
    nivel: F
    minutos: 60
    requiere: [e0-terminal-shell-basico]
  - id: e0-git-commits-historial
    titulo: "Commits e historial"
    alcance: "Crear un repositorio, registrar cambios, ver el historial, deshacer."
    lectura: "Pro Git, cap. 2."
    nivel: F
    minutos: 90
    requiere: [e0-git-concepto-config, e0-terminal-archivos-comandos]
  - id: e0-git-ramas-merge
    titulo: "Ramas y fusión"
    alcance: "Ramas, fusión y resolución de conflictos."
    lectura: "Pro Git, cap. 3."
    nivel: F
    minutos: 90
    requiere: [e0-git-commits-historial]
  - id: e0-git-remotos
    titulo: "Repositorios remotos"
    alcance: "Ramas remotas y flujo de trabajo con otras personas."
    lectura: "Pro Git, cap. 3 (ramas remotas) y cap. 5."
    nivel: F
    minutos: 90
    requiere: [e0-git-ramas-merge]
---
