/**
 * Enlaces al sitio original de una fuente (especificación v1.1.4). Un enlace
 * externo se abre en otra pestaña, con `rel="noopener noreferrer"`, lleva un
 * ícono y un texto que lo avisa, y su nombre accesible dice a dónde va, el
 * idioma si se conoce y que se abre en una pestaña nueva. Funciones puras: las
 * usan los componentes y las marcas `{{ref:id}}` de las presentaciones.
 */

export const escaparAtributo = (texto: string) =>
  texto.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const escaparTexto = (texto: string) => texto.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Cuadrado con flecha saliendo, dibujado a mano: no es una imagen externa. */
export const ICONO_EXTERNO =
  '<svg class="icono-externo" aria-hidden="true" focusable="false" viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2.5h4.5V7M13.5 2.5 7 9M12 9.5v3a1 1 0 0 1-1 1H3.5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3"/></svg>';

export interface Fuente {
  url: string;
  titulo: string;
  idioma?: 'es' | 'en' | undefined;
  /** Si se conoce, las referencias `{{ref}}` muestran su insignia (ADR 009). */
  acceso?: 'gratuito' | 'pago' | 'no-verificado' | undefined;
}

export interface OpcionesDeEnlace {
  href: string;
  /** Lo que se ve. */
  visible: string;
  /** Lo que se agrega al nombre accesible para que diga a dónde va ("de «Título»"). */
  aclaracion?: string;
  clase?: string;
  /** Si el sitio es en inglés y el texto visible todavía no lo dice, se agrega al nombre. */
  idiomaEnNombre?: 'es' | 'en' | undefined;
}

export const AVISO_DE_PESTANA = 'Se abre en una pestaña nueva.';

/**
 * `<a>` externo. El texto visible va seguido del ícono; el resto del nombre
 * (a dónde va, idioma, pestaña nueva) es texto solo para lectores de pantalla.
 */
export function enlaceExterno({ href, visible, aclaracion = '', clase = 'fuente', idiomaEnNombre }: OpcionesDeEnlace): string {
  const idioma = idiomaEnNombre === 'en' ? ', sitio en inglés' : '';
  return (
    `<a class="${clase}" href="${escaparAtributo(href)}" target="_blank" rel="noopener noreferrer">` +
    `<span class="fuente-texto">${escaparTexto(visible)}</span>` +
    `<span class="solo-lectores">${escaparTexto(aclaracion)}${idioma}. ${AVISO_DE_PESTANA}</span>` +
    `${ICONO_EXTERNO}</a>`
  );
}

/** "Abrir la fuente" (con "(en inglés)" si corresponde) hacia el sitio original. */
export function enlaceAFuente({ url, titulo, idioma }: Fuente): string {
  return enlaceExterno({
    href: url,
    visible: idioma === 'en' ? 'Abrir la fuente (en inglés)' : 'Abrir la fuente',
    aclaracion: ` de «${titulo}»`,
  });
}
