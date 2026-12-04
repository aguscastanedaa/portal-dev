---
# Listado orientativo: se ajusta al armar el contenido.
id: e0-git
etapa: e0
titulo: "Git y flujos de trabajo"
orden: 2
contenido: planificada
estadoRevision: borrador
# Plan de subtemas (docs/referencia/e0-subtemas.md). Los títulos de los subtemas que todavía no están escritos son PROVISORIOS:
# salen de la columna «Subtema» de esa tabla y se reemplazan al escribirlos.
subtemasPlan:
  - id: e0-git-concepto-config
    titulo: "Qué es el control de versiones y qué es Git; instalación y configuración inicial"
    alcance: "Qué es el control de versiones y qué es Git; instalación y configuración inicial. Lectura propuesta: Pro Git, cap. 1."
    nivel: F
    minutos: 60
    requiere: [e0-terminal-shell-basico]
  - id: e0-git-commits-historial
    titulo: "Crear un repositorio, registrar cambios, ver el historial, deshacer"
    alcance: "Crear un repositorio, registrar cambios, ver el historial y deshacer. Lectura propuesta: Pro Git, cap. 2."
    nivel: F
    minutos: 90
    requiere: [e0-git-concepto-config, e0-terminal-archivos-comandos]
  - id: e0-git-ramas-merge
    titulo: "Ramas, fusión y resolución de conflictos"
    alcance: "Ramas, fusión y resolución de conflictos. Lectura propuesta: Pro Git, cap. 3."
    nivel: F
    minutos: 90
    requiere: [e0-git-commits-historial]
  - id: e0-git-remotos
    titulo: "Repositorios remotos, ramas remotas, flujo de trabajo con otras personas"
    alcance: "Repositorios remotos, ramas remotas y flujo de trabajo con otras personas. Lectura propuesta: Pro Git, cap. 3 (ramas remotas) y cap. 5."
    nivel: F
    minutos: 90
    requiere: [e0-git-ramas-merge]
---
