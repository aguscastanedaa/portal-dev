# ADR 013: Horas de E0 y corredor de navegador determinista (C6)

- Estado: propuesta (falta la revisión del usuario)
- Fecha: 2026-12-05
- Cambia: `horasEstimadas` de E0 (de 15 a 17,7) y el modo de abrir servidores y navegadores en `npm run test:navegador`. La especificación (`docs/referencia/`) no se tocó: sigue diciendo 15 h en la sección 7 («Horas de E0»); queda para el usuario actualizarla.

## Decisión 1: horas de E0

Cuenta con los minutos reales (`minutosEstimados`) de los 9 subtemas escritos:

| Subtema | Minutos |
|---|---|
| e0-terminal-shell-basico | 100 |
| e0-terminal-archivos-comandos | 100 |
| e0-terminal-redireccion-pipes | 100 |
| e0-terminal-permisos-procesos | 100 |
| e0-terminal-entorno-scripts | 90 |
| e0-git-concepto-config | 90 |
| e0-git-commits-historial | 100 |
| e0-git-ramas-merge | 100 |
| e0-git-remotos | 100 |
| **Suma** | **880 = 14,67 h → 14,7 h** |

Total: 14,7 h de núcleo + 2 h de prueba de etapa + 1 h de repaso y colchón = **17,7 h**. Sigue siendo una hipótesis (la especificación decía 12 h de núcleo, con 720 minutos, antes de la profundidad de v1.1.4).

- `content/etapas/e0.md`: `horasEstimadas: 17.7` y el texto de «Horas estimadas».
- Lo que depende de ese número: la página `/etapas/e0` («17.7 h estimadas») y el peso de E0 en el avance global (`avanceGlobal` pondera por horas; `/roadmap` y la barra lateral muestran ese porcentaje). Las demás etapas no se tocaron. No hay regla del validador ni prueba que compare horas con minutos: la cuenta no se verifica sola, hay que rehacerla cuando cambie un subtema.
- Las pruebas de `avanceGlobal` usan datos propios (15 y 30 h inventadas); no cambian.

## Decisión 2: corredor de navegador determinista (A4)

Cada script de `scripts/navegador/` usaba un puerto de servidor, un puerto de depuración y una carpeta de perfil de Edge fijos. Si otra ejecución o un Edge que aún no había terminado ocupaba lo mismo, el script moría al arrancar y el corredor imprimía «SIN RESUMEN». Se reprodujo lanzando dos copias de `probar-paso2.mjs` a la vez: la segunda terminó con `EPERM` al borrar el perfil. No se guardó la salida de la corrida original en que `paso2` mostró «SIN RESUMEN», así que **esa causa es la más probable, no está demostrada para ese caso**.

Ahora cada ejecución pide un puerto libre al sistema, usa un perfil propio (nombre más el número de proceso) y, al cerrar, termina todo el árbol de procesos con `taskkill /T`. Las esperas de carga pasan de 10 a 30 s y el arranque del servidor, de 20 a 60 s. Si un script no imprime su resumen, el corredor dice por qué. Los números de puerto que pasan los scripts quedaron como sugerencias sin efecto.

## Decisión 3: recorrido completo de E0 (`c6`)

`scripts/navegador/probar-c6.mjs` recorre E0 con los datos reales y el progreso vacío, de punta a punta: marca los 9 subtemas desde su página, verifica «Lista para la prueba», aprueba y deshace, comprueba el aviso «Requiere E0 aprobada» en E1, y exporta, vacía e importa el progreso. Lee los 9 subtemas de `content/`, no de una lista escrita en el script.
