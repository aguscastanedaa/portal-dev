/**
 * Documento de progreso (C10 y esquema de contenido, sección 8).
 * Es lo único que guarda la app; el contenido nunca guarda progreso.
 */
export const CLAVE_DE_PROGRESO = 'formacion.progreso.v1';

/** Única copia del progreso anterior, que se guarda al importar (ADR 006). */
export const CLAVE_DE_COPIA = 'formacion.progreso.v1.copia';
export const VERSION_DE_PROGRESO = 1;

export const ESTADOS_DE_SUBTEMA = ['no-iniciado', 'en-estudio', 'completado'] as const;
export type EstadoDeSubtema = (typeof ESTADOS_DE_SUBTEMA)[number];

export const ESTADOS_DE_PRUEBA = ['pendiente', 'aprobada'] as const;
export type EstadoDePrueba = (typeof ESTADOS_DE_PRUEBA)[number];

export interface RegistroDeSubtema {
  estado: EstadoDeSubtema;
  /** AAAA-MM-DD */
  fecha: string;
}

export interface IntentoDeCuestionario {
  fecha: string;
  aciertos: number;
  total: number;
  /** Reproduce el orden mezclado de las opciones. */
  semilla: number;
  /**
   * Ids de las preguntas falladas (M4). Si está, tiene `total - aciertos`
   * elementos. Un intento sin este campo sigue siendo válido.
   */
  falladas?: string[];
  /**
   * Qué se eligió responder (C4): `unidad` o `subtema:<id>`. Los intentos anteriores
   * no lo tienen: valían para toda la unidad. `total` es la cantidad de preguntas de ese alcance.
   */
  alcance?: string;
}

export const ALCANCE_UNIDAD = 'unidad';
export const PREFIJO_ALCANCE_SUBTEMA = 'subtema:';
export const alcanceDeSubtema = (id: string) => `${PREFIJO_ALCANCE_SUBTEMA}${id}`;

export interface RegistroDeEtapa {
  pruebaDeEtapa: EstadoDePrueba;
  fecha: string;
}

export interface DocumentoDeProgreso {
  version: typeof VERSION_DE_PROGRESO;
  /** Por id de subtema. */
  subtemas: Record<string, RegistroDeSubtema>;
  /** Por id de unidad. */
  cuestionarios: Record<string, IntentoDeCuestionario[]>;
  /** Por id de etapa. */
  etapas: Record<string, RegistroDeEtapa>;
  /**
   * Por id de subtema: la última diapositiva vista, contando desde 1 (M3). La
   * primera no se guarda. Los documentos anteriores no lo tienen: vale vacío.
   */
  diapositivas: Record<string, number>;
}

export function documentoVacio(): DocumentoDeProgreso {
  return { version: VERSION_DE_PROGRESO, subtemas: {}, cuestionarios: {}, etapas: {}, diapositivas: {} };
}
