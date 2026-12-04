# Formación en ingeniería de software

Portal personal de estudio: roadmap por etapas, unidades con subtemas, presentaciones, bibliografía verificada, glosario, cuestionarios de repaso y progreso guardado en el navegador. Está en construcción; ver [CONTEXTO.md](CONTEXTO.md).

## Requisitos

Node.js 24.13.0 o posterior dentro de la línea 24, npm y Git.

## Cómo levantarlo

En PowerShell, desde la raíz del repositorio:

```powershell
npm install
npm run dev
```

La terminal muestra la dirección (por defecto <http://localhost:4321>). Para detenerlo: `Ctrl+C`.

## Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run validate` | Revisa el contenido; falla si hay errores |
| `npm run build` | Valida y compila a `dist/` |
| `npm run preview` | Sirve lo compilado |
| `npm test` | Pruebas automáticas |
| `npm run typecheck` | Revisa los tipos |
| `npm run check:links` | Comprueba los enlaces del contenido (manual, solo avisa; usa internet) |
| `npm run check:site` | Después de `build`: páginas esperadas, enlaces internos, nada cargado de internet y estructura accesible (idioma, un h1, encabezados, nombres) |
| `npm run test:navegador` | Batería de pruebas en un navegador real (Edge sin ventana); compila el sitio y una copia ficticia y suma las comprobaciones |
| `npm run check:contrast` | Contraste de los colores |
| `npm run demo` | Copia temporal con datos ficticios, en el puerto 4330 |
| `npm run demo:borrar` | Borra esa copia (no la borres a mano) |

## Bibliografía: acceso gratuito o de pago

Cada recurso muestra si es **Gratis**, **De pago** o de **Acceso sin verificar** (con ícono y texto, no solo color). En `/bibliografia`, el botón **Solo gratuitos** deja los gratuitos y se combina con el filtro de tipo. Las lecturas obligatorias de un subtema siempre son gratuitas; las de pago solo pueden ser opcionales (ver el [ADR 009](docs/adr/009-acceso-gratuito-o-de-pago-y-fuentes.md)).

## Presentaciones

En la página de un subtema, **←** y **→** cambian de diapositiva, **N** abre y cierra la explicación ampliada y **Esc** sale de pantalla completa. Los términos subrayados abren su definición. El portal recuerda la última diapositiva vista de cada subtema.

Las diapositivas y sus explicaciones pueden llevar **cuadros destacados**, escritos como una cita de Markdown cuya primera línea es la marca del tipo (`[!MODELO]`, `[!ERROR]`, `[!EJEMPLO]` u `[!OJO]`; ver el [ADR 008](docs/adr/008-cuadros-portada-enlaces-y-tipografia.md)):

```markdown
> [!MODELO]
> Un árbol con una sola raíz.
```

Cada referencia y cada recurso de la Bibliografía lleva «Abrir la fuente», que va al sitio original en una pestaña nueva.

Para probar el visor con datos ficticios: `npm run demo` y abrir <http://localhost:4330/unidades/e0-alfa/e0-alfa-visor>.

## Cuestionarios

Cada unidad con preguntas tiene su cuestionario, al que se llega desde la unidad o desde sus subtemas. Muestra una pregunta por vez, mezcla las opciones en cada intento y es solo repaso: no cambia ningún estado. Los intentos terminados quedan en el detalle de la unidad.

Con datos ficticios (11 preguntas): `npm run demo` y abrir <http://localhost:4330/unidades/e0-beta/cuestionario>.

## Tu progreso

Se guarda en este navegador y para esta dirección: otro navegador u otro puerto no lo ven, y borrar los datos del sitio lo borra. Al pie de la barra lateral:

- **Exportar progreso** descarga un archivo `.json`. Conviene hacerlo seguido y guardarlo fuera del navegador.
- **Importar progreso** carga uno de esos archivos y **reemplaza** el progreso actual, después de validarlo y de pedirte confirmación. Antes guarda **una copia** del progreso que tenías.
- **Restaurar copia anterior** (aparece cuando hay una copia) vuelve a esa copia, con confirmación. No la borra: solo la reemplaza la próxima importación.

En pantallas de hasta 768 px estos botones, la navegación y el avance están dentro del botón **Menú**.

## Glosario

`/glosario` lista todos los términos en orden alfabético, con definición, ejemplo, "véase también", fuentes y dónde aparece. El buscador filtra mientras escribís (sin distinguir tildes ni mayúsculas) y anuncia cuántos términos coinciden. `/glosario#id` lleva a un término y lo resalta. Sin JavaScript se ve la lista completa.
