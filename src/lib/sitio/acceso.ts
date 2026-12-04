/**
 * Insignias de acceso (ADR 009). Funciones puras: las usan los componentes y las marcas
 * `{{ref:id}}`. Nunca se distingue solo por color: cada insignia lleva un ícono propio en SVG
 * (`aria-hidden`) y un texto. Sin JavaScript se ven igual.
 */
import type { Recurso } from '../contenido/esquemas.ts';

export type Acceso = Recurso['acceso'];

export const NOMBRE_DE_ACCESO: Record<Acceso, string> = {
  gratuito: 'Gratis',
  pago: 'De pago',
  'no-verificado': 'Acceso sin verificar',
};

/** Nombre largo, para fichas y avisos. */
export const DESCRIPCION_DE_ACCESO: Record<Acceso, string> = {
  gratuito: 'Gratuito',
  pago: 'De pago',
  'no-verificado': 'Acceso sin verificar',
};

const ATRIBUTOS_DEL_ICONO =
  'class="icono-acceso" aria-hidden="true" focusable="false" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"';

/** Moneda con el signo $ dibujado con trazos (sin texto ni fuentes). */
const ICONO_PAGO = `<svg ${ATRIBUTOS_DEL_ICONO}><circle cx="8" cy="8" r="6.5"/><path d="M10.2 6.2C10 5.3 9.2 4.9 8 4.9c-1.3 0-2.1.6-2.1 1.5 0 2.1 4.2.9 4.2 3.1 0 .9-.8 1.6-2.1 1.6-1.3 0-2.1-.5-2.3-1.4M8 3.6v1.3M8 11.1v1.3"/></svg>`;

/** Candado abierto. */
const ICONO_GRATIS = `<svg ${ATRIBUTOS_DEL_ICONO}><rect x="3" y="7.2" width="10" height="6.6" rx="1.3"/><path d="M5.2 7.2V5a2.8 2.8 0 0 1 5.4-1"/></svg>`;

/** Círculo con signo de pregunta. */
const ICONO_SIN_VERIFICAR = `<svg ${ATRIBUTOS_DEL_ICONO}><circle cx="8" cy="8" r="6.5"/><path d="M6.2 6.3a1.9 1.9 0 1 1 2.6 1.8c-.5.3-.8.6-.8 1.2M8 11.4v.1"/></svg>`;

export const ICONO_DE_ACCESO: Record<Acceso, string> = {
  gratuito: ICONO_GRATIS,
  pago: ICONO_PAGO,
  'no-verificado': ICONO_SIN_VERIFICAR,
};

/**
 * `<span>` con la insignia. La clase `acceso-<valor>` da los colores (variables ya existentes);
 * el texto "Acceso: " es solo para lectores de pantalla. La nota (`accesoNota`) se muestra
 * como texto en la ficha, no como ayuda emergente.
 */
export function insigniaDeAcceso(acceso: Acceso): string {
  // "Acceso sin verificar" ya dice de qué se trata: no se repite "Acceso:".
  const prefijo = acceso === 'no-verificado' ? '' : '<span class="solo-lectores">Acceso: </span>';
  return (
    `<span class="insignia-acceso acceso-${acceso}" data-acceso="${acceso}">` +
    `${ICONO_DE_ACCESO[acceso]}` +
    `${prefijo}${NOMBRE_DE_ACCESO[acceso]}</span>`
  );
}
