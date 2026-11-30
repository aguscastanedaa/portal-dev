# Prueba final: Gestor de ventas
**Especificación de requisitos v1.0 — CONGELADA el 2026-11-28**

> Estado: **congelada**. No se quitan ni se suavizan requisitos. Los cambios solo se aceptan por acuerdo explícito y quedan registrados al final.
> Los valores marcados con **[validar]** (plazo y umbrales de rendimiento) se pueden renegociar con registro al acercarse la prueba.

---

## 1. Objetivo de la prueba
Comprobar que, al terminar el recorrido (E0–E9), podés **diseñar, construir, desplegar y defender** un sistema completo **por tu cuenta**, usando tu propio conocimiento.

## 2. Reglas de la prueba
| Tema | Regla |
|---|---|
| IA | Sin agentes ni generación de código (funciones, módulos o archivos). Solo para **entender** un concepto o un error, sin que escriba código. |
| Registro | Anotás cada consulta a IA: qué preguntaste y por qué. |
| Consultas permitidas | Documentación oficial, tus apuntes y presentaciones, búsqueda de errores y foros. |
| Plazo | **6 a 8 semanas [validar]** desde el inicio, con fecha de inicio escrita. |
| Decisiones | Todas las tecnologías y la arquitectura las elegís vos y las **justificás en ADRs**. |
| Aprobación | Requisitos cumplidos + despliegue funcionando + tests + documentación propia + defensa oral (§9). |

## 3. Contexto del sistema
Un comercio minorista con **dos sucursales** necesita registrar ventas, controlar su stock y ver cómo le va. Lo usan tres tipos de personas:

| Rol | Qué hace |
|---|---|
| **Administrador** | Gestiona usuarios, sucursales, catálogo, precios y ve todos los reportes. |
| **Gerente de sucursal** | Gestiona el stock y la caja de su sucursal y ve los reportes de esa sucursal. |
| **Vendedor** | Registra ventas en su sucursal y consulta el catálogo y el stock. |

**Fuera de alcance:** cobros reales con tarjeta, facturación fiscal real, multi-empresa, aplicación móvil nativa y cualquier obligación de usar microservicios. Los medios de pago se **registran**, no se procesan.

## 4. Requisitos funcionales
Prioridad: **O** = obligatorio para aprobar · **X** = extendido (opcional; suma si hay tiempo, pero no reemplaza a un obligatorio).

### 4.1 Usuarios y acceso
| ID | Requisito | Prio. |
|---|---|---|
| RF-01 | Iniciar y cerrar sesión; la sesión expira. | O |
| RF-02 | Tres roles con permisos distintos, validados **siempre en el servidor**. | O |
| RF-03 | El administrador crea, edita y desactiva usuarios y los asigna a una sucursal. | O |
| RF-04 | Registro de auditoría de acciones sensibles (cambios de precio, anulaciones, ajustes de stock): quién, cuándo, qué. | O |
| RF-05 | Cambio de contraseña por el propio usuario. | O |

### 4.2 Catálogo
| ID | Requisito | Prio. |
|---|---|---|
| RF-10 | ABM de productos: código único (SKU), nombre, categoría, costo, precio, estado. | O |
| RF-11 | Búsqueda y filtrado de productos con paginación. | O |
| RF-12 | Los cambios de precio **no alteran** ventas anteriores (se conserva el precio al momento de la venta). | O |
| RF-13 | Importación de productos desde CSV con reporte de errores por fila. | X |

### 4.3 Stock
| ID | Requisito | Prio. |
|---|---|---|
| RF-20 | Stock por producto y por sucursal. | O |
| RF-21 | Todo cambio de stock es un **movimiento** registrado (ingreso, venta, anulación, ajuste). El stock actual se deriva de los movimientos. | O |
| RF-22 | El stock **nunca** puede quedar negativo. | O |
| RF-23 | Stock mínimo por producto y listado de productos bajo el mínimo. | O |
| RF-24 | Transferencia de stock entre sucursales. | X |
| RF-25 | Órdenes de compra a proveedores que ingresan stock al recibirse. | X |

### 4.4 Ventas
| ID | Requisito | Prio. |
|---|---|---|
| RF-30 | Registrar una venta con varios ítems, cantidades y descuento por ítem o total. | O |
| RF-31 | Medios de pago: efectivo, tarjeta y transferencia (solo registro); se admiten pagos combinados. | O |
| RF-32 | Cada venta descuenta stock de su sucursal **en la misma operación**: o ocurre todo o no ocurre nada. | O |
| RF-33 | Numeración correlativa **sin saltos ni repetidos** por sucursal. | O |
| RF-34 | Anular una venta (solo gerente o administrador): revierte el stock y queda auditada. | O |
| RF-35 | Comprobante de la venta, imprimible o descargable. | O |
| RF-36 | Clientes opcionales con historial de compras. | X |
| RF-37 | Cuenta corriente de clientes (venta a crédito, pagos parciales, saldo). | X |

### 4.5 Caja
| ID | Requisito | Prio. |
|---|---|---|
| RF-40 | Apertura y cierre de caja por turno y sucursal, con monto inicial. | O |
| RF-41 | Solo se vende con una caja abierta en esa sucursal. | O |
| RF-42 | Al cerrar, arqueo: total esperado por medio de pago vs. total declarado, y diferencia. | O |

### 4.6 Reportes y notificaciones
| ID | Requisito | Prio. |
|---|---|---|
| RF-50 | Ventas por período, sucursal, vendedor y producto; productos más vendidos; margen. | O |
| RF-51 | Los reportes pesados se **generan en segundo plano** y se descargan cuando están listos (CSV). | O |
| RF-52 | Alerta de stock mínimo (en la app y/o por email). | O |
| RF-53 | Resumen diario programado (ventas del día) enviado por email. | X |
| RF-54 | Integración con un servicio externo (puede ser uno que simules vos, con fallas intermitentes), por ejemplo para "emitir comprobante electrónico". | X |

## 5. Requisitos no funcionales
Son la parte que más evalúa criterio de ingeniería. Todos son **obligatorios**.

### 5.1 Corrección y consistencia
| ID | Requisito |
|---|---|
| RNF-01 | **Concurrencia:** con 10 unidades en stock y 50 ventas simultáneas de 1 unidad, se confirman exactamente 10, el stock final es 0 y nunca es negativo. Debe demostrarse con una prueba automatizada. |
| RNF-02 | **Idempotencia:** reenviar la misma solicitud de crear venta (por reintento o doble clic) no duplica la venta ni el descuento de stock. |
| RNF-03 | **Invariantes:** en todo momento, stock actual = suma de sus movimientos; el total de una venta = suma de sus ítems menos descuentos. |
| RNF-04 | Operaciones críticas atómicas (venta + movimientos + numeración). |

### 5.2 Rendimiento **[validar]**
Con un conjunto de datos de prueba de 20 000 productos y 500 000 ventas (generado por un script tuyo):
| ID | Requisito |
|---|---|
| RNF-10 | Búsqueda de productos: p95 < 300 ms. |
| RNF-11 | Crear una venta: p95 < 500 ms con 20 usuarios concurrentes. |
| RNF-12 | Reporte de ventas por período: no bloquea la app y las consultas usadas están respaldadas por índices **justificados con el plan de ejecución**. |
| RNF-13 | Si usás caché, definís qué se cachea, durante cuánto y **cómo se invalida**; si no la usás, justificás por qué no hizo falta. |

Las mediciones se hacen con una herramienta de prueba de carga y los resultados se guardan en el repositorio.

### 5.3 Seguridad
| ID | Requisito |
|---|---|
| RNF-20 | Contraseñas almacenadas con un algoritmo adecuado (hash lento con sal). Nunca en claro. |
| RNF-21 | Autorización en el servidor en **cada** endpoint; el frontend nunca es la barrera. |
| RNF-22 | Validación de toda entrada; protección contra inyección SQL, XSS y CSRF según la estrategia de sesión elegida. |
| RNF-23 | Limitación de intentos en el inicio de sesión. |
| RNF-24 | Secretos y configuración fuera del repositorio. |
| RNF-25 | HTTPS en el despliegue. |
| RNF-26 | Revisión propia contra el OWASP Top 10, documentada con qué se hizo para cada punto aplicable. |

### 5.4 Resiliencia
| ID | Requisito |
|---|---|
| RNF-30 | Si falla un servicio de apoyo (email, cola o servicio externo), **la venta no se pierde ni se bloquea**. |
| RNF-31 | Las tareas en segundo plano se reintentan con espera creciente y tienen un destino claro para lo que falla definitivamente. |
| RNF-32 | Cierre ordenado del servidor: no corta operaciones en curso. |

### 5.5 Observabilidad y operación
| ID | Requisito |
|---|---|
| RNF-40 | Logs estructurados con un identificador de correlación por petición. |
| RNF-41 | Métricas básicas: cantidad de peticiones, errores y latencia. |
| RNF-42 | Endpoint de salud que distingue "vivo" de "listo". |
| RNF-43 | Todo el entorno se levanta con **un solo comando** (contenedores). |
| RNF-44 | Migraciones de base de datos versionadas y reproducibles. |
| RNF-45 | Pipeline de CI que corre análisis estático, tests y build en cada cambio; el despliegue es automatizado. |
| RNF-46 | **Backup y restauración probados**: restaurás un respaldo en un entorno limpio y verificás los datos. |

### 5.6 Calidad y mantenibilidad
| ID | Requisito |
|---|---|
| RNF-50 | TypeScript en modo estricto. |
| RNF-51 | Arquitectura con responsabilidades separadas; **las reglas de negocio no dependen** del framework web ni de la base de datos. |
| RNF-52 | Tests unitarios de las reglas de dominio críticas, de integración de la API con base de datos real y al menos un flujo end-to-end (venta completa). |
| RNF-53 | Frontend en React con manejo visible de errores y estados de carga, y usable en pantalla de celular. |

## 6. Documentación propia (obligatoria)
| Entregable | Contenido mínimo |
|---|---|
| README | Qué es, cómo levantarlo, cómo correr los tests |
| Diagramas | Contexto, componentes, modelo de datos y secuencia de "crear una venta" |
| ADRs | **Al menos 8** decisiones: qué elegiste, alternativas, consecuencias |
| Mapa de requisitos | Para cada RF y RNF, dónde y cómo se cumple |
| Informe de carga | Datos de prueba, herramienta, resultados y qué cambiaste a partir de ellos |
| Runbook | Qué hacer si cae la base, la cola o el servidor |
| Registro de IA | Cada consulta realizada (§2) |

## 7. Qué evalúa cada etapa
| Etapa | Se ve en |
|---|---|
| E0 | Repositorio, flujo de Git, entorno reproducible |
| E1 | HTTP bien usado, códigos de estado, HTTPS, diagnóstico de problemas de red |
| E2 | Modelo de datos, restricciones, índices, transacciones (RF-21/32/33, RNF-01/03/04/12) |
| E3 | Diseño del dominio, tests (RNF-50/51/52) |
| E4 | API, capas, autenticación y autorización, validación y errores (§4.1, RNF-20 a 26) |
| E4b | Frontend y su relación con el backend (RNF-53) |
| E5 | Concurrencia y comportamiento del proceso (RNF-01, RNF-32) |
| E6 | Caché, cola y worker, contenedores, CI/CD, logs y métricas (RF-51, RNF-13, 31, 40 a 46) |
| E7 | Arquitectura y ADRs (RNF-51, §6) |
| E8 | Idempotencia, consistencia, fallos parciales, capacidad (RNF-02, RNF-10 a 12, RNF-30) |
| E9 | El uso de IA registrado y defendido en §9; no se evalúa con una funcionalidad |

## 8. Criterios de aprobación
1. **Todos los requisitos O y todos los RNF** cumplidos, con evidencia en el mapa de requisitos.
2. Despliegue funcionando y accesible.
3. Tests y pipeline en verde.
4. Documentación completa (§6).
5. **Defensa oral** aprobada (§9).

Los requisitos **X** no compensan un obligatorio incumplido: suman, pero no sustituyen.

## 9. Defensa oral
Conmigo, en el chat. Las preguntas **no se publican** de antemano. Se recorre el sistema y se te pide justificar decisiones y razonar ante fallas: modelo de datos, concurrencia, seguridad, fallos de servicios, escalado, costos.
- Aprobada: podés explicar y justificar lo que construiste, y razonar ante casos nuevos.
- No aprobada: los temas donde no pudiste justificar vuelven a estudio y se repite la defensa.

El límite de esta defensa: yo no puedo verificar lo que hiciste fuera de este chat. Por eso evalúa **comprensión**, no autoría.

## 10. Datos de prueba
Un script propio genera el conjunto de datos de §5.2 (productos, ventas y movimientos coherentes entre sí). Parte de la prueba es decidir cómo hacerlo bien.

## 11. Congelamiento y cambios
- Versión v1.0 congelada al aprobarla.
- Cambios solo por acuerdo explícito, registrados abajo con fecha y motivo.
- No se pueden quitar ni bajar de prioridad requisitos obligatorios.

**Registro de cambios:**
- 2026-11-28: v1.0 aprobada y congelada.
