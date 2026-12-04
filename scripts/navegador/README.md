# Pruebas de navegador

Comprueban el sitio ya compilado en un navegador real (Microsoft Edge sin ventana, manejado por el protocolo de depuración de Chrome). No usan librerías externas: solo Node y Edge.

## Cómo correrlas

```
npm run test:navegador
```

Hace, en orden: valida el contenido, compila el sitio real (`dist/`), arma y compila la copia ficticia (`tests/datos/portal-ficticio`) en una carpeta temporal y corre cada `probar-*.mjs`. Al final imprime las comprobaciones de cada script y el total. Termina con código 1 si hay una falla o si un script no llega a imprimir su resumen.

Opciones: `-- --solo m3,m5a-real` corre solo esos scripts; `-- --sin-compilar` reutiliza `dist/` y la copia ya armada. Las capturas van a `capturas/` (ignorada por git).

## Requisitos

Edge instalado (en Windows) y que `npm run build` funcione. Cada script sirve el sitio con `astro preview` en un puerto libre.

## Qué hay

- `cdp.mjs`: ayudas comunes (servir, abrir el navegador, abrir pestañas, informe de comprobaciones).
- `probar-*.mjs`: un script por entrega (m3, m4a/b/c, m5a/b/c/d, m51a, p3, e1, paso2, c2, c3, c4, c4t, c5, r1, m6). Cada uno imprime `N de M comprobaciones correctas, K fallas.`

## Qué no cubren

No comprueban el aspecto fino (las capturas se miran a ojo) ni navegadores distintos de Edge. Un contenido nuevo no se prueba solo: cada entrega agrega su `probar-*.mjs` y su línea en `correr.ts`.
