# E0 — Herramientas base: lista de subtemas
**Versión 0.1 (borrador para revisar). Semana 1: ~15 horas**

> **[Propuesta]** = hipótesis mía a validar. Las referencias marcan qué verifiqué: ✔ visto en la fuente el 2026-11-28, ✱ solo el título, no el contenido.

---

## 1. Objetivo y alcance
Que puedas trabajar con soltura en una terminal, entender qué pasa cuando ejecutás un comando y usar Git para registrar, ramificar y compartir tu trabajo. Es la base de todo lo que sigue: HTTP, bases de datos y backend se practican desde una terminal y con Git.

**Fuera de E0 por ahora [Propuesta]:** editor de texto en la terminal (Vim), SSH y tmux, depuración, empaquetado. Se evalúan en etapas posteriores o como complemento opcional.

**Entorno:** Windows con Debian en doble arranque, y también WSL o una máquina virtual como alternativas. La fuente principal advierte que en Windows se necesita WSL o una máquina virtual para seguir sus ejemplos ✔. **[Pendiente]** elegir **un** entorno para todo el recorrido. Si es WSL, los archivos de trabajo van dentro del sistema de archivos de Linux y no en `/mnt/c`: Microsoft recomienda eso para mejor rendimiento y avisa que Windows no distingue mayúsculas de minúsculas en nombres de archivo y Linux sí ✔.

## 2. Distribución de las ~15 horas **[Propuesta]**
| Concepto | Horas |
|---|---|
| 9 subtemas núcleo (≈75 min cada uno) | ~11 |
| Prueba de etapa sin IA | ~2 |
| Repaso y colchón | ~2 |

## 3. Unidad `e0-terminal` — Terminal y Linux
**Descripción:** cómo funciona el shell, cómo se navega y se manipula el sistema de archivos, cómo se combinan programas y cómo se automatiza una tarea con un script.

| # | Id | Subtema | Nivel | Requiere | Min |
|---|---|---|---|---|---|
| 1 | `e0-terminal-shell-basico` | Qué es el shell y la terminal; navegar; rutas absolutas y relativas; pedir ayuda | F | — | 75 |
| 2 | `e0-terminal-archivos-comandos` | Explorar el sistema, crear/mover/borrar archivos, cómo el shell encuentra programas (`PATH`) | F | 1 | 75 |
| 3 | `e0-terminal-redireccion-pipes` | stdin, stdout y stderr; redirección; tuberías; códigos de salida | F | 2 | 75 |
| 4 | `e0-terminal-permisos-procesos` | Permisos de archivos; qué es un proceso; señales y trabajos | F | 2 | 75 |
| 5 | `e0-terminal-entorno-scripts` | Variables de entorno; primer script de shell, condicionales y bucles | F | 3, 4 | 90 |

### Referencias por subtema
| Subtema | Missing Semester 2026 | The Linux Command Line |
|---|---|---|
| 1 | ✔ Clase 1: "What is the shell?", "Navigating in the shell" | ✔ Cap. 1 *What Is the Shell?*, cap. 2 *Navigation* |
| 2 | ✔ Clase 1: "What is available in the shell?" | ✔ Cap. 3 *Exploring the System*, cap. 4 *Manipulating Files and Directories*, cap. 5 *Working with Commands* |
| 3 | ✔ Clase 1: "The shell language (bash)" (pipes y redirects) | ✔ Cap. 6 *Redirection* |
| 4 | ✔ Clase 1, ejercicios 2 y 9 (permisos) | ✔ Cap. 9 *Permissions*, cap. 10 *Processes* |
| 5 | ✔ Clase 1: "The shell language (bash)" (shebang, `set -euo pipefail`, condicionales, bucles) · ✱ Clase 2 *Command-line Environment* | ✔ Cap. 11 *The Environment*, cap. 24 *Writing Your First Script*, cap. 27 *Flow Control: Branching with if*, cap. 33 *Flow Control: Looping with for* |

**Nota:** de la clase 2 de 2026 solo verifiqué el título. La versión de 2020 trata control de trabajos, multiplexores de terminal, alias, archivos de configuración y máquinas remotas, y la de 2026 está "sustancialmente revisada" ✔. Hasta leerla, se referencia como clase completa.

## 4. Unidad `e0-git` — Git y flujos de trabajo
**Descripción:** qué problema resuelve el control de versiones, cómo Git registra tu trabajo y cómo ramificar, fusionar y compartir cambios con otras personas.

| # | Id | Subtema | Nivel | Requiere | Min |
|---|---|---|---|---|---|
| 6 | `e0-git-concepto-config` | Qué es el control de versiones y qué es Git; instalación y configuración inicial | F | `e0-terminal-shell-basico` | 60 |
| 7 | `e0-git-commits-historial` | Crear un repositorio, registrar cambios, ver el historial, deshacer | F | 6, `e0-terminal-archivos-comandos` | 90 |
| 8 | `e0-git-ramas-merge` | Ramas, fusión y resolución de conflictos | F | 7 | 90 |
| 9 | `e0-git-remotos` | Repositorios remotos, ramas remotas, flujo de trabajo con otras personas | F | 8 | 90 |

**Profundización opcional (no cuenta en las 15 horas):**
| Id | Subtema | Nivel |
|---|---|---|
| `e0-git-rebase-flujos` | Rebase y flujos de ramas | F |
| `e0-git-internals` | Cómo Git guarda objetos y referencias por dentro | P |

### Referencias por subtema
| Subtema | Pro Git (git-scm.com/book/en/v2) | Missing Semester 2026 |
|---|---|---|
| 6 | ✔ Cap. 1: *About Version Control*, *What is Git?*, *Installing Git*, *First-Time Git Setup*, *Getting Help* | ✱ Clase 5 *Version Control and Git* |
| 7 | ✔ Cap. 2: *Getting a Git Repository*, *Recording Changes to the Repository*, y los apartados de historial y deshacer cambios (títulos confirmados en versiones traducidas del índice) | ✱ Clase 5 |
| 8 | ✔ Cap. 3: *Branches in a Nutshell*, *Basic Branching and Merging*, *Branch Management* (títulos confirmados en versiones traducidas) | ✱ Clase 5 |
| 9 | ✔ Cap. 3: *Remote Branches* · cap. 5 *Distributed Git*: *Distributed Workflows*, *Contributing to a Project* (títulos confirmados en versiones traducidas) · **[por verificar]** el apartado de cap. 2 sobre trabajar con remotos | ✱ Clase 5 |
| rebase-flujos | ✔ Cap. 3: *Branching Workflows*, *Rebasing* | — |
| internals | ✔ Cap. 10: *Git Objects*, *Git References*, *Packfiles* | — |

## 5. Glosario inicial (términos a definir para principiantes)
| Unidad | Términos |
|---|---|
| `e0-terminal` | shell, terminal, prompt, directorio de trabajo, ruta absoluta, ruta relativa, argumento, variable de entorno, `PATH`, tubería (pipe), redirección, entrada estándar, salida estándar, error estándar, código de salida, permisos, proceso, señal, script, shebang |
| `e0-git` | control de versiones, repositorio, commit, área de preparación (staging), rama, fusión (merge), conflicto, remoto, clonar, push, pull, HEAD |

## 6. Cuestionario
**[Propuesta]** 10 preguntas por unidad, con al menos una por subtema, según el esquema de contenido.

## 7. Prueba de etapa E0 **[Propuesta, sin IA, ~2 horas]**
| Parte | Qué construís |
|---|---|
| Shell | Un script que reciba un archivo de texto con líneas de registro y muestre cuántas veces aparece cada tipo de línea, ordenado, validando que el archivo exista |
| Permisos | Dejar el script ejecutable, explicar por qué antes no lo era y qué significa cada parte de sus permisos |
| Git | Un repositorio con al menos 3 commits con mensajes claros, una rama, una fusión **con conflicto resuelto a mano** y un remoto al que subís el resultado |
| Defensa | Preguntas conmigo sobre lo que hiciste ("¿qué hace esa tubería?", "¿por qué falló el merge?") |

**Criterios de aprobación:** **[Pendiente]** definirlos con vos.

## 8. Cómo se pasa a contenido
Cada subtema necesita: presentación, glosario, consignas y preguntas. Con ~12 días antes del 11 de diciembre, propongo escribir **primero los subtemas 1 a 3 y 6 a 7**, que son los que cubren los primeros días, y seguir con el resto a medida que avanzás.

## 9. Pendiente
| Tema | Qué falta |
|---|---|
| Entorno de estudio | Elegir uno: Debian en doble arranque, WSL o máquina virtual |
| Clases 2, 3 y 5 de 2026 | Leer su contenido antes de asignar secciones exactas |
| Pro Git cap. 2 | Verificar el apartado sobre remotos |
| Prueba de etapa | Criterios de aprobación |
| Esta lista | Tu revisión crítica: qué sobra, qué falta |
