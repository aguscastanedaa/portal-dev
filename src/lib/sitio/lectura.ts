/**
 * Cómo se muestran unidades y subtemas (especificación 5.4 a 5.6).
 * Funciones puras.
 */
import type { Referencia } from '../contenido/esquemas.ts';
import type { TipoDeMarca } from '../contenido/presentacion.ts';
import { claveDeReferencia } from '../contenido/referencias.ts';
import type { Fuente } from './fuentes.ts';

export const rutaDeUnidad = (unidad: string) => `/unidades/${unidad}`;
export const rutaDeSubtema = (unidad: string, subtema: string) => `${rutaDeUnidad(unidad)}/${subtema}`;
export const rutaDeCuestionario = (unidad: string) => `${rutaDeUnidad(unidad)}/cuestionario`;

export const NOMBRE_DE_CONSIGNA = {
  explicar: 'Explicar',
  dibujar: 'Dibujar',
  predecir: 'Predecir',
  romper: 'Romper y diagnosticar',
  implementar: 'Implementar',
} as const;

/**
 * Hace que un texto cualquiera se vea tal cual dentro de Markdown (o de HTML):
 * la puntuación ASCII se escribe como referencia numérica, así no se toma como
 * formato ni como etiqueta.
 */
export function textoLiteral(texto: string): string {
  return texto
    .replace(/\s+/g, ' ')
    .replace(/[!-/:-@[-`{-~]/g, (caracter) => `&#${caracter.charCodeAt(0)};`);
}

/** Cómo se muestra una referencia citada desde un texto. */
export interface Cita {
  recurso: string;
  /** Título del recurso y parte citada. */
  texto: string;
  /** Sitio original, para "Abrir la fuente". */
  fuente?: Fuente;
}

type ReferenciaCitable = Pick<Referencia, 'id' | 'recurso' | 'parteTipo' | 'parte'>;

/** La referencia del subtema que se cita con esa clave (C14), con título y parte. */
export function buscarCita(
  clave: string,
  recursos: ReadonlyMap<string, string>,
  referencias: ReferenciaCitable[],
  fuentes?: ReadonlyMap<string, Omit<Fuente, 'titulo'>>,
): Cita | undefined {
  const referencia = referencias.find((r) => claveDeReferencia(r) === clave);
  const titulo = referencia && recursos.get(referencia.recurso);
  if (!referencia || titulo === undefined) return undefined;
  const datos = fuentes?.get(referencia.recurso);
  return {
    recurso: referencia.recurso,
    texto: `${titulo} · ${textoDeParte(referencia)}`,
    ...(datos ? { fuente: { ...datos, titulo } } : {}),
  };
}

/**
 * Nombre con que se muestra cada marca como texto simple: el término del
 * glosario o el título y la parte de la referencia. Si algo no existiera (el
 * validador lo impide), se muestra el id.
 */
export function crearNombrador(
  terminos: ReadonlyMap<string, string>,
  recursos: ReadonlyMap<string, string>,
  referencias: ReferenciaCitable[] = [],
): (tipo: TipoDeMarca, id: string) => string {
  return (tipo, id) => {
    if (tipo === 't') return terminos.get(id) ?? id;
    return buscarCita(id, recursos, referencias)?.texto ?? id;
  };
}

/** Obligatorias primero; dentro de cada grupo, el orden del archivo. */
export function ordenarReferencias<T extends { obligatoria: boolean }>(referencias: T[]): T[] {
  return [...referencias].sort((a, b) => Number(b.obligatoria) - Number(a.obligatoria));
}

/** La parte exacta que hay que leer. */
export function textoDeParte({ parteTipo, parte }: Pick<Referencia, 'parteTipo' | 'parte'>): string {
  if (parteTipo !== 'completo') return parte ?? '';
  return parte ? `Recurso completo: ${parte}` : 'Recurso completo';
}

/** 5.6: el subtema se marca BORRADOR si él o su unidad no están revisados. */
export function subtemaEsBorrador(
  estadoDeLaUnidad: string | undefined,
  estadoDelSubtema: 'borrador' | 'revisado',
): boolean {
  return estadoDeLaUnidad !== 'revisada' || estadoDelSubtema !== 'revisado';
}
