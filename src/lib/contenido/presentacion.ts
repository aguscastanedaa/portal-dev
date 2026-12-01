/**
 * Sintaxis propia de las presentaciones (C5):
 *   `---`          separa diapositivas
 *   `Note:`        abre la explicación ampliada de la diapositiva
 *   `{{t:id}}`     término del glosario
 *   `{{ref:id}}`   referencia del subtema (id del recurso)
 *
 * Lo que está dentro de bloques de código (``` o ~~~) o de código en línea
 * se toma literal: ni separa diapositivas ni cuenta como marca.
 */
import { esIdValido } from './ids.ts';

export interface Diapositiva {
  /** Markdown visible en la diapositiva. */
  visible: string;
  /** Explicación ampliada, o `null` si no tiene `Note:`. */
  nota: string | null;
  /** Línea del archivo (desde 1) donde empieza. */
  linea: number;
}

export interface PresentacionAnalizada {
  diapositivas: Diapositiva[];
  /** Líneas donde empiezan diapositivas sin ningún contenido (no se cuentan). */
  lineasVacias: number[];
  /** Línea de un bloque de código que nunca se cierra, si existe. */
  codigoSinCerrar: number | null;
}

export const MINIMO_DE_DIAPOSITIVAS = 8;

/*
 * Estimación del tiempo de la presentación (HIPÓTESIS a ajustar con el uso):
 *   minutos = diapositivas × 0,5  +  palabras (visibles y de Note:) / 130
 * 0,5 min por diapositiva para mirarla y ubicarse; 130 palabras por minuto es
 * un ritmo de lectura de estudio, más lento que la lectura corrida.
 * El código cuenta como palabras. No incluye la bibliografía ni las consignas.
 */
export const MINUTOS_POR_DIAPOSITIVA = 0.5;
export const PALABRAS_POR_MINUTO = 130;

const CERCA = /^ {0,3}(`{3,}|~{3,})(.*)$/;

export interface Linea {
  texto: string;
  numero: number;
  enCodigo: boolean;
}

export function clasificarLineas(markdown: string): { lineas: Linea[]; codigoSinCerrar: number | null } {
  let cerca: { marca: string; numero: number } | null = null;
  const lineas = markdown.split(/\r?\n/).map((texto, indice): Linea => {
    const numero = indice + 1;
    const coincidencia = CERCA.exec(texto);
    if (cerca) {
      const cierra =
        coincidencia !== null &&
        coincidencia[1]![0] === cerca.marca[0] &&
        coincidencia[1]!.length >= cerca.marca.length &&
        coincidencia[2]!.trim() === '';
      if (cierra) cerca = null;
      return { texto, numero, enCodigo: true };
    }
    if (coincidencia && !(coincidencia[1]![0] === '`' && coincidencia[2]!.includes('`'))) {
      cerca = { marca: coincidencia[1]!, numero };
      return { texto, numero, enCodigo: true };
    }
    return { texto, numero, enCodigo: false };
  });
  const abierta = cerca as { numero: number } | null;
  return { lineas, codigoSinCerrar: abierta?.numero ?? null };
}

export function analizarPresentacion(markdown: string): PresentacionAnalizada {
  const { lineas, codigoSinCerrar } = clasificarLineas(markdown);
  const diapositivas: Diapositiva[] = [];
  const lineasVacias: number[] = [];

  let visible: string[] = [];
  let nota: string[] | null = null;
  let inicio = 1;

  // Se quitan las líneas en blanco de los extremos, no la sangría (puede ser código).
  const recortar = (partes: string[]) => partes.join('\n').replace(/^(?:[ \t]*\n)+/, '').trimEnd();

  const cerrar = () => {
    const textoVisible = recortar(visible);
    const textoNota = nota === null ? null : recortar(nota).trimStart();
    if (textoVisible === '' && !textoNota) lineasVacias.push(inicio);
    else diapositivas.push({ visible: textoVisible, nota: textoNota || null, linea: inicio });
  };

  for (const linea of lineas) {
    if (!linea.enCodigo && /^---[ \t]*$/.test(linea.texto)) {
      cerrar();
      visible = [];
      nota = null;
      inicio = linea.numero + 1;
      continue;
    }
    if (!linea.enCodigo && nota === null && linea.texto.startsWith('Note:')) {
      nota = [linea.texto.slice('Note:'.length)];
      continue;
    }
    (nota ?? visible).push(linea.texto);
  }
  cerrar();

  return { diapositivas, lineasVacias, codigoSinCerrar };
}

export function quitarCodigo(markdown: string): string {
  return clasificarLineas(markdown)
    .lineas.filter((linea) => !linea.enCodigo)
    .map((linea) => linea.texto.replace(/(`+)[^\n]*?\1/g, ' '))
    .join('\n');
}

export type TipoDeMarca = 't' | 'ref';

/**
 * Reemplaza cada `{{t:id}}` y `{{ref:id}}` por lo que devuelva `nombrar`.
 * Lo que está dentro de código queda igual. Lo usan las páginas para mostrar
 * el contenido (el comportamiento definitivo de las marcas llega en M3).
 */
export function reemplazarMarcas(markdown: string, nombrar: (tipo: TipoDeMarca, id: string) => string): string {
  const enTexto = (texto: string) =>
    texto.replace(/\{\{(t|ref):([a-z0-9-]+)\}\}/g, (_, tipo: TipoDeMarca, id: string) => nombrar(tipo, id));

  return clasificarLineas(markdown)
    .lineas.map(({ texto, enCodigo }) => {
      if (enCodigo) return texto;
      // Los tramos impares son código en línea.
      return texto
        .split(/((`+)[^\n]*?\2)/)
        .map((tramo, indice) => {
          if (indice % 3 === 0) return enTexto(tramo);
          return indice % 3 === 1 ? tramo : '';
        })
        .join('');
    })
    .join('\n');
}

export interface Marcas {
  terminos: string[];
  referencias: string[];
  /** Marcas mal escritas, tal como aparecen. */
  malformadas: string[];
}

export function extraerMarcas(markdown: string): Marcas {
  const limpio = quitarCodigo(markdown);
  const terminos = new Set<string>();
  const referencias = new Set<string>();
  const malformadas: string[] = [];

  for (const apertura of limpio.matchAll(/\{\{\s*(?:t|ref)\s*:/gi)) {
    const resto = limpio.slice(apertura.index);
    const completa = /^\{\{\s*(t|ref)\s*:([^{}\n]*)\}\}/i.exec(resto);
    if (!completa) {
      malformadas.push(resto.split('\n')[0]!.slice(0, 40));
      continue;
    }
    const [marca, tipo, id] = completa as unknown as [string, string, string];
    if (marca !== `{{${tipo}:${id}}}` || tipo !== tipo.toLowerCase() || !esIdValido(id)) {
      malformadas.push(marca);
      continue;
    }
    (tipo === 't' ? terminos : referencias).add(id);
  }

  return { terminos: [...terminos], referencias: [...referencias], malformadas };
}

export function contarPalabras(markdown: string): number {
  return markdown.split(/\s+/).filter((palabra) => /[\p{L}\p{N}]/u.test(palabra)).length;
}

export function estimarMinutos(diapositivas: Diapositiva[]): number {
  const palabras = diapositivas.reduce(
    (total, d) => total + contarPalabras(d.visible) + contarPalabras(d.nota ?? ''),
    0,
  );
  return diapositivas.length * MINUTOS_POR_DIAPOSITIVA + palabras / PALABRAS_POR_MINUTO;
}
