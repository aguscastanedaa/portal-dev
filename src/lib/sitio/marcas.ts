/**
 * Convierte `{{t:id}}` y `{{ref:id}}` en elementos HTML. Las marcas se apartan
 * antes de convertir el Markdown y se colocan después, así el nombre del término
 * o del recurso nunca se interpreta como formato. Funciones puras.
 */
import { reemplazarMarcas, type TipoDeMarca } from '../contenido/presentacion.ts';
import { insigniaDeAcceso } from './acceso.ts';
import { enlaceAFuente } from './fuentes.ts';
import type { Cita } from './lectura.ts';

export interface Marca {
  tipo: TipoDeMarca;
  id: string;
}

/** Lo que hace falta saber de un subtema para mostrar sus marcas. */
export interface Resolutor {
  /** Dónde está la marca, para los mensajes de error. */
  origen: string;
  /** Nombre del término, o `undefined` si no está en el glosario. */
  termino(id: string): string | undefined;
  /** La cita, o `undefined` si el subtema no la tiene o el recurso no existe. */
  referencia(clave: string): Cita | undefined;
}

/* Dos caracteres de uso privado rodean el número de cada marca apartada. */
const ABRE = '';
const CIERRA = '';
const HUECO = /(\d+)/g;

export const idDeDefinicion = (termino: string) => `definicion-${termino}`;

export function apartarMarcas(markdown: string): { markdown: string; marcas: Marca[] } {
  const marcas: Marca[] = [];
  const limpio = markdown.replaceAll(ABRE, '').replaceAll(CIERRA, '');
  const conHuecos = reemplazarMarcas(limpio, (tipo, id) => `${ABRE}${marcas.push({ tipo, id }) - 1}${CIERRA}`);
  return { markdown: conHuecos, marcas };
}

export const escaparHtml = (texto: string) =>
  texto.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export interface Colocadas {
  html: string;
  /** Términos que quedaron como botón y necesitan su definición en la página. */
  terminos: string[];
}

/**
 * Reemplaza cada hueco según dónde haya quedado:
 * - en el texto: el término es un botón que abre su definición y la referencia,
 *   un enlace a su ficha con el título y la parte;
 * - dentro de un enlace: solo el nombre (no se anidan controles);
 * - dentro de código: la marca tal como se escribió;
 * - dentro de un atributo: solo el nombre.
 * Si una marca no se puede resolver, lanza un error: la compilación falla.
 */
export function colocarMarcas(html: string, marcas: Marca[], resolutor: Resolutor): Colocadas {
  const terminos = new Set<string>();
  let enlaces = 0;
  let codigo = 0;

  const resolver = ({ tipo, id }: Marca) => {
    if (tipo === 't') {
      const nombre = resolutor.termino(id);
      if (nombre === undefined) {
        throw new Error(`${resolutor.origen}: usa {{t:${id}}}, que no está en el glosario. "npm run validate" lista todos los problemas.`);
      }
      return { tipo, nombre } as const;
    }
    const cita = resolutor.referencia(id);
    if (!cita) {
      throw new Error(
        `${resolutor.origen}: usa {{ref:${id}}}, que no está en las referencias del subtema o apunta a un recurso que no existe. "npm run validate" lista todos los problemas.`,
      );
    }
    return { tipo, cita } as const;
  };

  const enTexto = (marca: Marca): string => {
    if (codigo > 0) return `{{${marca.tipo}:${marca.id}}}`;
    const resuelta = resolver(marca);
    if (resuelta.tipo === 't') {
      if (enlaces > 0) return escaparHtml(resuelta.nombre);
      terminos.add(marca.id);
      return `<button type="button" class="termino" popovertarget="${idDeDefinicion(marca.id)}">${escaparHtml(resuelta.nombre)}</button>`;
    }
    const { cita } = resuelta;
    if (enlaces > 0) return escaparHtml(cita.texto);
    const detalle = `<a class="referencia" href="/bibliografia?recurso=${encodeURIComponent(cita.recurso)}">${escaparHtml(cita.texto)}</a>`;
    if (!cita.fuente) return detalle;
    const insignia = cita.fuente.acceso ? ` ${insigniaDeAcceso(cita.fuente.acceso)}` : '';
    return `${detalle}${insignia} ${enlaceAFuente(cita.fuente)}`;
  };

  const enAtributo = (marca: Marca): string => {
    const resuelta = resolver(marca);
    return escaparHtml(resuelta.tipo === 't' ? resuelta.nombre : resuelta.cita.texto);
  };

  // Los tramos impares son etiquetas; en el texto y en el código "<" está escapado.
  const salida = html
    .split(/(<[^<>]*>)/)
    .map((tramo, indice) => {
      if (indice % 2 === 0) return tramo.replace(HUECO, (_, n) => enTexto(marcas[Number(n)]!));
      const etiqueta = /^<(\/?)(a|code|pre)(?=[\s/>])/i.exec(tramo);
      if (etiqueta) {
        const paso = etiqueta[1] ? -1 : 1;
        if (etiqueta[2]!.toLowerCase() === 'a') enlaces += paso;
        else codigo += paso;
      }
      return tramo.replace(HUECO, (_, n) => enAtributo(marcas[Number(n)]!));
    })
    .join('');

  return { html: salida, terminos: [...terminos] };
}
