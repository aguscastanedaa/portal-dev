# ADR 002: Estados y progreso

- Estado: aceptada (resume la ESPECIFICACION_v1.1, secciones 5 y 7). Se implementa en M1 a M4.
- Fecha: 2026-11-30

## Contexto

El contenido no guarda progreso: el estado del estudiante vive aparte, en el navegador. La app no corrige consignas ni pruebas.

## Estados de subtema

`no-iniciado`, `en-estudio`, `completado`. Se eligen **siempre a mano** con un selector. Sin registro guardado, un subtema está `no-iniciado`.

## Estado de unidad (derivado)

| Estado | Condición |
|---|---|
| No iniciada | Todos sus subtemas están `no-iniciado` |
| En estudio | Alguno es distinto de `no-iniciado` y no todos están `completado` |
| Completada | Todos están `completado` |

Una unidad `planificada` se muestra como "Próximamente", sin enlace.

## Estado de etapa (derivado)

| Estado | Condición |
|---|---|
| No iniciada | No cumple ninguna de las otras |
| En práctica | Al menos un subtema `en-estudio` o `completado`, y la prueba no está aprobada |
| Aprobada | La prueba de etapa está aprobada |

- Una etapa sin contenido escrito muestra "Sin contenido aún" en lugar del avance.
- La prueba de etapa está `pendiente` o `aprobada` (con fecha). La registra el usuario con un botón y se puede deshacer.
- Cuando todos los subtemas están `completado` se destaca "Lista para la prueba".
- Regla de paso (D8): si falta aprobar un requisito, la app **avisa** pero no bloquea la lectura.

## Avance global

```
avance = Σ(horasEstimadas de la etapa × fracción de subtemas completados de la etapa)
         / Σ(horasEstimadas)
```

- Las etapas sin subtemas escritos aportan 0 y **sí** cuentan en el divisor.
- Las etapas con `horasEstimadas: null` quedan fuera, y la pantalla lo indica.
- Hoy cubre E0 a E4b: 15 + 30 + 35 + 35 + 50 + 20 = 185 h (hipótesis).

## Cuestionarios

Cada intento se guarda con `fecha`, `aciertos`, `total` y `semilla` (el orden de las opciones se mezcla y la semilla lo reproduce). Son solo señal de repaso: no habilitan nada.

## Guardado (C10)

Clave de `localStorage`: `formacion.progreso.v1`. Forma prevista (esquema v0.2, sección 8, más la semilla):

```json
{
  "version": 1,
  "subtemas": { "e0-terminal-shell-basico": { "estado": "completado", "fecha": "2026-12-14" } },
  "cuestionarios": { "e0-terminal": [{ "fecha": "2026-12-16", "aciertos": 8, "total": 10, "semilla": 12345 }] },
  "etapas": { "e0": { "pruebaDeEtapa": "aprobada", "fecha": "2026-12-18" } }
}
```

- Se exporta e importa como `.json`. Importar valida versión y forma, informa cuántos registros entraron y cuántos se descartaron por id inexistente, y pide confirmación antes de reemplazar.
- Si `localStorage` falla, la app avisa y sigue sin guardar.
- Por eso los ids no cambian una vez usados.

## Pendiente de decidir

La especificación no lo define; se resuelve antes de M1 (1 a 3) y de M4 (4).

1. La fracción se calcula sobre los subtemas **escritos**: con un solo subtema escrito de E0 y completado, E0 contaría como 100 %.
2. Si los subtemas opcionales (`e0-git-rebase-flujos`, `e0-git-internals`) cuentan en el avance.
3. Si los subtemas en `borrador` cuentan.
4. Qué hacer con el progreso importado de una versión de formato distinta.
