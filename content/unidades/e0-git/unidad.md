---
# Listado orientativo: se ajusta al armar el contenido.
id: e0-git
etapa: e0
titulo: "Git y flujos de trabajo"
orden: 2
contenido: parcial
estadoRevision: borrador
# Plan de subtemas (docs/referencia/e0-subtemas.md). Los títulos y alcances de los subtemas todavía no escritos son PROVISORIOS:
# usan solo palabras de la tabla de ese documento y se reemplazan al escribirlos. «lectura» es la lectura prevista de su tabla de referencias.
subtemasPlan:
  - id: e0-git-concepto-config
    titulo: "Control de versiones, Git y configuración inicial"
    alcance: "Qué es el control de versiones y qué es Git; instalación y configuración inicial."
    nivel: F
    minutos: 90
    requiere: [e0-terminal-shell-basico, e0-terminal-archivos-comandos, e0-terminal-redireccion-pipes]
  - id: e0-git-commits-historial
    titulo: "Repositorio, cambios, historia y cómo deshacer"
    alcance: "Crear un repositorio, registrar cambios, ver el historial, deshacer."
    nivel: F
    minutos: 100
    requiere: [e0-git-concepto-config, e0-terminal-archivos-comandos, e0-terminal-redireccion-pipes]
  - id: e0-git-ramas-merge
    titulo: "Ramas y fusión"
    alcance: "Qué es una rama, crear y cambiar de rama, fusionar (avance rápido y commit de fusión), resolver conflictos y abortar una fusión."
    lectura: "Pro Git, cap. 3."
    nivel: F
    minutos: 100
    requiere: [e0-git-commits-historial]
  - id: e0-git-remotos
    titulo: "Repositorios remotos"
    alcance: "Repositorios remotos, ramas remotas y flujo de trabajo con otras personas; SSH mínimo: par de claves (pública y privada) y autenticarse en GitHub."
    lectura: "Pro Git, cap. 3 (ramas remotas) y cap. 5."
    nivel: F
    minutos: 90
    requiere: [e0-git-ramas-merge]
---

Qué problema resuelve el control de versiones, cómo registra Git tu trabajo y cómo ramificar, fusionar y compartir cambios con otras personas.
