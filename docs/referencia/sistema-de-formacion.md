# Sistema de Formación en Ingeniería de Software
**Documento de diseño v0.2 — fase de análisis (sin desarrollo)**

> **[Propuesta]** = hipótesis mía a validar. **[Pendiente]** = falta una decisión o verificación. Lo demás está decidido.

---

## 1. Propósito
Pasar de "saber escribir código" a **entender, diseñar y tomar decisiones de ingeniería sobre sistemas completos**, y comprobarlo construyendo una aplicación completa solo, con poca IA.

## 2. Principios
| Principio | Implica |
|---|---|
| Fundamentos antes que tecnologías | HTTP, SQL, concurrencia y trade-offs no caducan; los frameworks sí. |
| Cada tecnología responde a un problema | Nada entra sin explicar qué resuelve y qué alternativas hay. |
| Contenido real y verificable | Cada afirmación técnica importante se apoya en una fuente de la bibliografía; se consulta documentación vigente antes de escribir. |
| Dominio, no consumo | Se avanza al aprobar pruebas, no al terminar videos (§9). |
| Pocos recursos que se complementen | Sin solapamientos. Ninguno entra sin verificar. |
| Contenido primero, plataforma después | La app es un contenedor; el valor es el contenido. |

## 3. Alcance
**Dentro:** roadmap con dependencias; catálogo de bibliografía; unidades con subtemas; presentaciones reveal.js maximizables; consignas; glosario; cuestionario de repaso por unidad; progreso guardado.
**Fuera:** laboratorio de ejercicios en la app, ejecución de código en la app, multiusuario, pantalla de progreso aparte.

## 4. Punto de partida y disponibilidad
- Primer año de Ingeniería en Informática; la facultad cubrirá estos temas más adelante. El objetivo es llegar con ventaja y reforzarlos después.
- Experiencia previa en frontend, backend y bases de datos, con lagunas conceptuales.
- Primer tramo intensivo en vacaciones: ~3 meses, ≥3 h diarias, ~5 días/semana (~190 h).
- **[Propuesta]** Sesión de 3 h: 45 min repaso, 90 min estudio/lectura, 45 min práctica o explicación escrita.

## 5. Arquitectura de información
```
Roadmap ── etapas (E9 = IA)
Bibliografía ── catálogo único de recursos
Unidades ── listado → detalle de unidad → subtema → presentación (maximizable)
                                          └→ cuestionario de la unidad
Glosario ── términos centrales, referenciados desde unidades y subtemas
```
Progreso: estado por subtema guardado en el navegador, con exportar/importar. **Sin pantalla de progreso aparte.**

### Pantallas (maqueta aprobada)
Roadmap · Bibliografía · Listado de unidades · Detalle de unidad (descripción, subtemas con presentación, bibliografía y consigna, cuestionario) · Subtema con presentación · Presentación maximizada · Cuestionario.

## 6. Modelo de contenido
**Etapa → Unidad → Subtema** (presentación, referencias, consignas, glosario). La unidad tiene descripción, glosario y cuestionario.

### 6.1 Ficha de un subtema
Qué es · Qué problema resuelve · Cómo funciona · Cómo se relaciona · Cuándo se usa · Cuándo no · Ejemplo práctico · Implementación · Errores frecuentes · Conocimientos previos.

### 6.2 Presentación (reveal.js)
Portada → Motivación (el problema) → Concepto con diagramas → En el sistema completo → Ejemplo guiado → Lectura referenciada → Consignas → Errores y trade-offs → Cierre y conexión con lo siguiente.

### 6.3 Referencias a bibliografía
Recurso del catálogo + parte exacta (capítulo, páginas, minutos o "completo") + motivo + obligatoria/opcional. Si no se puede verificar la parte exacta, no se cita.

### 6.4 Consignas
Enunciados que se resuelven **fuera de la app**. La app no los corrige ni los guarda. Tipos: explicar, dibujar, predecir ("¿qué pasa si…?"), romper y diagnosticar, implementar.

### 6.5 Glosario
**Un archivo central** de términos con id; unidades y subtemas los referencian (sin duplicar). Definiciones claras para principiantes, con ejemplo breve. Página global buscable.

### 6.6 Cuestionario de unidad
Opción múltiple sobre todos los conceptos de la unidad. Solo repaso y señal; no es el criterio de avance.

### 6.7 Ejemplos de código
**TypeScript, Node y React.** Excepción **[Propuesta]**: E5 (procesos, hilos, memoria) necesita ejemplos más cercanos al sistema operativo, porque Node oculta parte del problema.

## 7. Modelo de datos conceptual
| Entidad | Atributos clave |
|---|---|
| Etapa | id, nombre, objetivo, orden, prerrequisitos, profundidad, prueba de etapa |
| Unidad | id, etapa, descripción, orden, términos de glosario |
| Subtema | id, unidad, prerrequisitos, nivel (P/F/C), presentación, términos |
| Recurso | id, tipo, título, autor, enlace, costo, verificado_en |
| Referencia | subtema, recurso, parte exacta, obligatoria/opcional, motivo |
| Término | id, nombre, definición, ejemplo |
| Consigna | subtema, tipo, enunciado |
| Pregunta | unidad, enunciado, opciones, correcta, explicación |
| Progreso | subtema, estado, fechas, resultado de cuestionario |

Contenido estático y versionable; progreso como estado del usuario, separado. **[Propuesta]** El build falla si una referencia apunta a un recurso o término inexistente.

## 8. Niveles de profundidad
| Nivel | Significa | Prueba |
|---|---|---|
| **P** Profundo | Entiendo cómo funciona por dentro y lo implemento | Lo construyo sin guía y lo depuro |
| **F** Funcional | Lo uso con criterio y diagnostico fallas | Lo integro y justifico la decisión |
| **C** Conceptual | Sé qué es, qué resuelve y cuándo conviene | Lo explico y comparo alternativas |

## 9. Verificación del dominio
| Mecanismo | Qué prueba | Dónde |
|---|---|---|
| Cuestionario de unidad | Recuerdo y reconocimiento. **Señal, no permiso.** | App |
| Explicación escrita | Explicar sin apuntes, con diagrama propio | Repositorio de notas propio |
| **Prueba de etapa sin IA** | Construir algo desde cero, con tiempo limitado | Fuera de la app |
| Defensa oral | Justificar decisiones ante "¿y si falla X?" | Chat con el mentor |

**Regla de paso (aceptada):** no se avanza de etapa sin aprobar la prueba sin IA. **[Pendiente]** definir criterios de aprobación y reglas de la prueba (tiempo, qué se puede consultar) etapa por etapa.

**[Propuesta]** Durante el estudio, la IA se usa como tutor y revisor, no como generador del código que se está aprendiendo.

## 10. Roadmap v0.2
| Etapa | Contenido | Req. | Prof. |
|---|---|---|---|
| E0 | Terminal, Linux, Git | — | F |
| E1 | Redes, TCP/IP, DNS, HTTP/HTTPS, TLS | E0 | P |
| E2 | Modelado, SQL, índices, transacciones | E0 | P |
| E3 | Diseño de software, SOLID, patrones, testing | — | P |
| E4 | Backend: petición, REST, capas, auth, errores | E1 E2 E3 | P |
| E4b | Frontend ↔ backend, estado, routing, CSR/SSR | E4 | F |
| E5 | SO, procesos, hilos, concurrencia | E0 E1 | P/F |
| E6 | Caché, Redis, colas, workers, Docker, CI/CD, observabilidad básica | E4 E5 | F |
| E7 | Arquitecturas, hexagonal/clean, DDD (conceptual), ADRs | E3 E4 E6 | C |
| E8 | Distribuidos, replicación, consistencia, CAP, diseño a escala | E2 E5 E6 E7 | C |
| E9 | IA en el desarrollo (§12) | E3 E4 | P en evaluación |

**Capas transversales:** seguridad (desde E1), IA crítica (desde E0), documentación técnica (desde E1).

### Plan de los primeros 3 meses (≈190 h, estimaciones a ajustar)
| Semanas | Etapa | Horas |
|---|---|---|
| 1 | E0 | 15 |
| 2–3 | E1 | 30 |
| 4–5 | E2 | 35 |
| 6–7 | E3 | 35 |
| 8–10 | E4 | 50 |
| 11–12 | E4b + proyecto integrador | 20 |
| 13 | Colchón y repaso | — |

E5–E9 quedan para después, a menor ritmo compatible con la facultad. Si una prueba de etapa no se aprueba, el calendario se corre, no se saltea.

## 11. Stack de la plataforma
| Capa | Propuesta |
|---|---|
| Framework | **Astro** (elegido) |
| Contenido | Markdown con metadatos |
| Presentaciones | reveal.js |
| Bibliografía y glosario | Archivos de datos con ids |
| Cuestionarios | Datos estáticos |
| Progreso | Almacenamiento del navegador + exportar/importar |
| Despliegue | Hosting estático |

Sin backend, base de datos ni autenticación: no hay un problema que los justifique. Si se necesita sincronizar entre dispositivos, ahí se evalúa un backend y se documenta en un ADR. **[Pendiente]** verificar versiones y documentación vigente de cada herramienta antes de empezar.

## 12. Etapa final: IA en el desarrollo
Se enseñan **en profundidad los fundamentos estables** y se apoya lo cambiante en documentación oficial con fecha de verificación.

| Área | Conceptos |
|---|---|
| Modelos | LLM, tokens, ventana de contexto, parámetros, límites, alucinaciones, costos y latencia |
| Interacción | Prompting, ingeniería de contexto, instrucciones de sistema, salida estructurada |
| Herramientas | Tool use / function calling |
| Agentes | Bucle agéntico, planificación, subagentes, memoria, permisos, autonomía |
| Ecosistema | MCP, skills, tareas, integraciones, asistentes en IDE y línea de comandos |
| Conocimiento externo | Embeddings, RAG, bases vectoriales |
| Flujos | Desarrollo guiado por especificaciones, TDD con IA, revisión de código generado |
| Calidad | Evaluación de salidas, evals, pruebas del código generado |
| Seguridad | Prompt injection, fuga de secretos, permisos, privacidad |
| Gobernanza | Licencias, propiedad, políticas |

**[Pendiente]** "TODOS los conceptos" no es un conjunto cerrado: fijar un corte con fecha y revisarlo.

## 13. Proyectos
- **Prueba final (decidido):** un **gestor de ventas** construido solo, con poca IA, tras completar el recorrido. Es distinto de Ritmo. Requisitos, reglas, criterios de aprobación y defensa oral: ver `requisitos-gestor-de-ventas.md` (v1.0 congelada el 2026-11-28).
- **Proyectos integradores por etapa:** pequeños, según §10.
- **Ritmo:** caso de estudio de arquitectura (capas, dominio aislado).
- **Sin laboratorio (decidido):** durante el recorrido solo hay consignas y pruebas de etapa. El gestor de ventas se desarrolla **al terminar todo el aprendizaje (E0–E9)**, para comprobar si lo aprendido alcanza para defenderse solo.
- **[Propuesta]** Escribir y congelar los requisitos del gestor **ahora**, antes de estudiar, para que la prueba no se adapte a lo que ya se sabe.

## 14. Producción del contenido y recursos
1. Se escribe **unidad por unidad**, justo antes de estudiarla, empezando por E0–E2.
2. Antes de cada unidad: verificar recursos y consultar documentación vigente.
3. La presentación guía; la profundidad real está en los libros y cursos que referencia.
4. "Completo" significa completo según el nivel (P/F/C), no exhaustivo.
5. El estudiante revisa críticamente: detectar un error es parte del aprendizaje.
6. Verificar enlace, costo, cobertura y fecha de cada recurso antes de incorporarlo.

**Candidatos sin verificar:** Hussein Nasser, MIT Missing Semester, Full Stack Open, CMU Database Systems, ByteByteGo, *Fundamentals of Software Architecture*, *Designing Data-Intensive Applications*, *The Pragmatic Programmer*. Posibles solapamientos a comprobar: FoSA vs DDIA; Full Stack Open vs experiencia web previa.

## 15. Riesgos
| Riesgo | Mitigación |
|---|---|
| Agotamiento por intensidad | 5 días, colchón, semana 13 de repaso |
| Dedicar más tiempo a la plataforma que a estudiar | Contenido antes que app |
| Errores o desactualización del contenido | Fuentes verificadas, revisión crítica, fechas |
| Avanzar por completar y no por dominar | Pruebas de etapa sin IA |
| Querer cubrir todo | Niveles P/F/C y calendario por etapas |
| Contenido de IA obsoleto | Fundamentos estables + documentación fechada |

## 16. Decisiones
**Tomadas:** secciones y pantallas de la maqueta; Astro; TypeScript, Node y React para ejemplos; glosario central; consignas fuera de la app; cuestionario solo de repaso; IA como etapa E9; gestor de ventas como prueba final; prueba de etapa sin IA como condición de avance; sin laboratorio, con el gestor de ventas construido al terminar todo el recorrido; 3 meses intensivos de ≥3 h/día.

**Pendientes:** criterios y reglas de cada prueba de etapa ·  corte de contenido de IA · verificación de recursos y de versiones de herramientas · estimaciones reales de horas por etapa.

## 17. Fases
| Fase | Contenido | Estado |
|---|---|---|
| 0. Análisis y diseño | Este documento y la maqueta | **Casi cerrada** |
| 1. Contenido | Recursos verificados + unidades de E0–E2 en Markdown | Pendiente |
| 2. Plataforma | App en Astro | Pendiente |
| 3. Expansión | Resto de unidades, E9 | Pendiente |

---
*Cambios v0.2: sin laboratorio de ejercicios ni pantalla de progreso; consignas externas; glosario; cuestionario de repaso; plan de 3 meses; prueba de etapa sin IA; gestor de ventas; stack de la plataforma; sin laboratorio y app final al terminar todo el aprendizaje.*
