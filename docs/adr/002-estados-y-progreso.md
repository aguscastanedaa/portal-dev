# ADR 002: Estados y progreso

- Estado: aceptada (resume la ESPECIFICACION_v1.1.2, secciones 5 y 7). Se implementa en M1 a M5.
- Fecha: 2026-11-30. Actualizada tras M0 (estado `parcial` y avance con subtemas planificados), tras M1 (estado de unidad sin opcionales; `parcial` exige descripción), en M2.1 (estado de lo escrito), en M3 (última diapositiva vista) y en M4 (preguntas falladas, exportar e importar).

## Contexto

El contenido no guarda progreso: el estado del estudiante vive aparte, en el navegador. La app no corrige consignas ni pruebas.

## Contenido de una unidad (lo define el autor)

| `contenido` | Qué se exige (build) | Cómo se muestra |
|---|---|---|
| `planificada` | Solo id, etapa, título y orden | "Próximamente", sin enlace |
| `parcial` | Descripción, y cada subtema escrito completo: presentación, referencias, consignas y al menos 1 pregunta. La regla del 40 % solo avisa | Se abre normalmente, rotulada "En construcción" más el estado de lo escrito |
| `escrita` | Además: términos, cuestionario de 8 a 12 preguntas y las reglas de conjunto (la del 40 % es error) | Con su estado derivado |

Los subtemas de una unidad `planificada` no cuentan para el progreso.

## Estados de subtema

`no-iniciado`, `en-estudio`, `completado`. Se eligen **siempre a mano** con un selector. Sin registro guardado, un subtema está `no-iniciado`.

## Estado de unidad (derivado)

| Estado | Condición |
|---|---|
| No iniciada | Todos sus subtemas, incluidos los opcionales, están `no-iniciado` (o no tiene ninguno) |
| En estudio | Alguno es distinto de `no-iniciado` y no cumple "Completada" |
| Completada | Tiene subtemas obligatorios y todos están `completado` |

Los subtemas `opcional: true` no cuentan para "Completada", igual que en el avance. Una unidad sin subtemas obligatorios nunca figura como completada. Esta tabla es la de las unidades `escrita`.

### Unidad `parcial` (decidido tras M2)

Se muestra "En construcción" seguido del estado de sus subtemas **obligatorios escritos** (los opcionales no cuentan en ninguno de los tres):

| Se muestra | Condición |
|---|---|
| En construcción · No iniciada | Todos los obligatorios escritos están `no-iniciado` |
| En construcción · En estudio | Alguno distinto de `no-iniciado` y no todos `completado` |
| En construcción · Escritos completados | Todos los obligatorios escritos están `completado` |
| En construcción | Todavía no tiene ningún subtema obligatorio escrito |

Una unidad `parcial` nunca figura "Completada": le faltan subtemas por escribir.

## Estado de etapa (derivado)

| Estado | Condición |
|---|---|
| No iniciada | No cumple ninguna de las otras |
| En práctica | Al menos un subtema `en-estudio` o `completado`, y la prueba no está aprobada |
| Aprobada | La prueba de etapa está aprobada |

- Una etapa sin contenido escrito muestra "Sin contenido aún" en lugar del avance.
- La prueba de etapa está `pendiente` o `aprobada` (con fecha). La registra el usuario con un botón y se puede deshacer.
- Regla de paso (D8): si falta aprobar un requisito, la app **avisa** pero no bloquea la lectura.

## Avance de una etapa

```
avance = subtemas obligatorios completados
         / max(subtemas obligatorios escritos, subtemasPlanificados)
```

- Los borradores cuentan. Los subtemas con `opcional: true` no cuentan.
- Junto a la barra se muestra "N de M subtemas" (N y M de la fórmula).
- Si `subtemasPlanificados` es `null`, el denominador son los obligatorios escritos y la pantalla indica "contenido parcial".
- El validador rechaza más obligatorios escritos que `subtemasPlanificados` (C12), así que el avance no pasa de 100 %.

Ejemplo: E0 prevé 9. Con un solo subtema escrito y completado, el avance es 1 de 9, no 100 %.

## Avance global

```
global = Σ(horasEstimadas de la etapa × avance de la etapa) / Σ(horasEstimadas)
```

- Las etapas sin subtemas escritos aportan 0 y **sí** cuentan en el divisor.
- Las etapas con `horasEstimadas: null` quedan fuera, y la pantalla lo indica.
- Hoy cubre E0 a E4b: 15 + 30 + 35 + 35 + 50 + 20 = 185 h (hipótesis).
- Aprobar una prueba de etapa **no** cambia el avance: la fórmula solo mira subtemas.

## Cuestionarios

Cada intento terminado se guarda, por unidad, con `fecha`, `aciertos`, `total`, `semilla` (el orden de las opciones se mezcla y la semilla lo reproduce) y, desde M4, `falladas` (ids de las preguntas mal respondidas). Son solo señal de repaso: no habilitan nada ni cambian estados. Detalle en el [ADR 006](006-cuestionario-y-progreso-portatil.md).

- `falladas` es opcional al leer: un intento sin ese campo sigue siendo válido, sin cambiar `version`. Si está, tiene `total - aciertos` ids distintos; si no, el intento se considera dañado.
- Una versión anterior de la app leería el intento sin `falladas` y lo perdería al volver a guardar.

## Guardado (C10)

Clave de `localStorage`: `formacion.progreso.v1`. Forma (esquema v0.2, sección 8, más la semilla):

```json
{
  "version": 1,
  "subtemas": { "e0-terminal-shell-basico": { "estado": "completado", "fecha": "2026-12-14" } },
  "cuestionarios": {
    "e0-terminal": [{ "fecha": "2026-12-16", "aciertos": 8, "total": 10, "semilla": 12345, "falladas": ["q2", "q7"] }]
  },
  "etapas": { "e0": { "pruebaDeEtapa": "aprobada", "fecha": "2026-12-18" } },
  "diapositivas": { "e0-terminal-shell-basico": 7 }
}
```

### Última diapositiva vista (M3)

- `diapositivas` guarda, por id de subtema, la última diapositiva vista (desde 1). La primera no se guarda: sin registro, se abre en la primera.
- Si el número ya no existe porque la presentación cambió, se abre en la primera. El registro viejo queda hasta que se navegue.
- Se guarda al cambiar de diapositiva, no al abrir la página. Ver diapositivas **no** cambia el estado del subtema.
- Si lo guardado está dañado (entero o en parte), navegar **no** lo pisa: solo un cambio hecho a propósito (estado, prueba, intento terminado o importación) lo reemplaza, previa copia.
- **Migración:** el campo se agregó sin cambiar `version` ni la clave. Un documento anterior se lee completo y sin aviso, con `diapositivas` vacío; se agrega en el siguiente guardado. Una versión anterior de la app leería el documento nuevo como "parcial" (haría una copia antes de escribir).
- La elección de ver la explicación ampliada **no** es progreso: se recuerda en `sessionStorage` (`formacion.visor.explicacion`) mientras dure la pestaña.

- Se exporta e importa como `.json` (M4). Importar valida versión y forma, informa cuántos registros entraron y cuántos se descartaron por id inexistente, y pide confirmación antes de reemplazar. Un archivo de otra versión se rechaza (ADR 006).
- Si `localStorage` falla, la app avisa y sigue sin guardar. Una importación que no se puede escribir no cambia nada.
- **Copia (M5):** al importar se guarda una única copia del progreso anterior sano en `formacion.progreso.v1.copia` (con `version` y `fecha`), y "Restaurar copia anterior" vuelve a ella sin borrarla. Es una clave aparte del progreso y de los respaldos `.respaldo.<momento>` de datos dañados. Detalle en el [ADR 006](006-cuestionario-y-progreso-portatil.md).
- Por eso los ids no cambian una vez usados.
