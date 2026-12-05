# ADR 012: Prueba de etapa con requisito previo (C6, parte B)

- Estado: propuesta (falta la revisión del usuario)
- Fecha: 2026-12-05
- Cambia: el esquema de etapa (campo opcional nuevo) y la página `/etapas/<id>`. La especificación no se tocó (sección 8, «Prueba de etapa E0» y «Reglas de la prueba de E0»): queda para el usuario actualizarla; el texto de la prueba de E0 que da el mentor reemplaza al de la especificación y al que había en `content/etapas/e0.md`.

## Contexto

La etapa ya tenía `pruebaDeEtapa`, un solo texto en Markdown (o «Pendiente de definir»), que la página muestra en la tarjeta «Prueba de etapa». Ese campo alcanza para el título, las reglas, las partes y los criterios de aprobación, que son listas y secciones de un mismo texto. No alcanzaba para dos cosas que se pidieron: que **antes de la prueba** la página muestre el **requisito previo** (lo que hay que tener hecho antes de empezar el reloj: cuenta, clave y repositorio) y que diga que la prueba **se hace fuera de la app**.

## Decisión

1. **Un solo campo opcional nuevo en la etapa: `requisitoPrevioDePrueba`** (texto en Markdown, no vacío si está). Es el cambio mínimo: el requisito previo es lo único del texto del mentor que la página tiene que mostrar separado y antes del resto. «Qué entregar» no necesitó campo: cada parte dice qué archivo de evidencia se guarda y las reglas dicen que se muestra en el chat; todo cabe en `pruebaDeEtapa`.
2. **La página** `/etapas/<id>`, en la tarjeta «Prueba de etapa», muestra en este orden: un aviso («Esta prueba se hace fuera de la app. Acá se muestra la consigna y se registra el resultado: la app no corrige nada ni ejecuta código»), el requisito previo con el título «Requisito previo: antes de empezar el reloj» (solo si la etapa lo tiene) y el texto de la prueba. El aviso es del portal (decisión D9) y sale en todas las etapas, también con la prueba «Pendiente de definir». El botón de Pendiente/Aprobada y «Estado de la prueba» no cambian.
3. **Validador:** las marcas `{{t:id}}` y `{{ref:id}}` del requisito se revisan igual que las de la prueba (reglas R2 y de marcas). Un valor vacío, o un campo con otro nombre, es un error de esquema como cualquier otro.
4. **Texto de E0:** se cargó como lo dio el mentor, sin agregar pasos. Solo se ajustó el formato: el título pasa a un encabezado de nivel 3 dentro de la tarjeta, «Qué es», «Reglas», las tres partes y los criterios son encabezados de nivel 4, «misma» va en negrita, y la frase «Antes de empezar el reloj (requisito previo)» pasa a ser el título del bloque del requisito previo, que va antes del resto (en el texto original venía después de las reglas). Las preguntas de la defensa y sus respuestas **no** están en ningún archivo del repositorio: las tiene el mentor en el chat.

## Alternativas descartadas

- **Dejar todo en `pruebaDeEtapa` y escribir un aviso en el texto.** No garantiza que el requisito esté antes de la prueba ni que cada etapa avise que se hace fuera de la app, y obligaría a repetir el aviso en cada etapa.
- **Un campo por sección (reglas, partes, criterios, qué entregar).** Más estructura de la que hace falta hoy; las pruebas de E1 a E9 todavía no están definidas. Se agrega un campo cuando una sección lo pida.
- **Que la aprobación de la prueba dependa del requisito previo.** La app avisa, no bloquea (D8).

## Pruebas

`tests/prueba-de-etapa.test.ts` (esquema y validador) y `tests/html/portal-ficticio.test.ts` (orden en la página: aviso, requisito y texto; Markdown renderizado; botón de aprobar sin cambios; etapa con la prueba pendiente). La copia ficticia usa `e2` con una prueba inventada. La prueba de navegador `c6` recorre E0 real de punta a punta.
