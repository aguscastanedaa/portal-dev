# Plan de construcción del portal
**Análisis de brechas, decisiones técnicas y plan por hitos (v1.0)**

> Redactado como lo haría un ingeniero senior que prepara el entorno de un junior: las decisiones técnicas están **tomadas**, con su motivo. Lo único que te pido es que ejecutes comandos y me pegues los errores.

---

## 1. Estado
| Área | Estado |
|---|---|
| Diseño (visión, roadmap, pantallas) | Cerrado |
| Esquema de contenido | Cerrado (v0.2) |
| Requisitos de la prueba final | Congelados |
| Recursos E0 y E1 | Verificados |
| Lista de subtemas de E0 | Borrador, entorno elegido: Linux (Debian) |
| **Código del portal** | **No empezado** |

## 2. Brechas y decisiones

| # | Brecha | Riesgo | Decisión |
|---|---|---|---|
| G1 | **No puedo ejecutar ni probar el portal en mi entorno** (sin acceso a la red, no puedo instalar dependencias) | Entregar código sin probar y que no compile | El esqueleto del proyecto lo genera **el asistente oficial de Astro en tu máquina** (`npm create astro@latest`), no yo, para que las versiones y los archivos base sean los correctos. Yo entrego `src/`, contenido y scripts por hitos. Vos corrés los comandos de verificación y me pegás los errores |
| G2 | La documentación de Astro que vi **no es consistente** sobre la versión de Node requerida (una página antigua dice 18.17.1, 20.3.0 o 22+; la actual aparece cortada) | Instalar una versión incompatible | Usar la **versión LTS actual de Node** y dejar que el asistente de Astro valide el requisito. Después se fija la versión en el proyecto |
| G3 | Cómo integrar reveal.js con Markdown (el plugin documentado es de versiones anteriores; no verifiqué la versión actual) | El plugin cambió y nada funciona | **Las diapositivas se arman en tiempo de compilación**: el Markdown se divide por `---` y se convierte a HTML con una librería de Markdown. reveal.js solo se usa en el navegador para mostrarlas. Así la sintaxis propia (`{{t:...}}`) la proceso yo y no dependo del plugin |
| G4 | Diagramas: Mermaid dentro de reveal.js y Astro no verificado | Perder tiempo con una integración frágil | **v1 sin Mermaid.** Diagramas como SVG o texto. Mermaid se evalúa después, cuando el portal funcione |
| G5 | Estilos | Dependencias innecesarias | **CSS propio con variables**, sin framework, replicando la maqueta. Es poco CSS y se entiende entero |
| G6 | Guardado de progreso | Se pierde si se borran los datos del navegador | `localStorage` con manejo de errores, con **exportar e importar** y número de versión del formato (esquema del documento de contenido) |
| G7 | El contenido es el cuello de botella real | Portal listo y nada para estudiar | El contenido de E0 se escribe **en paralelo** a los hitos. Los Markdown se pueden leer directamente aunque el portal no esté listo |
| G8 | Calidad del contenido | Referencias rotas o inventadas | Script de validación propio más esquemas de Astro: el build **falla** (reglas del documento de contenido) |
| G9 | **Continuidad entre sesiones**: yo no veo tu repositorio | Desincronización entre tu copia y la mía | El contenido y el código se editan **solo desde acá** y me traés cualquier cambio que hagas a mano. Cada hito se entrega como un `.zip` completo. En la raíz va un archivo `CONTEXTO.md` con decisiones y estado |
| G10 | Control de versiones | Perder cambios | **El portal es tu primer repositorio de práctica:** un commit por hito. Es práctica real de E0 |
| G11 | Despliegue | Perder tiempo con hosting | **Solo local** (`npm run dev`) durante las vacaciones. Publicarlo en la web es opcional y posterior |
| G12 | Uso en el celular | Maqueta pensada para escritorio | Diseño que se adapta a pantallas chicas, sin hacerlo prioritario |
| G13 | Pruebas | Sobreingeniería | Solo el script de validación y una verificación manual por hito |
| G14 | Derechos de las fuentes | Copiar contenido ajeno | El contenido es **propio**: explica y **señala** qué leer. No se copian textos de libros ni cursos |
| G15 | Revisión de lo que yo escribo | Errores técnicos sin detectar | Cada unidad y subtema nace como `borrador`. Pasa a `revisada` solo cuando vos la revisás. La app marca visiblemente qué es borrador |

### Decisiones de contenido tomadas
- **Lista de subtemas de E0:** queda como está. Sin Vim, SSH ni tmux.
- **Autenticación contra un remoto de Git** (SSH o token) entra dentro del subtema `e0-git-remotos`. Su fuente la verifico al escribirlo.
- **Prueba de etapa de E0:** se aprueba si las tres partes (script, permisos, Git con conflicto) funcionan y las explicás sin ayuda. En la defensa respondés 10 preguntas y justificás al menos 8. Si fallás, repetís solo la parte que falló.
- **Cuenta de un servicio de Git en línea:** si no tenés, crearla es parte de E0.

## 3. Plan por hitos
| Hito | Entrega | Criterio de aceptación |
|---|---|---|
| **M0** | Esqueleto (con el asistente oficial) + colecciones de contenido + esquemas + script de validación + datos semilla: roadmap E0–E9 y los 12 recursos verificados | `npm run build` y `npm run validate` pasan |
| **M1** | Pantallas de Roadmap y Bibliografía | Se ven todas las etapas y recursos, con enlaces |
| **M2** | Listado de unidades, detalle de unidad y subtema | Navegación completa de E0 con contenido de ejemplo |
| **M3** | Presentación con reveal.js, botón de maximizar y términos de glosario dentro del texto | Una presentación real se ve y se puede maximizar |
| **M4** | Cuestionario y progreso (guardar, exportar, importar) | El progreso sobrevive a recargar la página |
| **M5** | Glosario global y pulido | Los 10 controles del documento de contenido se cumplen |

**Contenido en paralelo:** subtemas 1 a 3 y 6 a 7 de E0 primero (son los de los primeros días).

**Hipótesis de ritmo:** un hito por sesión de trabajo. Mi meta es que tengas **M0 a M3 antes del 11 de diciembre**, y es una meta, no una promesa. Si no llegamos, se estudia el contenido directamente desde los archivos Markdown.

## 4. Protocolo de verificación (en tu máquina Debian)
Después de cada entrega:
```
unzip portal-mX.zip && cd portal
npm install
npm run validate      # a partir de M0
npm run build
npm run dev           # abrir la dirección que muestra
```
Si algo falla, me pegás **el mensaje completo de error** y el comando que ejecutaste. No hace falta que lo interpretes.

## 5. Antes de M0
Verificá en tu terminal que tengas Node y npm:
```
node --version
npm --version
```
Si no están instalados o la versión es antigua, te indico cómo instalarlos cuando me pegues el resultado.

## 6. Pendiente
| Tema | Cuándo se resuelve |
|---|---|
| Versión exacta de Node y de Astro | M0, al correr el asistente |
| Nombre exacto de la librería de Markdown y de reveal.js en npm | M0/M3, al instalar |
| Mermaid | Después de M5 |
| Fuente para autenticación con un remoto de Git | Al escribir `e0-git-remotos` |
| Clases 2, 3 y 5 de 2026 de Missing Semester | Al escribir los subtemas que las usan |
