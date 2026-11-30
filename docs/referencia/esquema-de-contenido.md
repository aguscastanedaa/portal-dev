# Esquema de contenido v0.2
**El contrato entre el contenido y la app (sin código de la plataforma)**

> **[Propuesta]** = decisión mía a validar. **[Verificado]** = comprobado en documentación oficial el 2026-11-28. **[Pendiente]** = falta verificar o decidir.

**Decisiones tomadas (2026-11-28):**
- Las presentaciones se escriben en **Markdown**, con HTML puntual solo cuando haga falta. Se pasa a MDX únicamente si aparece una necesidad que eso no resuelva.
- El progreso por subtema tiene **tres estados**: `no-iniciado`, `en-estudio`, `completado`.

---

## 1. Principios
| Principio | Consecuencia |
|---|---|
| El contenido vive en archivos de texto | Versionable en Git, legible sin la app, migrable |
| Cada dato se define **una sola vez** | Recursos y términos son catálogos; el resto los referencia por id |
| Lo que no se puede verificar, no se publica | El build **falla** si una referencia apunta a algo inexistente o sin verificar |
| El estado del estudiante va aparte | El contenido nunca guarda progreso (§8) |

## 2. Formatos y herramientas
| Elemento | Formato | Estado |
|---|---|---|
| Etapas, unidades, subtemas | Markdown con metadatos YAML al inicio (frontmatter) | **[Propuesta]** |
| Recursos, glosario, cuestionarios | YAML | **[Propuesta]** |
| Validación | Colecciones de contenido de Astro: se declaran en `src/content.config.ts` con `defineCollection()`, un cargador (`glob` o `file`) y un esquema Zod. Admiten Markdown, MDX, YAML y JSON | **[Verificado]** |
| Presentaciones | Markdown con separadores de reveal.js | Ver §6 |
| Diagramas | Mermaid en bloques de código | **[Pendiente]** compatibilidad con reveal.js y Astro |

Nota: la documentación actual de Astro importa Zod desde `astro/zod`. Las versiones anteriores lo hacían desde otro lugar; hay que confirmarlo con la versión que se instale.

## 3. Estructura de carpetas **[Propuesta]**
```
content/
├── etapas/
│   ├── e0.md
│   └── e1.md
├── unidades/
│   └── e1-http/
│       ├── unidad.md              ← descripción de la unidad
│       ├── cuestionario.yaml      ← preguntas de opción múltiple
│       └── subtemas/
│           ├── ciclo-peticion/
│           │   ├── subtema.md     ← metadatos, referencias, consignas
│           │   └── presentacion.md
│           └── metodos-headers/ …
└── datos/
    ├── recursos.yaml              ← catálogo de bibliografía
    └── glosario.yaml              ← términos
```

### Convención de identificadores
| Elemento | Formato | Ejemplo |
|---|---|---|
| Etapa | `e` + número | `e1`, `e4b` |
| Unidad | `<etapa>-<nombre>` | `e1-http` |
| Subtema | `<unidad>-<nombre>` | `e1-http-ciclo-peticion` |
| Recurso | nombre corto | `pro-git` |
| Término | nombre en minúsculas con guiones | `handshake-tcp` |

Todo en minúsculas, sin tildes ni espacios. Los ids no cambian una vez usados: el progreso guardado depende de ellos.

## 4. Esquemas

### 4.1 Etapa (`etapas/e1.md`)
| Campo | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `id` | texto | sí | `e1` |
| `titulo` | texto | sí | "Redes y la web" |
| `orden` | número | sí | Posición en el roadmap |
| `profundidad` | `P` / `F` / `C` | sí | Nivel dominante (§8 del documento de diseño) |
| `requiere` | lista de ids de etapa | sí (puede ser vacía) | Prerrequisitos |
| `horasEstimadas` | número | sí | Hipótesis, se ajusta |
| `pruebaDeEtapa` | texto | sí | Qué hay que construir sin IA para pasar |
| cuerpo | Markdown | sí | Objetivo y descripción |

### 4.2 Unidad (`unidad.md`)
| Campo | Tipo | Obligatorio |
|---|---|---|
| `id`, `etapa`, `titulo`, `orden` | texto / número | sí |
| `terminos` | lista de ids de término | sí |
| `estadoRevision` | `borrador` / `revisada` | sí |
| cuerpo | Markdown | sí (descripción de la unidad) |

### 4.3 Subtema (`subtema.md`)
| Campo | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `id`, `unidad`, `titulo`, `orden` | | sí | |
| `nivel` | `P` / `F` / `C` | sí | Profundidad |
| `requiere` | lista de ids de subtema | sí | Sin ciclos |
| `terminos` | lista de ids de término | sí | Se muestran en su glosario |
| `minutosEstimados` | número | sí | |
| `referencias` | lista (ver abajo) | sí, al menos 1 | Bibliografía exacta |
| `consignas` | lista (ver abajo) | sí, al menos 1 | Se resuelven fuera de la app |
| `estadoRevision` | `borrador` / `revisado` | sí | |

**Referencia:**
| Campo | Valores |
|---|---|
| `recurso` | id existente en `recursos.yaml` |
| `parteTipo` | `capitulo`, `seccion`, `paginas`, `minutos`, `clase`, `completo` |
| `parte` | Texto: "Capítulo 2", "minutos 10 a 25" |
| `parteVerificada` | `true` / `false` |
| `obligatoria` | `true` / `false` |
| `motivo` | Por qué leerla en este punto |

**Regla:** si `parteVerificada` es `false`, solo se admite `parteTipo: completo` o el build falla. Así se aplica por código la regla de no citar partes inventadas.

**Consigna:**
| Campo | Valores |
|---|---|
| `tipo` | `explicar`, `dibujar`, `predecir`, `romper`, `implementar` |
| `enunciado` | Texto |

### 4.4 Recurso (`recursos.yaml`)
| Campo | Descripción |
|---|---|
| `id`, `titulo`, `autor` | |
| `tipo` | `libro`, `curso`, `documentacion`, `video`, `rfc`, `repositorio` |
| `url` | Enlace comprobado |
| `costo` | `gratis`, `pago`, `mixto` (el precio no se guarda: cambia) |
| `licencia` | Si se conoce |
| `nivel` | Si está verificado; si no, `no-verificado` |
| `cubre`, `noCubre` | Listas de temas |
| `etapas` | Etapas en las que se usa |
| `estadoVerificacion` | `verificado`, `parcial`, `no-verificado` |
| `verificadoEn` | Fecha (obligatoria) |
| `notas` | Advertencias (por ejemplo, "publicado en 2013") |

Los datos de `recursos-verificados.md` pasan a este formato sin cambios de fondo.

### 4.5 Término de glosario (`glosario.yaml`)
| Campo | Descripción |
|---|---|
| `id`, `termino` | |
| `definicion` | Clara para principiantes, sin usar otros términos técnicos no definidos |
| `ejemplo` | Un ejemplo breve |
| `vease` | Lista de ids de términos relacionados |
| `alias` | Otras formas de nombrarlo |
| `fuentes` | Ids de recursos que lo respaldan |

**Regla:** una definición no puede depender de un término que no esté en el glosario.

### 4.6 Cuestionario (`cuestionario.yaml`)
| Campo | Descripción |
|---|---|
| `unidad` | id de la unidad |
| `preguntas[]` | `id`, `subtema`, `enunciado`, `opciones[]` (`id`, `texto`), `correcta`, `explicacion` |

**Reglas [Propuesta]:** exactamente una respuesta correcta; 4 opciones; explicación obligatoria; cada subtema tiene al menos 1 pregunta; **8 a 12 preguntas por unidad**.

## 5. Plantilla de presentación **[Propuesta]**
Cada presentación recorre la ficha de 10 puntos del documento de diseño, en este orden:

| Bloque | Cubre |
|---|---|
| Portada | Tema, prerrequisitos, tiempo estimado |
| Motivación | Qué problema resuelve y por qué surgió |
| Concepto | Qué es y cómo funciona por dentro, con diagrama |
| En el sistema completo | Cómo se relaciona con otros componentes |
| Ejemplo guiado | Caso concreto, en TypeScript, Node o React cuando haga falta |
| Lectura | Referencia exacta (§4.3) |
| Cuándo sí y cuándo no | Casos, límites, alternativas |
| Errores frecuentes | Qué se hace mal y por qué |
| Consignas | Las del subtema |
| Cierre | Resumen en 5 líneas y conexión con el siguiente subtema |

## 6. Formato de la presentación
En el Markdown de reveal.js, el separador de diapositivas por defecto es una línea con `---` entre saltos de línea. El separador vertical está desactivado por defecto y se activa con `data-separator-vertical`. Las notas del orador se marcan con `Note:`. Se pueden pasar atributos con `.slide:` y `.element:`. Las notas del orador y el Markdown externo requieren servir la presentación desde un servidor web **[Verificado en código y documentación de versiones anteriores]**.

**[Pendiente]** confirmar que todo esto sigue igual en la versión actual de reveal.js antes de instalarla.

### Sintaxis propia **[Propuesta, requiere implementarse]**
| Sintaxis | Efecto |
|---|---|
| `{{t:commit}}` | Muestra el término con su definición al tocarlo |
| `{{ref:pro-git-basics}}` | Inserta una referencia de la lista `referencias` del subtema |

Si el id no existe, el build falla.

## 7. Reglas de validación (el build falla si no se cumplen)
1. Los ids son únicos y respetan la convención.
2. Toda referencia a recurso, término, etapa, unidad o subtema existe.
3. Los prerrequisitos no forman ciclos.
4. Todo subtema tiene presentación, al menos 1 referencia, 1 consigna y 1 pregunta en el cuestionario.
5. Toda unidad tiene descripción, glosario y cuestionario.
6. `parteVerificada: false` solo con `parteTipo: completo`.
7. Todo recurso tiene `verificadoEn`. **Aviso** si pasaron más de 180 días.
8. Los términos usados en presentaciones están declarados en el subtema.
9. Las definiciones de glosario solo usan términos existentes.
10. Una unidad no se publica con `estadoRevision: borrador`.

## 8. Progreso del estudiante **[Propuesta]**
Se guarda en el navegador, con exportar e importar un archivo.

```json
{
  "version": 1,
  "subtemas": { "e1-http-ciclo-peticion": { "estado": "completado", "fecha": "2026-12-14" } },
  "cuestionarios": { "e1-http": [ { "fecha": "2026-12-16", "aciertos": 8, "total": 10 } ] },
  "etapas": { "e0": { "pruebaDeEtapa": "aprobada", "fecha": "2026-12-18" } }
}
```

| Nivel | Estados |
|---|---|
| Subtema | `no-iniciado`, `en-estudio`, `completado` |
| Unidad | Historial de resultados del cuestionario (solo repaso) |
| Etapa | `pruebaDeEtapa`: `pendiente` o `aprobada` |

Los estados son tuyos: la app **no corrige** consignas ni pruebas. La aprobación de la etapa la registrás vos, y se respalda con la defensa oral y la prueba sin IA.

## 9. Ejemplo completo con recursos ya verificados

**`datos/recursos.yaml`**
```yaml
- id: pro-git
  titulo: Pro Git
  autor: Scott Chacon y Ben Straub
  tipo: libro
  url: https://git-scm.com/book/en/v2
  costo: gratis
  licencia: CC BY-NC-SA 3.0
  nivel: no-verificado
  etapas: [e0]
  estadoVerificacion: verificado
  verificadoEn: 2026-11-28
  notas: La web lo rotula "2nd Edition (2014)" pero el contenido recibe correcciones posteriores.
```

**`datos/glosario.yaml`**
```yaml
- id: commit
  termino: Commit
  definicion: Un registro guardado del estado de tu proyecto en un momento dado, con un mensaje que explica qué cambió. Podés volver a cualquier commit anterior.
  ejemplo: Después de corregir un error, guardás un commit con el mensaje "Corrige el cálculo del total".
  vease: [repositorio]
```

**`subtemas/commits-basicos/subtema.md`** (metadatos)
```yaml
id: e0-git-commits-basicos
unidad: e0-git
titulo: Registrar cambios con commits
orden: 1
nivel: F
requiere: []
terminos: [commit, repositorio]
minutosEstimados: 90
estadoRevision: borrador
referencias:
  - recurso: pro-git
    parteTipo: capitulo
    parte: "Capítulo 2: Git Basics"
    parteVerificada: true
    obligatoria: true
    motivo: Es la referencia completa del flujo básico.
consignas:
  - tipo: explicar
    enunciado: Explicá con tus palabras qué guarda un commit y por qué existe.
  - tipo: romper
    enunciado: Hacé un cambio que no querés y recuperá el estado anterior.
```

**`subtemas/commits-basicos/presentacion.md`** (fragmento)
```markdown
# Registrar cambios con commits
Etapa 0 · 90 min · Nivel F

---

## ¿Qué problema resuelve?
Sin control de versiones, "volver atrás" significa copiar carpetas.

Note: Preguntar al estudiante cómo lo resuelve hoy.

---

## Lectura
{{ref:pro-git}} — Capítulo 2: Git Basics
```

**`cuestionario.yaml`**
```yaml
unidad: e0-git
preguntas:
  - id: q1
    subtema: e0-git-commits-basicos
    enunciado: ¿Para qué sirve un commit?
    opciones:
      - { id: a, texto: Para guardar un registro del estado del proyecto con un mensaje }
      - { id: b, texto: Para subir el código a internet }
      - { id: c, texto: Para borrar archivos del proyecto }
      - { id: d, texto: Para instalar Git }
    correcta: a
    explicacion: Un commit guarda el estado del proyecto en un momento dado. Subirlo a un servidor es otro paso.
```

Este ejemplo es solo para fijar el formato; **no es contenido final**.

## 10. Pendiente
| Tema | Qué falta |
|---|---|
| reveal.js | Confirmar versión actual y comportamiento del plugin de Markdown |
| Diagramas | Probar que Mermaid funciona dentro de reveal.js y Astro |
| Referencias entre colecciones | Verificar en la documentación de Astro cómo se declaran relaciones entre colecciones |
| Sintaxis propia | Se implementa al construir la plataforma |
| Cantidad de preguntas | Validar 8 a 12 por unidad |

*Cambios v0.2: confirmadas las decisiones de formato de presentación y de estados de progreso.*
*v0.1: documento inicial.*
