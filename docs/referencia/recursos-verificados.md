# Catálogo de recursos verificados
**Verificación realizada el 2026-11-28. Alcance: E0 y E1.**

> Regla: solo figura lo que vi en la fuente. Lo que no pude comprobar está marcado **[no verificado]**. Los precios de cursos pagos cambian y no se verificaron.

---

## 1. The Missing Semester of Your CS Education (MIT)
| Campo | Detalle |
|---|---|
| Enlace | https://missing.csail.mit.edu/ |
| Quién | Anish, Jon y Jose (MIT). Edición 2026 dictada en enero de 2026 |
| Costo | Gratis. Materiales con licencia CC BY-NC-SA |
| Formato | Notas de cada clase + videos (lista de reproducción 2026 en YouTube, enlazada desde la web oficial) |
| Clases 2026 | 1) Introducción al shell · 2) Entorno de línea de comandos · 3) Entorno de desarrollo y herramientas · 4) Depuración y profiling · 5) Control de versiones y Git · 6) Empaquetado y entrega de código · 7) Agentic Coding · 8) Más allá del código · 9) Calidad de código |
| Nota | La edición 2026 integra el uso de herramientas de IA dentro de cada clase; no tiene una clase de IA aparte |
| No cubre | Redes, HTTP, bases de datos, internals de Linux **[no verificado en detalle]** |
| Nivel requerido | **[no verificado]** en la web oficial |
| Traducción al español | Existe una comunitaria, **no revisada por el equipo del curso** según su propia web |
| Uso propuesto | **E0:** clases 1, 2, 3 y 5. **Después:** 4 (E3/E6), 6 y 9 (E3/E6). **E9:** clase 7 |

## 2. Pro Git (Scott Chacon y Ben Straub)
| Campo | Detalle |
|---|---|
| Enlace | https://git-scm.com/book/en/v2 |
| Costo | Gratis en línea. Licencia CC BY-NC-SA 3.0. Versión impresa pagada aparte |
| Estructura vista | 1 Primeros pasos · 2 Fundamentos de Git · 3 Ramas · … · 7 Herramientas (incluye "Reset Demystified" y "Advanced Merging") · 8 Personalización · 9 Git y otros sistemas · 10 **Git Internals** (objetos, referencias, packfiles, transferencia) |
| Nota | La web lo rotula "2nd Edition (2014)", pero el contenido en línea tiene correcciones de contribuyentes posteriores |
| Uso propuesto | **E0:** capítulos 1 a 3. **Opcional en profundidad (P):** capítulo 10 |
| Capítulos 4 a 6 | **[no verificado]** su contenido exacto en esta sesión |

## 3. MDN Web Docs — Guías de HTTP
| Campo | Detalle |
|---|---|
| Enlaces | https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview y https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages |
| Costo | Gratis |
| Cubre | Qué es HTTP, cliente-servidor, extensibilidad, estructura de mensajes (línea inicial, headers, cuerpo), uso de herramientas como la pestaña Network y curl, diferencias con HTTP/2 |
| No cubre | **[no verificado]** TCP/IP, DNS ni TLS en profundidad; no se espera que lo haga |
| Uso propuesto | **E1:** unidad "HTTP y HTTPS", subtemas de ciclo de petición, métodos y headers |

## 4. Hussein Nasser — Fundamentals of Networking for Effective Backend Design (Udemy)
| Campo | Detalle |
|---|---|
| Enlace | https://www.udemy.com/course/fundamentals-of-networking-for-effective-backend-design |
| Costo | **Pago** en Udemy. Precio **[no verificado]** |
| Temas listados en la página | Protocolos IP, TCP y UDP; por qué se lentifican peticiones y respuestas; elegir protocolo para el backend; inspección de tráfico con Wireshark y tcpdump; servidores TCP y UDP en JavaScript y C; redes con Docker |
| DNS y TLS | Aparecen en resúmenes de terceros (OpenCourser). **[no verificado]** en el temario oficial |
| Nivel | **[no verificado]** con precisión |
| Uso propuesto | **E1**, como complemento práctico. Comprobar el temario completo antes de comprarlo |

## 5. The Linux Command Line (William Shotts)
| Campo | Detalle |
|---|---|
| Enlace | https://linuxcommand.org/ (edición de Internet gratuita) |
| Costo | Edición de Internet gratuita en PDF, con licencia Creative Commons. Edición impresa de No Starch Press, paga |
| Nivel | Principiante (según O'Reilly) |
| Estructura vista | Parte I: aprender el shell (cap. 1 "¿Qué es el shell?", cap. 2 "Navegación") · Parte II: configuración y entorno (variables de entorno, scripts de inicio) · Parte IV: scripts de shell |
| No verificado | Contenido exacto de los capítulos de permisos, procesos y sistema de archivos; la versión de la edición gratuita más reciente |
| Solapamiento | Con la clase 1 del Missing Semester (shell). Usar el libro como referencia, no leerlo completo en paralelo |
| Uso propuesto | **E0:** referencia para Linux y shell |

## 6. High Performance Browser Networking (Ilya Grigorik)
| Campo | Detalle |
|---|---|
| Enlace | https://hpbn.co |
| Costo | Gratis en línea (CC BY-NC-ND 4.0). Impreso, de O'Reilly (2013), pago |
| Nivel | Intermedio a avanzado (según O'Reilly) |
| Cubre (verificado) | Latencia y ancho de banda; TCP, UDP y TLS como base de rendimiento; HTTP/1.x; HTTP/2; optimización de entrega; XMLHttpRequest, Server-Sent Events, WebSocket y WebRTC |
| Limitación | Es de 2013. Un lector señala que parte del contenido quedó desactualizado. **[no verificado]** si cubre HTTP/3 |
| No verificado | Títulos y numeración exactos de los capítulos de TCP y TLS: confirmarlos en hpbn.co antes de citarlos |
| Uso propuesto | **E1:** capítulos de TCP, TLS y HTTP/1.x (lectura selectiva). **E4b:** WebSocket y SSE |

## 7. RFC 9110: HTTP Semantics (IETF)
| Campo | Detalle |
|---|---|
| Enlace | https://www.rfc-editor.org/rfc/rfc9110 |
| Costo | Gratis. Estándar de Internet, junio de 2022 (STD 97) |
| Qué es | Define la semántica común a HTTP/1.1, HTTP/2 y HTTP/3: métodos (sección 9), códigos de estado (sección 15), negociación de contenido (sección 12), ejemplo de intercambio (3.9) |
| Nivel | Especificación formal: **referencia, no lectura de corrido** |
| Uso propuesto | **E1:** consulta para subtemas de métodos y códigos de estado |

## 8. Cloudflare Learning Center: "What is DNS?"
| Campo | Detalle |
|---|---|
| Enlace | https://www.cloudflare.com/learning/dns/ |
| Costo | Gratis |
| Cubre | Qué es DNS, resolutor recursivo vs servidor autoritativo, los 8 pasos de una consulta, cachés |
| Advertencia | Es material de un proveedor comercial: sirve para entender, pero contrastar con una fuente neutral para los detalles |
| Uso propuesto | **E1:** unidad de redes (DNS) |

## 9. The Illustrated TLS 1.3 Connection
| Campo | Detalle |
|---|---|
| Enlace | https://tls13.xargs.org/ |
| Costo | Gratis. Código del repositorio con licencia MIT |
| Qué es | Un handshake TLS 1.3 completo explicado byte por byte, con código para reproducirlo |
| Nivel | Detallado: apto para profundizar (P), no como primera explicación |
| Uso propuesto | **E1:** subtema HTTPS y TLS, después de entender el concepto |

### Relacionado, para más adelante
**Fundamentals of Backend Engineering** (Hussein Nasser, Udemy): https://udemy.com/course/fundamentals-of-backend-communications-and-protocols. La página lo describe como de nivel intermedio-avanzado y recomienda hacer antes su curso de redes. Pago, precio **[no verificado]**. Uso posible: **E4**.

---

## 5. The Linux Command Line (William Shotts)
| Campo | Detalle |
|---|---|
| Enlace | https://linuxcommand.sourceforge.io/tlcl.php (página de la edición libre; el autor mantiene el sitio LinuxCommand.org) |
| Costo | **Gratis** la edición libre ("Seventh Internet Edition", 596 páginas) bajo licencia Creative Commons. La versión impresa de No Starch Press es paga |
| Estructura vista | Parte I: aprender el shell (cap. 1 ¿Qué es el shell?, cap. 2 Navegación…) · Parte II: configuración y entorno · … · Parte IV: scripts de shell |
| Cubre | Comandos básicos, navegación del sistema de archivos, entorno y configuración, programas clásicos de línea de comandos, scripting en Bash |
| No cubre | Redes; administración de servidores a fondo **[no verificado]** |
| Nivel | Pensado para usuarios nuevos de la línea de comandos; O'Reilly lo clasifica como principiante |
| Uso propuesto | **E0:** unidad "Terminal y Linux", como complemento de las clases 1 y 2 de Missing Semester |

## 6. High Performance Browser Networking (Ilya Grigorik)
| Campo | Detalle |
|---|---|
| Enlace | https://hpbn.co |
| Costo | **Gratis** en línea. Licencia CC BY-NC-ND 4.0 |
| Estructura vista | Networking 101 (latencia y ancho de banda, TCP, UDP, TLS) · Redes inalámbricas · HTTP (historia, HTTP/1.x, HTTP/2, optimización) · APIs del navegador (XHR, SSE, WebSocket, WebRTC) |
| Cubre | Cómo funcionan TCP y TLS (handshake, cadena de confianza, certificados) y cómo afectan el rendimiento; HTTP/1.x y HTTP/2 |
| No cubre | **DNS** y direccionamiento/enrutamiento IP: no aparecen en su tabla de contenidos |
| Advertencia | Publicado en 2013 (revisiones hasta 2015). **HTTP/3 es posterior** (RFC 9110 lo menciona). Algunas recomendaciones, por ejemplo la fijación de claves HPKP, pueden estar desactualizadas **[no verificado]** |
| Nivel | O'Reilly lo clasifica como intermedio-avanzado: tendrá que leerse con ayuda |
| Uso propuesto | **E1:** TCP, UDP, TLS y HTTP/1.x/2, **con contraste con fuentes más recientes** |

## 7. RFC 9110 — HTTP Semantics (IETF)
| Campo | Detalle |
|---|---|
| Enlace | https://www.rfc-editor.org/rfc/rfc9110.html |
| Costo | Gratis |
| Estado | Estándar de Internet (STD 97), junio de 2022; reemplaza a varios RFC anteriores de HTTP/1.1 |
| Cubre | Semántica común a HTTP/1.1, HTTP/2 y HTTP/3: métodos (sec. 9), negociación de contenido (sec. 12), códigos de estado (sec. 15), esquemas http y https |
| No cubre | La sintaxis de mensajes de HTTP/1.1 (RFC 9112) y el caché (RFC 9111), que están en documentos separados; HTTP/2 es el RFC 9113 y HTTP/3 el RFC 9114 (numeración confirmada en la guía "Evolution of HTTP" de MDN) |
| Nivel | Es un documento normativo, no didáctico |
| Uso propuesto | **E1:** consulta de referencia exacta para métodos y códigos de estado, no lectura completa |

## 8. Cloudflare Learning Center — What is DNS?
| Campo | Detalle |
|---|---|
| Enlace | https://cloudflare.com/learning/dns |
| Costo | Gratis |
| Cubre | Qué es DNS, resolutor recursivo vs servidor autoritativo, el recorrido de una consulta (unos 8 pasos), caché y tipos de consulta |
| Advertencia | Lo escribe una empresa que vende servicios de DNS. Es introductorio y puede tener sesgo comercial |
| No cubre | La especificación de DNS en profundidad **[no verificado]** |
| Uso propuesto | **E1:** unidad "Redes: TCP/IP y DNS", como introducción |

---

## 9. Computer Networking: Principles, Protocols and Practice (Olivier Bonaventure, UCLouvain)
| Campo | Detalle |
|---|---|
| Enlaces | 3.ª edición interactiva (versión beta): http://beta.computer-networking.info · repositorio: https://github.com/nrybowski/cnp3 · PDF libre de la edición anterior (282 páginas): https://www.textbookequity.org/bonaventure-computer-networking-principles-protocols-and-practice/ |
| Costo | **Gratis**. Licencia CC BY |
| Estructura (edición anterior) | Capa de aplicación · Capa de transporte · Capa de red · Capa de enlace y redes locales · Glosario |
| Cubre | Según la descripción de la propia universidad: HTTP, DNS, TCP, UDP, IPv6, BGP, RIP, OSPF, Ethernet y WiFi; incluye ejercicios y preguntas de opción múltiple. **Es la fuente que cubre direccionamiento y enrutamiento IP.** |
| No cubre | Según una reseña académica: seguridad, gestión de redes y protocolos de tiempo real |
| Advertencia | La edición libre en PDF es de 2011/2016; la 3.ª edición está marcada como beta. Los fundamentos cambian poco, pero los detalles de HTTP y TLS están desactualizados |
| Nivel | Texto universitario de introducción a nivel intermedio |
| Uso propuesto | **E1:** capas de transporte y de red (TCP, IP, direccionamiento, enrutamiento); capa de aplicación solo para DNS |

## 10. The Illustrated TLS 1.3 Connection
| Campo | Detalle |
|---|---|
| Enlace | https://tls13.xargs.org/ |
| Costo | Gratis. El código fuente del proyecto es MIT |
| Cubre | Un handshake TLS 1.3 completo explicado **byte por byte**: intercambio de claves, mensajes, extensiones, cifrado; el sitio tiene pestañas para TLS 1.2, DTLS y QUIC |
| No cubre | Teoría general de criptografía ni modelos de amenaza |
| Nivel | Avanzado para empezar: se recomienda leer antes el capítulo de TLS de *High Performance Browser Networking* |
| Uso propuesto | **E1:** subtema "HTTPS y TLS", como profundización (P) después de la lectura conceptual. Reemplaza lo desactualizado del libro de 2013 |

## 11. RFC 9114 — HTTP/3 (IETF)
| Campo | Detalle |
|---|---|
| Enlace | https://www.rfc-editor.org/rfc/rfc9114.html |
| Costo | Gratis |
| Estado | Estándar propuesto, junio de 2022 |
| Cubre | HTTP/3 como la misma semántica de HTTP sobre QUIC; reemplaza HPACK por QPACK; conexión, cierre, seguridad |
| No cubre | QUIC en sí (está en otro RFC, referenciado como [QUIC-TRANSPORT]; su número no lo verifiqué) |
| Nivel | Documento normativo, no didáctico |
| Uso propuesto | **E1:** referencia, no lectura. La lectura didáctica es la guía de MDN (ver 12) |

## 12. MDN — Evolution of HTTP
| Campo | Detalle |
|---|---|
| Enlace | https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Evolution_of_HTTP |
| Costo | Gratis |
| Cubre | Historia de HTTP/0.9, 1.0 y 1.1; reutilización de conexiones TCP; llegada de TLS; **la revisión de 2022 y su división en RFC 9110 (semántica), 9111 (caché), 9112 (HTTP/1.1), 9113 (HTTP/2) y 9114 (HTTP/3)** |
| No cubre | **[no verificado]** cuánto profundiza en HTTP/2 y HTTP/3 |
| Uso propuesto | **E1:** primera lectura del subtema de evolución de HTTP |

### Complemento opcional (contenido parcial verificado)
Diapositivas "HTTP/1 → HTTP/2 → HTTP/3 with QUIC", Universidad de Oslo, curso IN3230 (octubre de 2026): https://www.uio.no/studier/emner/matnat/ifi/IN3230/h26/kursmateriell/http2-and-quic.pdf. Vi su índice y fragmentos (historia de HTTP, HTTP/2, HTTP/3 y QUIC, 74 diapositivas). **No leí el PDF completo.** Son diapositivas de clase, sin la explicación del docente.

---

## Pendiente de verificar
| Etapa | Falta |
|---|---|
| E0 | Nada crítico por ahora |
| E1 | **Temario completo del curso de Hussein Nasser:** la página de Udemy bloqueó mi acceso, así que no pude verlo. Revisalo vos antes de comprarlo. Un explicador didáctico de QUIC (su RFC no lo verifiqué) |
| E2 | CMU Database Systems, un libro o curso de SQL y modelado, documentación del motor elegido |
| E3 a E8 | Todo |
