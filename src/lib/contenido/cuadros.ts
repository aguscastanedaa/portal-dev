/**
 * Cuadros destacados dentro de una diapositiva, una nota o una consigna
 * (especificación v1.1.4, ADR 008). Se escriben como una cita de Markdown cuya
 * primera línea es solo la marca del tipo; sin CSS se leen como una cita común.
 *
 *     > [!MODELO]
 *     > Texto del cuadro. Puede tener varias líneas, párrafos, listas y código.
 *
 * Cuatro tipos: MODELO (modelo mental), ERROR (error típico), EJEMPLO y OJO.
 * Una marca mal formada es un error, no un texto suelto. Funciones puras.
 */
import { clasificarLineas } from './presentacion.ts';

export const TIPOS_DE_CUADRO = {
  MODELO: { clase: 'modelo', rotulo: 'Modelo mental' },
  ERROR: { clase: 'error', rotulo: 'Error típico' },
  EJEMPLO: { clase: 'ejemplo', rotulo: 'Ejemplo' },
  OJO: { clase: 'ojo', rotulo: 'Ojo' },
} as const;

export type TipoDeCuadro = keyof typeof TIPOS_DE_CUADRO;

export const esTipoDeCuadro = (valor: string): valor is TipoDeCuadro => Object.hasOwn(TIPOS_DE_CUADRO, valor);

const NOMBRES = Object.keys(TIPOS_DE_CUADRO).join(', ');

export interface ProblemaDeCuadro {
  /** Línea (desde 1) del texto analizado. */
  linea: number;
  mensaje: string;
}

const CITA = /^ {0,3}>[ \t]?(.*)$/;

/**
 * Revisa los cuadros de un Markdown. Una cita es un cuadro si su primera línea
 * empieza con `[!`. Todo lo que no sea la marca exacta de uno de los cuatro
 * tipos, sola en esa línea, se informa.
 */
export function analizarCuadros(markdown: string): { cuadros: { tipo: TipoDeCuadro; linea: number }[]; problemas: ProblemaDeCuadro[] } {
  const { lineas } = clasificarLineas(markdown);
  const cuadros: { tipo: TipoDeCuadro; linea: number }[] = [];
  const problemas: ProblemaDeCuadro[] = [];
  const mal = (linea: number, mensaje: string) => problemas.push({ linea, mensaje });

  let i = 0;
  while (i < lineas.length) {
    const actual = lineas[i]!;
    const cita = actual.enCodigo ? null : CITA.exec(actual.texto);
    if (!cita) {
      i += 1;
      continue;
    }
    // Una cita son las líneas seguidas que empiezan con ">".
    const bloque = [{ numero: actual.numero, texto: cita[1]! }];
    let j = i + 1;
    while (j < lineas.length && !lineas[j]!.enCodigo) {
      const siguiente = CITA.exec(lineas[j]!.texto);
      if (!siguiente) break;
      bloque.push({ numero: lineas[j]!.numero, texto: siguiente[1]! });
      j += 1;
    }
    i = j;

    const primera = bloque[0]!;
    if (!primera.texto.startsWith('[!')) continue;

    const marca = /^\[!([^\]\s]*)\](.*)$/.exec(primera.texto);
    if (!marca) {
      mal(primera.numero, `La marca de cuadro "${primera.texto.trim()}" está mal formada: tiene que ser [!TIPO] sola en la primera línea de la cita, con TIPO igual a ${NOMBRES}.`);
      continue;
    }
    const [, nombre = '', resto = ''] = marca;
    if (!esTipoDeCuadro(nombre)) {
      const parecido = Object.keys(TIPOS_DE_CUADRO).find((t) => t === nombre.toUpperCase());
      mal(
        primera.numero,
        `Tipo de cuadro desconocido "[!${nombre}]". Los tipos son ${NOMBRES}, en mayúsculas${parecido ? ` (¿quisiste decir [!${parecido}]?)` : ''}.`,
      );
      continue;
    }
    if (resto.trim() !== '') {
      mal(primera.numero, `Después de [!${nombre}] no puede haber texto en la misma línea: escribilo desde la línea siguiente de la cita.`);
      continue;
    }
    const cuerpo = bloque.slice(1);
    if (cuerpo.every((l) => l.texto.trim() === '')) {
      mal(primera.numero, `El cuadro [!${nombre}] está vacío: escribí el texto en las líneas siguientes, también con ">".`);
      continue;
    }
    const anidada = cuerpo.find((l) => l.texto.trimStart().startsWith('>'));
    if (anidada) {
      mal(anidada.numero, `Un cuadro [!${nombre}] no puede tener una cita adentro.`);
      continue;
    }
    cuadros.push({ tipo: nombre, linea: primera.numero });
  }
  return { cuadros, problemas };
}

/** Íconos de trazo simple dibujados a mano (no son imágenes externas). */
const ICONOS: Record<TipoDeCuadro, string> = {
  MODELO: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1.1 1.2 1.1 2.2h5c0-1 .5-1.7 1.1-2.2A6 6 0 0 0 12 3z"/>',
  ERROR: '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',
  EJEMPLO: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M13 15h4"/>',
  OJO: '<path d="M12 3.5 2.8 19.5h18.4L12 3.5z"/><path d="M12 10v4M12 17h.01"/>',
};

const svg = (tipo: TipoDeCuadro) =>
  `<svg class="cuadro-icono" aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONOS[tipo]}</svg>`;

/**
 * Convierte en cuadros las citas del HTML que empiezan con una marca. Se llama
 * con el HTML que sale del Markdown, ya revisado con `analizarCuadros`: acá una
 * marca desconocida detiene la compilación en vez de quedar a la vista.
 */
export function convertirCuadros(html: string): string {
  return html.replace(/<blockquote>\s*<p>\[!([^\]]*)\]([\s\S]*?)<\/blockquote>/g, (_, nombre: string, resto: string) => {
    if (!esTipoDeCuadro(nombre)) throw new Error(`Cuadro con tipo desconocido [!${nombre}]. Los tipos son ${NOMBRES}.`);
    // El resto del primer párrafo (el texto que sigue a la marca) y los demás bloques.
    const cuerpo = `<p>${resto.replace(/^\s*/, '')}`.replace(/^<p><\/p>\s*/, '').replace(/^<p>\s*<\/p>\s*/, '');
    const { clase, rotulo } = TIPOS_DE_CUADRO[nombre];
    return (
      `<div class="cuadro cuadro-${clase}">` +
      `<p class="cuadro-rotulo">${svg(nombre)}<span class="cuadro-nombre">${rotulo}</span></p>` +
      `<div class="cuadro-cuerpo">${cuerpo}</div></div>`
    );
  });
}
