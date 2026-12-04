/**
 * npm run check:contrast
 * Calcula el contraste de los pares de colores de la sección 6, leyendo las
 * variables de src/styles/global.css. Termina con código 1 si algún par de
 * TEXTO no llega a AA (4,5 : 1). Los pares que no son texto se informan aparte.
 */
import { readFile } from 'node:fs/promises';
import { contraste, leerColores } from './contraste/contraste.ts';

/** [descripción, color de adelante, color de fondo] */
const TEXTO: [string, string, string][] = [
  ['Texto sobre página', 'texto', 'fondo-pagina'],
  ['Texto sobre tarjeta', 'texto', 'fondo-tarjeta'],
  ['Texto sobre acento suave (fila elegida)', 'texto', 'acento-suave'],
  ['Texto secundario sobre página', 'texto-secundario', 'fondo-pagina'],
  ['Texto secundario sobre tarjeta', 'texto-secundario', 'fondo-tarjeta'],
  ['Texto secundario sobre acento suave', 'texto-secundario', 'acento-suave'],
  ['Texto medio sobre tarjeta (menú)', 'texto-medio', 'fondo-tarjeta'],
  ['Texto medio sobre página', 'texto-medio', 'fondo-pagina'],
  ['Acento sobre tarjeta (enlaces)', 'acento', 'fondo-tarjeta'],
  ['Acento sobre página (enlaces)', 'acento', 'fondo-pagina'],
  ['Acento sobre acento suave (menú actual)', 'acento', 'acento-suave'],
  ['Blanco sobre acento (botón)', 'fondo-tarjeta', 'acento'],
  ['Etiqueta F', 'etiqueta-f-texto', 'etiqueta-f-fondo'],
  ['Etiqueta P', 'etiqueta-p-texto', 'etiqueta-p-fondo'],
  ['Etiqueta C', 'etiqueta-c-texto', 'etiqueta-c-fondo'],
  ['Advertencia sobre tarjeta', 'advertencia', 'fondo-tarjeta'],
  ['Advertencia sobre página', 'advertencia', 'fondo-pagina'],
  ['Advertencia sobre acento suave', 'advertencia', 'acento-suave'],
  ['Texto sobre cuadro de error (ámbar)', 'texto', 'etiqueta-f-fondo'],
  ['Texto sobre cuadro de ejemplo (violeta)', 'texto', 'etiqueta-c-fondo'],
  ['Rótulo del cuadro de error', 'advertencia', 'etiqueta-f-fondo'],
  ['Enlace dentro del cuadro de error', 'acento', 'etiqueta-f-fondo'],
  ['Enlace dentro del cuadro de ejemplo', 'acento', 'etiqueta-c-fondo'],
  ['Insignia «De pago»', 'etiqueta-f-texto', 'etiqueta-f-fondo'],
  ['Insignia «Gratis»', 'acento', 'acento-suave'],
  ['Insignia «Acceso sin verificar»', 'advertencia', 'fondo-tarjeta'],
];

/** WCAG 1.4.11 pide 3 : 1 a lo que hace falta ver para identificar un control o un gráfico. */
const NO_TEXTO: [string, string, string][] = [
  ['Anillo de foco sobre página', 'acento', 'fondo-pagina'],
  ['Anillo de foco sobre tarjeta', 'acento', 'fondo-tarjeta'],
  ['Relleno de barra contra su fondo', 'acento', 'borde'],
  ['Borde de botón secundario sobre tarjeta', 'borde-control', 'fondo-tarjeta'],
  ['Borde de botón secundario y de pestaña sobre página', 'borde-control', 'fondo-pagina'],
  ['Borde del cuadro modelo mental', 'acento', 'acento-suave'],
  ['Borde del cuadro de error', 'advertencia', 'etiqueta-f-fondo'],
  ['Borde del cuadro de ejemplo', 'etiqueta-c-texto', 'etiqueta-c-fondo'],
  ['Borde del cuadro ojo', 'advertencia', 'fondo-pagina'],
  ['Borde decorativo contra tarjeta (tarjetas, listas, tablas)', 'borde', 'fondo-tarjeta'],
  ['Borde decorativo contra página (separadores y código)', 'borde', 'fondo-pagina'],
  ['Pista de la barra de avance contra tarjeta (decorativa)', 'borde', 'fondo-tarjeta'],
];

const colores = leerColores(await readFile(new URL('../src/styles/global.css', import.meta.url), 'utf8'));

function informar(titulo: string, pares: [string, string, string][], minimo: number): number {
  console.log(`\n${titulo} (mínimo ${minimo} : 1)`);
  let fallas = 0;
  for (const [descripcion, adelante, fondo] of pares) {
    const a = colores.get(adelante);
    const f = colores.get(fondo);
    if (!a || !f) throw new Error(`Falta la variable --${a ? fondo : adelante} en global.css`);
    const razon = contraste(a, f);
    const cumple = razon >= minimo;
    if (!cumple) fallas += 1;
    // Se trunca, no se redondea: 4,499 no es 4,5.
    const texto = (Math.floor(razon * 100) / 100).toFixed(2).padStart(5);
    console.log(`  ${cumple ? 'cumple   ' : 'NO CUMPLE'}  ${texto} : 1  ${a} sobre ${f}  ${descripcion}`);
  }
  return fallas;
}

const fallasDeTexto = informar('Texto, nivel AA', TEXTO, 4.5);
const otras = informar('Elementos que no son texto', NO_TEXTO, 3);
console.log(`\nTexto: ${fallasDeTexto} pares no cumplen. No texto: ${otras} pares no llegan a 3 : 1.`);
process.exitCode = fallasDeTexto > 0 ? 1 : 0;
