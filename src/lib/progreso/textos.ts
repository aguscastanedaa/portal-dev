/**
 * Textos de estados y avance. Los usan el build (valores iniciales) y el script
 * del navegador, para que digan exactamente lo mismo.
 */
import type { UnidadDeCatalogo } from './catalogo.ts';
import {
  estadoDeEscritos,
  estadoDeUnidad,
  type AvanceDeEtapa,
  type AvanceGlobal,
  type EstadoDeEscritos,
  type EstadoDeEtapa,
  type EstadoDeUnidad,
  type MejorPorAlcance,
} from './derivar.ts';
import { ALCANCE_UNIDAD, PREFIJO_ALCANCE_SUBTEMA, type DocumentoDeProgreso, type EstadoDeSubtema, type IntentoDeCuestionario } from './tipos.ts';

export const NOMBRE_DE_ESTADO_DE_SUBTEMA: Record<EstadoDeSubtema, string> = {
  'no-iniciado': 'No iniciado',
  'en-estudio': 'En estudio',
  completado: 'Completado',
};

export const NOMBRE_DE_ESTADO_DE_ETAPA: Record<EstadoDeEtapa, string> = {
  'no-iniciada': 'No iniciada',
  'en-practica': 'En práctica',
  aprobada: 'Aprobada',
};

export const NOMBRE_DE_ESTADO_DE_UNIDAD: Record<EstadoDeUnidad, string> = {
  'no-iniciada': 'No iniciada',
  'en-estudio': 'En estudio',
  completada: 'Completada',
};

export const NOMBRE_DE_ESTADO_DE_ESCRITOS: Record<EstadoDeEscritos, string> = {
  'no-iniciada': 'No iniciada',
  'en-estudio': 'En estudio',
  'escritos-completados': 'Escritos completados',
};

/**
 * El estado de una unidad tal como se muestra: "Próximamente" si es
 * `planificada`; "En construcción" más el estado de lo escrito si es `parcial`;
 * y el estado derivado (5.4) si es `escrita`.
 */
export function rotuloDeUnidad(unidad: UnidadDeCatalogo, documento: DocumentoDeProgreso): string {
  if (unidad.contenido === 'planificada') return 'Próximamente';
  if (unidad.contenido === 'escrita') return NOMBRE_DE_ESTADO_DE_UNIDAD[estadoDeUnidad(unidad, documento)];
  const escritos = estadoDeEscritos(unidad, documento);
  return escritos === null ? 'En construcción' : `En construcción · ${NOMBRE_DE_ESTADO_DE_ESCRITOS[escritos]}`;
}

export const codigoDeEtapa = (id: string): string => id.replace(/^e/, 'E');

/** "E1, E2 y E3" */
export function enumerar(elementos: string[]): string {
  if (elementos.length < 2) return elementos.join('');
  return `${elementos.slice(0, -1).join(', ')} y ${elementos.at(-1)}`;
}

/** Se trunca: nunca muestra 100 % sin estar completo. */
export function porcentaje(fraccion: number): string {
  if (fraccion > 0 && fraccion < 0.01) return 'menos de 1 %';
  // El margen corrige errores de coma flotante (0,29 × 100 = 28,999…).
  return `${Math.floor(fraccion * 100 + 1e-9)} %`;
}

export function textoDeAvance({ completados, total }: AvanceDeEtapa): string {
  return `${completados} de ${total} ${total === 1 ? 'subtema' : 'subtemas'}`;
}

export function notaDeAvanceGlobal({ excluidas }: AvanceGlobal): string {
  if (excluidas.length === 0) return '';
  const verbo = excluidas.length === 1 ? 'no tiene' : 'no tienen';
  return `Sin contar ${enumerar(excluidas.map(codigoDeEtapa))}: ${verbo} horas estimadas.`;
}

/** AAAA-MM-DD -> DD/MM/AAAA */
export function fechaLegible(fecha: string): string {
  const [anio, mes, dia] = fecha.split('-');
  return `${dia}/${mes}/${anio}`;
}

/** "8 de 10 aciertos (80 %) · 01/12/2026" (sin el alcance). */
function textoDeResultado({ aciertos, total, fecha }: IntentoDeCuestionario): string {
  const palabra = total === 1 ? 'acierto' : 'aciertos';
  return `${aciertos} de ${total} ${palabra} (${porcentaje(aciertos / total)}) · ${fechaLegible(fecha)}`;
}

/** "8 de 10 aciertos (80 %) · 01/12/2026 · Toda la unidad" (el alcance solo si el intento lo tiene). */
export function textoDeIntento(intento: IntentoDeCuestionario, titulos: Record<string, string> = {}): string {
  const base = textoDeResultado(intento);
  return intento.alcance === undefined ? base : `${base} · ${textoDeAlcance(intento.alcance, titulos)}`;
}

/** "Toda la unidad — 8 de 10 aciertos (80 %) · 01/12/2026": el mejor de un alcance, con el alcance siempre a la vista. */
export function textoDeMejor({ alcance, mejor }: MejorPorAlcance, titulos: Record<string, string> = {}): string {
  return `${textoDeAlcance(alcance, titulos)} — ${textoDeResultado(mejor)}`;
}

/** "Toda la unidad" o "Solo: Título del subtema" (con el id si el subtema ya no existe). */
export function textoDeAlcance(alcance: string, titulos: Record<string, string> = {}): string {
  if (alcance === ALCANCE_UNIDAD) return 'Toda la unidad';
  const id = alcance.slice(PREFIJO_ALCANCE_SUBTEMA.length);
  return `Solo: ${Object.hasOwn(titulos, id) ? titulos[id] : id}`;
}
