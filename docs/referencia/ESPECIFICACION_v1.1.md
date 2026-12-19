# Sistema de Formación en Ingeniería de Software
## Especificación de arranque v1.1

> **Esta es la fuente de verdad.** Donde contradiga a un documento anterior (`sistema-de-formacion.md` v0.2, `esquema-de-contenido.md` v0.2, `plan-de-construccion-portal.md` v1.0, `e0-subtemas.md` v0.1), **gana este documento**. Los demás siguen valiendo en todo lo que aquí no se modifica.
> Los requisitos del gestor de ventas (`requisitos-gestor-de-ventas.md` v1.0) están congelados y **no se tocan**.
> Marcas: **[Decidido]** cerrado · **[Hipótesis]** estimación a ajustar · **[Pendiente]** falta decidir o verificar.

Fecha: 2026-11-30. Meta de la primera entrega: **2026-12-11**.
**v1.1.6 (2026-12-04):** regla C4: de 8 a `max(12, 3 × subtemas escritos)` preguntas por unidad escrita y al menos 3 por subtema; el cuestionario permite elegir «Toda la unidad» o «Solo un subtema»; la duración se mide con una sola fórmula (la del validador); subtema 4 pasa a 100 min.

**v1.1.5 (2026-12-03):** D13: SSH mínimo (par de claves y autenticación en GitHub) dentro de `e0-git-remotos`; SSH completo, Vim y tmux quedan como pendientes opcionales para después del 11/12.

**v1.1.4 (tras M5, 2026-12-01):** más profundidad: cada diapositiva explica más su concepto (sin más diapositivas) y la explicación ampliada también (el subtema pasa de 75 a unos 100 minutos: unos 45 de presentación y explicación, 30 de lectura y 25 de consignas; la presentación ocupa como mucho la mitad: 50 min); nuevo valor de diseño `--borde-control: #8c8a84` para botones secundarios; mejoras visuales dentro de la paleta actual (cuadros destacados, íconos simples, portada de subtema, letra más grande en diapositivas); enlaces a las fuentes originales. Ver sección 12.

**v1.1.3 (tras C1 paso 1, 2026-11-30):** el ejecutar comandos en Ubuntu permite LEER fuera de la carpeta temporal (nunca escribir); C4 aclarada; ejemplos con usuario genérico. Ver sección 12.

**v1.1.2 (tras M1, 2026-11-30):** el estado de unidad ignora los subtemas opcionales; `parcial` exige descripción y aplica la regla del 40 % como aviso; el aviso C13 solo salta si la parte citada no está verificada; el subtema muestra sus requisitos. Ver sección 12.
**v1.1.1 (tras M0, 2026-11-30):** entorno de aprendizaje = Ubuntu en WSL2; estado `parcial` de unidad; avance con subtemas planificados; reglas de consulta de la prueba de E0; build falla ante recursos `no-verificado`. Ver sección 12.

---

## 1. Qué se construye y qué NO

Un portal personal de estudio de ingeniería de software: roadmap por etapas con dependencias, unidades con subtemas, presentaciones maximizables, bibliografía verificada, glosario, consignas y cuestionarios de repaso. El valor está en el **contenido**; la app es el contenedor.

**Fuera de alcance [Decidido]:** laboratorios dentro de la app, ejecución de código en la app, multiusuario, backend o base de datos, pantalla de progreso aparte, repaso espaciado, niveles de dominio por evidencia, notas dentro de la app, corrección automática de consignas.

**Se descarta por completo el portal anterior** (60 semanas, lecciones S0·W1, Kotlin/Ritmo como proyecto conductor, React/Vite/IndexedDB). No se reutiliza código. Solo se conservan las lecciones aprendidas de la sección 3.

---

## 2. Decisiones cerradas

| # | Decisión | Estado |
|---|---|---|
| D1 | Repo **nuevo, desde cero**, con Git desde el primer commit | Decidido |
| D2 | Se desarrolla en **VS Code con la extensión de Claude Code**. El chat de Claude actúa como asesor y revisor: define prompts por hito y evalúa los reportes | Decidido |
| D3 | **Astro** + TypeScript + Markdown/YAML + reveal.js (solo para mostrar). CSS propio con variables, sin framework de estilos | Decidido |
| D4 | **Dos entornos con roles distintos.** El **portal se desarrolla en Windows** (PowerShell, Node para Windows, VS Code con la extensión de Claude Code). **Ubuntu en WSL2** (ya instalado; Debian o una VM darían lo mismo) es el **entorno de aprendizaje**: ahí se ejecutan los comandos y ejercicios de E0 y de las etapas siguientes. Los archivos de práctica van dentro del sistema de archivos de Linux, no en `/mnt/c`. El contenido se escribe para Debian/Ubuntu y señala cualquier diferencia entre distribuciones | Decidido |
| D5 | El repo del portal **no** es el repo de práctica de Git de E0: los ejercicios de Git se hacen en repos de práctica dentro de Linux (Ubuntu en WSL2). Todo script del portal debe funcionar en Windows (sin sintaxis exclusiva de bash), y el repo usa finales de línea LF | Decidido |
| D6 | Ejemplos de código en **TypeScript, Node y React**. Excepción posible en E5 (procesos, hilos, memoria) | Decidido |
| D7 | Prueba final: **gestor de ventas**, al terminar E0–E9. Requisitos congelados | Decidido |
| D8 | **Regla de paso:** no se avanza de etapa sin aprobar su prueba sin IA. La app **avisa** ("requiere E0 aprobada") pero no bloquea la lectura: la regla la cumplís vos | Decidido |
| D9 | Sin laboratorio. Solo consignas (fuera de la app) y pruebas de etapa | Decidido |
| D10 | Solo local (`npm run dev`) en esta primera fase. Publicar en la web es opcional y posterior | Decidido |
| D11 | Primera entrega (11/12): **E0 completa** con la app funcionando de punta a punta. E1 se escribe **después**, durante tu primera semana de estudio | Decidido |
| D12 | Todo el contenido nace `borrador`. Solo **vos** lo pasás a `revisado` | Decidido |
| D13 | **SSH mínimo dentro de `e0-git-remotos`** (subtema 9): crear un par de claves, qué son la clave pública y la privada, y usarlas para autenticarse en GitHub. No suma subtemas. Lo que dependa de GitHub real (cuenta, cargar la clave en la web) se cita de la documentación oficial y queda «no probado»; lo prueba el usuario. Se decidió el 2026-12-03 (antes SSH figuraba como «Propuesta: fuera de E0» en `e0-subtemas.md`, sin decisión del usuario) | Decidido |

---

## 3. Lecciones aprendidas de la versión anterior (reglas permanentes)

1. **Nada se inventa:** recursos, partes de libros, minutos de videos, métricas. Si no se verificó, se marca `no-verificado` o no se cita.
2. **Nada se declara hecho sin evidencia real:** salida de comandos, build y pruebas pegadas en el reporte.
3. **Las preguntas de opción múltiple no deben revelar la respuesta** por posición ni por longitud (en la versión anterior la correcta era la primera y la más larga en casi todas).
4. **El contenido no arranca "al hueso":** primero contexto, después sintaxis. Nada de jerga sin definir.
5. **Un paso por vez** y verificación del usuario antes de multiplicar el trabajo: se escribe **un subtema completo y se revisa** antes de escribir el resto.
6. **Se pregunta antes de decidir** lo que cambia el rumbo.

---

## 4. Mapa del sitio

Barra lateral fija: **Roadmap · Bibliografía · Unidades · Glosario**. Al pie: **Avance global** y los botones **Exportar progreso / Importar progreso**. En celular la barra se vuelve un menú desplegable.

| Ruta | Pantalla |
|---|---|
| `/` | Redirige a `/roadmap` |
| `/roadmap` | Roadmap |
| `/etapas/[id]` | Etapa (**pantalla nueva**) |
| `/bibliografia` | Bibliografía (con `?recurso=id` para abrir una ficha) |
| `/unidades` | Listado de unidades |
| `/unidades/[unidad]` | Detalle de unidad |
| `/unidades/[unidad]/[subtema]` | Subtema con presentación |
| `/unidades/[unidad]/cuestionario` | Cuestionario |
| `/glosario` | Glosario (**pantalla nueva**, `#id-termino` para ir a uno) |

La **presentación maximizada** no es una ruta: es un modo del visor (Fullscreen API cuando exista, o una capa a pantalla completa). Se cierra con "Salir de pantalla completa" o con `Esc`. En ese modo la explicación ampliada está oculta y se abre y cierra con un botón o la tecla `N`.

---

## 5. Pantallas

Estilo y estructura según la maqueta (`*.dc.html`). Lo marcado **NUEVO** o **CAMBIO** no está en la maqueta.

### 5.1 Roadmap
- Tabla de 11 etapas: Etapa, Nombre, Contenido, Prof. (P/F/C), Requiere, Estado, Avance.
- **CAMBIO:** cada fila lleva a `/etapas/[id]`.
- Estados de etapa: **No iniciada**, **En práctica** (la estás realizando: tiene al menos un subtema `en-estudio` o `completado` y la prueba no está aprobada), **Aprobada**.
- Etapa sin contenido escrito: se muestra "Sin contenido aún" en lugar de avance.
- Pie: capas transversales (seguridad desde E1, IA crítica desde E0, documentación técnica desde E1).

### 5.2 Etapa (NUEVO)
- Objetivo y descripción (el cuerpo de `etapas/eN.md`).
- Unidades de la etapa (con su estado) y requisitos, con aviso si falta aprobar alguno (D8).
- **Prueba de etapa:** qué hay que construir, reglas y criterios de aprobación.
- Estado de la prueba: **Pendiente / Aprobada**, con fecha. La registrás vos con un botón y se puede deshacer.
- Cuando todos los subtemas están `completado`, se destaca "Lista para la prueba".

### 5.3 Bibliografía
- Filtros: Todos, Libros, Cursos, Documentación, Videos. Los tipos `rfc` y `repositorio` van en **Documentación**. Lista con título, autor/origen, tipo y estado de verificación (`verificado`, `parcial`, `no-verificado`).
- Ficha lateral: enlace, costo, licencia, nivel, cubre, no cubre, etapas, verificado el, notas.
- **NUEVO:** en la ficha, "Usado en" con los subtemas que lo referencian.

### 5.4 Unidades
- Lista de todas las unidades (etapa, nombre, profundidad, estado).
- Unidad **planificada** (sin contenido escrito): se muestra "Próximamente", sin enlace. Unidad **parcial** (se está escribiendo): se abre normalmente y se rotula "En construcción".
- Estado derivado de la unidad: **No iniciada** (todos los subtemas `no-iniciado`), **En estudio** (alguno distinto de `no-iniciado` y no todos `completado`), **Completada** (todos los subtemas **obligatorios** `completado`; los `opcional: true` no cuentan, igual que en el avance). Una unidad sin subtemas obligatorios nunca figura como completada.

### 5.5 Detalle de unidad
- Descripción de la unidad.
- Una tarjeta por subtema: título, resumen, cantidad de diapositivas, **todas** las referencias (con marca obligatoria u opcional) y la **primera consigna** más "ver todas", botón "Abrir presentación" y estado.
- Tarjeta del cuestionario ("Solo repaso"), con el mejor y el último resultado si existen.

### 5.6 Subtema
- Pestañas con los subtemas de la unidad.
- Línea **Requiere**: los subtemas previos (`requiere`) con su estado, como información; no bloquea.
- Visor: diapositiva N de M, Anterior, barra, Maximizar, Siguiente. Teclado: ← → y `Esc`.
- **NUEVO — Explicación ampliada:** debajo del visor, un panel con el desarrollo de la diapositiva actual (funcionamiento interno, errores frecuentes, trade-offs). Sale del bloque `Note:` de esa diapositiva y cambia al avanzar. La diapositiva dice lo esencial; este panel lo desarrolla.
- Consignas (todas, numeradas, con su tipo).
- Columna derecha: **Bibliografía** (lista completa, obligatorias primero, con parte exacta y motivo) y **Estado**.
- **CAMBIO:** el estado es un selector de 3 opciones (`no-iniciado`, `en-estudio`, `completado`), siempre manual.
- Los términos `{{t:id}}` se muestran subrayados; al tocarlos abren su definición y un enlace al glosario.
- Aviso visible **BORRADOR** si el subtema o su unidad no están revisados.

### 5.7 Cuestionario
- Una pregunta por vez: "Pregunta N de M · opción múltiple · solo repaso", barra de progreso.
- **CAMBIO:** el orden de las opciones se **mezcla en cada intento** (reproducible con una semilla guardada en el intento). Al confirmar una respuesta se muestra si acertaste y la explicación; no se puede cambiar después.
- **NUEVO:** pantalla de resultado: aciertos de total, las preguntas falladas con su explicación y el subtema que las origina, y botón "Repetir".
- Cada intento se guarda en el historial (fecha, aciertos, total). Es solo señal de repaso: **no habilita nada**.

### 5.8 Glosario (NUEVO)
- Lista alfabética con buscador. Cada término: definición, ejemplo, "véase también" y fuentes.
- "Aparece en": unidades y subtemas que lo usan.

### 5.9 Progreso: exportar e importar (NUEVO, sin pantalla)
- Botones al pie de la barra lateral. Exportar descarga un `.json`. Importar valida versión y forma, muestra cuántos registros se importaron y cuántos se descartaron por id inexistente, y pide confirmación antes de reemplazar.
- Si `localStorage` falla (bloqueado o lleno), la app avisa y sigue funcionando sin guardar.

### 5.10 Avance global
- Ponderado por horas: `Σ(horasEstimadas de la etapa × avance de la etapa) / Σ(horasEstimadas)`.
- **Avance de una etapa** = subtemas `completado` / `max(subtemas obligatorios escritos, subtemasPlanificados)`. Los borradores cuentan. Los subtemas con `opcional: true` no cuentan. Junto a la barra se muestra el texto "N de M subtemas".
- `subtemasPlanificados` es un campo de la etapa (E0 = 9, según `e0-subtemas.md`; las demás, vacío hasta definirlo). Si está vacío, el denominador son los subtemas escritos y la pantalla indica "contenido parcial".
- Las etapas sin subtemas escritos aportan 0. Es deliberado: el número es honesto aunque baje.
- Una etapa con `horasEstimadas: null` (E5 a E9, aún sin estimar) **queda fuera** del cálculo y la pantalla lo indica. Hoy el cálculo cubre E0 a E4b: 15 + 30 + 35 + 35 + 50 + 20 = 185 h [Hipótesis, del plan de 3 meses].

---

## 6. Diseño visual (de la maqueta)

| Elemento | Valor |
|---|---|
| Fondo de página / tarjetas | `#F7F6F3` / `#FFFFFF` |
| Bordes (decorativos) | `#DAD8D2` |
| Borde de controles (botones secundarios, desde v1.1.4) | `#8C8A84` (3,19 : 1 sobre la página, 3,45 : 1 sobre blanco) |
| Texto / texto secundario / texto medio | `#1B1B1A` / `#5C5C57` / `#33332F` |
| Acento | `#0B5C5C`, fondo suave `#DDEEEE` |
| Etiqueta F | fondo `#FBE9C8`, texto `#6B4400` |
| Etiqueta P | fondo `#DDEEEE`, texto `#0B5C5C` |
| Etiqueta C | fondo `#E7E4F5`, texto `#3E3578` |
| Advertencia (ej. "Sin verificar") | `#8A3B00` |
| Radios / altura mínima de controles | 12 px tarjetas, 8 px botones / 44 px |
| Tipografía | Pila del sistema con Inter primero; **no se carga nada de internet** |

Reglas: el color nunca es el único portador de significado (siempre hay texto), contraste AA como mínimo, foco visible, todo operable con teclado. Sin modo oscuro en esta fase.

---

## 7. Modelo de contenido

Vale `esquema-de-contenido.md` v0.2 con **estas modificaciones** (prevalecen):

| # | Cambio |
|---|---|
| C1 | **Unidad:** nuevo campo `contenido`: `planificada` \| `parcial` \| `escrita`. Una unidad `planificada` solo exige id, etapa, título y orden; no se le aplican las reglas de subtemas. Una `parcial` exige descripción de la unidad y que **cada subtema escrito** esté completo (presentación, referencias, consignas y al menos 1 pregunta) pero **no** exige las 8 a 12 preguntas de la unidad ni los términos de conjunto; esas reglas se aplican cuando pasa a `escrita` |
| C2 | **Regla 10 reemplazada:** el build **no falla** por `borrador`. Falla si una unidad `revisada` contiene subtemas en `borrador`. Los borradores se muestran con la marca BORRADOR |
| C3 | **Cuestionario:** la posición de `correcta` en el archivo no importa (la app mezcla). Cada opción **incorrecta** lleva `error`: el error de razonamiento real que representa. Error de build si falta |
| C4 | **Calidad de preguntas (error de build, por unidad escrita; en unidad `parcial` SOLO la regla del 40 % pasa a aviso, todo lo demás sigue siendo error):** la correcta no puede ser la opción más larga en más del 40 % de las preguntas; ninguna opción puede medir más del doble que otra; todas las preguntas con explicación; 4 opciones; una sola correcta; al menos 3 preguntas por subtema escrito; de 8 a `max(12, 3 × subtemas escritos)` por unidad (v1.1.6). El cuestionario deja elegir «Toda la unidad» o «Solo un subtema»; el mejor resultado se guarda por alcance. **Aviso** si más de un tercio son de puro recuerdo |
| C5 | **Sintaxis de presentación (propia, mínima):** `---` separa diapositivas; `Note:` abre la **explicación ampliada** de esa diapositiva (se muestra debajo del visor, no dentro de la diapositiva); `{{t:id}}` término del glosario; `{{ref:id}}` referencia del subtema. No se usan atributos de reveal.js ni separadores verticales. El Markdown se convierte a HTML al compilar y reveal.js solo muestra el resultado |
| C6 | **Regla 8 precisada:** todo `{{t:id}}` usado en una presentación debe estar en `terminos` del subtema (error). Un término declarado y no usado es aviso |
| C7 | **Regla 9 precisada:** las definiciones del glosario referencian otros términos con `{{t:id}}`, y el build verifica que existan. El texto libre no se verifica |
| C8 | **Estados de revisión:** unidad `borrador`/`revisada`, subtema `borrador`/`revisado` |
| C9 | **Enlaces:** `npm run check:links` es manual y avisa; no forma parte del build |
| C11 | **Diapositivas y explicación ampliada:** sin máximo de diapositivas, mínimo 8 por subtema. Máximo 2 conceptos nuevos por diapositiva. La presentación ocupa como mucho la mitad de `minutosEstimados`; si no entra, el subtema se parte. Toda diapositiva de contenido (no portada ni cierre) lleva `Note:`: **aviso de build** si falta |
| C12 | **Etapa:** campo `subtemasPlanificados` (número o null). **Subtema:** campo `opcional` (booleano, por defecto `false`; los subtemas de profundización lo llevan en `true`). Error si una etapa tiene más subtemas obligatorios escritos que `subtemasPlanificados` |
| C13 | **Recursos no verificados:** error de build si un subtema cita un recurso con `estadoVerificacion: no-verificado`. Un recurso `parcial` genera aviso **solo** si la referencia no tiene la parte verificada (`parteVerificada: false` o `completo`); si la parte citada está verificada, no avisa |
| C14 | **Referencia:** campo opcional `id`, obligatorio si un subtema cita el mismo recurso más de una vez; `{{ref:id}}` usa ese `id` o, si no hay, el id del recurso (se implementa en M3) |
| C10 | **Progreso:** clave `formacion.progreso.v1`; cuestionarios guardan una lista de intentos (`fecha`, `aciertos`, `total`, `semilla`); etapas guardan `pruebaDeEtapa` (`pendiente`/`aprobada`) y fecha. Los ids no cambian una vez usados |

**Recursos semilla:** los 12 de `recursos-verificados.md`. Ese archivo repite las secciones 5 a 8; **vale el segundo bloque** de cada una. Se conserva `verificadoEn: 2026-11-28`.

**Horas de E0 [Hipótesis]:** núcleo 12 h (los 9 subtemas suman 720 min) + prueba de etapa 2 h + repaso y colchón 1 h = **15 h**.

---

## 8. Cómo se escribe el contenido

**Quién:** Claude Code escribe los archivos de contenido siguiendo este documento. El chat los revisa. **Vos** los revisás críticamente y decidís `revisado`.

**Estándar de cada subtema:**
- Presentación de **mínimo 8 diapositivas, sin máximo**: la cantidad sale de los conceptos (C11). Cada diapositiva de contenido lleva su **explicación ampliada**. Plantilla del esquema (portada, motivación, concepto, en el sistema completo, ejemplo guiado, lectura, cuándo sí y cuándo no, errores frecuentes, consignas, cierre).
- Reparto orientativo de los 100 min (desde v1.1.4; antes eran 75: 35/25/15): unos 45 de presentación y explicación, unos 30 de lectura de la bibliografía y unos 25 de consignas. La profundidad se agrega EN LA PROPIA DIAPOSITIVA (cada concepto se explica en varias frases, con el porqué y un ejemplo; sin aumentar la cantidad de diapositivas ni pasar de 2 conceptos nuevos por diapositiva) y se completa en la explicación ampliada (errores típicos, relaciones con lo anterior y lo que viene, «probalo vos»). Orientación: unas 110 a 150 palabras visibles por diapositiva de concepto y unas 80 a 120 en su Note:; el total de la presentación apunta a unos 4000 a 4500 palabras para 25 diapositivas (tope del validador: 50 min).
- **Un concepto nuevo por diapositiva** (máximo dos). De lo concreto a lo abstracto: situación, "mirá qué hace" (cada comando con su traducción línea por línea), definición, modelo mental, error típico.
- Ninguna jerga ni sintaxis antes de definirla. Los ejemplos parten de lo que ya conocés (IDE, web, git desde el IDE).
- Referencias a la bibliografía con **parte exacta verificada** o sin parte (`completo`).
- Consignas que obligan a pensar: predecir antes de ejecutar, romper y diagnosticar, explicar con tus palabras, implementar. Prohibido "copiá este comando y pegalo" como consigna.
- **Todo comando de ejemplo se ejecuta de verdad en Ubuntu (WSL2)**, el entorno de aprendizaje, y la salida se guarda como evidencia en el reporte. Claude Code lo hace con `wsl` en una carpeta temporal dentro de Linux (nunca sobre archivos de Windows). Toda escritura ocurre solo dentro de esa carpeta; fuera de ella solo se LEE, y solo directorios del sistema (`/`, `/usr`, `/etc`), nunca el directorio personal del usuario ni `/mnt/c`. Las salidas que se publican usan un usuario genérico (`estudiante`) avisando que el nombre real será otro. Si algo no se puede ejecutar así, queda marcado "no probado" y lo probás vos, pegando la salida. Lo no probado se marca "no probado".
- Preguntas de razonamiento (predecir una salida, interpretar un error, justificar una decisión).

**Orden de escritura de E0:**
1. **Primero y solo:** `e0-terminal-shell-basico` completo (presentación, glosario, consignas, preguntas). **Pausa para tu revisión.**
2. Con ese formato aprobado: subtemas 2, 3, 6 y 7 (los de los primeros días).
3. Después: 4, 5, 8, 9 y la prueba de etapa.

**Antes de escribir cada subtema:** verificar las partes exactas de las fuentes. Pendientes conocidos: clases 2, 3 y 5 de Missing Semester 2026 (solo se verificó el título), y el apartado de remotos de Pro Git cap. 2.

**Prueba de etapa E0 [Decidido]:** se aprueba si las tres partes (script, permisos, Git con conflicto) funcionan y las explicás sin ayuda. En la defensa respondés 10 preguntas y justificás al menos 8. Si fallás, repetís solo la parte que falló. Si no tenés cuenta en un servicio de Git en línea, crearla es parte de E0.
**Reglas de la prueba de E0 [Decidido]:** sin IA de ningún tipo. Podés consultar `--help` y `man`, Pro Git, tus apuntes y presentaciones, y buscadores y foros para entender errores. Límite de tiempo: ~2 h. La defensa es en el chat con el mentor.

---

## 9. Hitos

| Hito | Entrega | Criterio de aceptación |
|---|---|---|
| **M0** | Esqueleto con el asistente oficial de Astro, colecciones y esquemas, script de validación con sus pruebas, datos semilla (roadmap E0–E9 y 12 recursos), `CONTEXTO.md`, ADR de herramientas | `npm run build` y `npm run validate` pasan; el validador falla con datos rotos (se prueba) |
| **M1** | Roadmap, Etapa y Bibliografía | Se ven las 11 etapas y los recursos; las filas navegan; los estados se calculan |
| **M2** | Unidades, Detalle de unidad y Subtema | Navegación completa de E0 con el subtema de ejemplo |
| **M3** | Visor de presentaciones, maximizar, términos del glosario en el texto | Una presentación real se ve, se navega con teclado, se maximiza y muestra su explicación ampliada |
| **M4** | Cuestionario (mezcla, corrección, resultado, historial) y progreso (guardar, exportar, importar) | El progreso sobrevive a recargar; importar un archivo roto no rompe nada |
| **M5** | Glosario, versión de celular, pulido y revisión de accesibilidad | Se cumplen las reglas de validación y la lista de verificación manual |

**Calendario hacia el 11/12 [Hipótesis]:** M0 el 1–2/12 · M1 el 3 · M2 el 4–5 · M3 el 6 · M4 el 7 · M5 el 8 · 9–10 colchón y verificación · **11 prueba completa de E0**. El contenido de E0 avanza en paralelo desde que M0 fija el formato.

**Si no llegamos, se recorta en este orden:** (1) pulido del celular, (2) página de glosario (los términos siguen funcionando en las diapositivas), (3) historial de cuestionarios. **No se recortan:** validador, progreso exportable y contenido revisable. Si falla todo lo demás, E0 se estudia directo desde los archivos Markdown.

---

## 10. Cómo se trabaja con Claude Code

- Repo en rama `main`, **un commit por hito** (más correcciones chicas), sin `push` hasta que lo decidas. Sin secretos.
- En la raíz: `CONTEXTO.md` (decisiones y estado, se actualiza en cada hito) y `docs/` con los documentos de referencia y este.
- Decisiones técnicas nuevas, en ADR cortos en `docs/adr/`.
- Pruebas automáticas solo donde cuestan poco y dan valor: validador y lógica de progreso (funciones puras). El resto, con lista de verificación manual por hito.
- **Cada reporte de Claude Code** incluye: qué se hizo, qué comandos se corrieron con su salida real, qué quedó sin probar, qué se decidió por su cuenta y por qué, y dudas. Si algo falla, se pega el error completo.
- Claude Code **no avanza al hito siguiente** sin tu visto bueno.
- Si encuentra una contradicción entre documentos, **frena y pregunta**.

---

## 11. Pendientes

| Tema | Cuándo |
|---|---|
| Versiones exactas de Node y Astro; dónde importa Zod la versión instalada | M0 |
| Nombre exacto de las librerías de Markdown y reveal.js; confirmar el comportamiento actual de reveal.js | M0 y M3 |
| Comprobar que Claude Code puede ejecutar comandos en Ubuntu (WSL2) con `wsl` en una carpeta temporal | Antes de escribir el primer subtema |
| Horas estimadas de E5 a E9 y corte de contenido de IA con fecha | Antes de escribir esas etapas |
| Criterios de las pruebas de etapa E1 a E9 | Antes de estudiar cada etapa |
| Mermaid (diagramas) | Después de M5 |
| Fuente para autenticación con remoto de Git | Al escribir `e0-git-remotos` |
| SSH completo (conectarse a otra máquina, claves, copiar archivos) como subtema opcional, quizá en E1 después de TLS; Vim y tmux como complementos opcionales de E0; depuración y empaquetado | Después del 11/12: el usuario decide |
| Clases 2, 3 y 5 de Missing Semester 2026; Pro Git cap. 2 sobre remotos | Al escribir los subtemas que las usan |

---

## 12. Cambios respecto de los documentos anteriores

| Documento | Cambio |
|---|---|
| Plan v1.0 | G1 y G9 (entrega por zips) reemplazados por D2; D11 agrega "primera entrega = E0 completa" |
| Esquema v0.2 | C1 a C11 (sección 7) |
| Diseño v0.2 | Pantallas nuevas: Etapa y Glosario; selector de estado; resultado del cuestionario; exportar/importar; estados de etapa definidos |
| E0 v0.1 | Horas ajustadas (12 + 2 + 1); orden de escritura con pausa tras el primer subtema |
| Recursos | Se resuelven los duplicados (vale el segundo bloque) |
| v1.1.1 (tras M0) | Ubuntu en WSL2 como entorno de aprendizaje; `contenido: parcial` (C1); `subtemasPlanificados` y `opcional` (C12); recursos `no-verificado` fallan el build (C13); `id` de referencia (C14); avance de etapa con denominador planificado (5.10); reglas de consulta de la prueba de E0; filtro de Bibliografía para `rfc` y `repositorio`; 24 unidades en lugar de 23 |
| v1.1.2 (tras M1) | Estado de unidad sin opcionales (5.4); `parcial` exige descripción (C1); regla del 40 % como aviso en `parcial` (C4); aviso C13 solo con parte sin verificar; línea Requiere en el subtema (5.6) |
| v1.1.3 (tras C1 paso 1) | Lectura permitida fuera de la carpeta temporal (solo directorios del sistema); C4 aclarada; usuario genérico en salidas publicadas |
| v1.1.4 (tras M5) | Profundidad en cada diapositiva y en su explicación ampliada, sin más diapositivas; subtema de unos 100 min (reparto 45/30/25, tope de presentación 50 min); `--borde-control`; mejoras visuales dentro de la paleta; enlaces a fuentes originales; M4 y M5 aprobados |
| v1.1.6 (2026-12-04) | Regla de preguntas por unidad (mín. 8, máx. `max(12, 3×subtemas)`, ≥3 por subtema); cuestionario por subtema; duración con la fórmula del validador |
| v1.1.5 (2026-12-03) | D13: SSH mínimo dentro de `e0-git-remotos`; pendientes opcionales para después del 11/12 (SSH completo, Vim, tmux, depuración, empaquetado) |