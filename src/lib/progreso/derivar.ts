/**
 * Estados y avance derivados del progreso (especificación 5.1, 5.2, 5.4 y 5.10).
 * Funciones puras.
 */
import type { EtapaDeCatalogo, SubtemaDeCatalogo, UnidadDeCatalogo } from './catalogo.ts';
import { ALCANCE_UNIDAD, PREFIJO_ALCANCE_SUBTEMA, type DocumentoDeProgreso, type EstadoDeSubtema, type IntentoDeCuestionario } from './tipos.ts';

export type EstadoDeUnidad = 'no-iniciada' | 'en-estudio' | 'completada';
export type EstadoDeEtapa = 'no-iniciada' | 'en-practica' | 'aprobada';
/** Lo ya escrito de una unidad `parcial`. Nunca "completada": faltan subtemas. */
export type EstadoDeEscritos = 'no-iniciada' | 'en-estudio' | 'escritos-completados';

export interface AvanceDeEtapa {
  /** Falso: se muestra "Sin contenido aún". */
  tieneContenido: boolean;
  /** Subtemas obligatorios completados (la N de "N de M"). */
  completados: number;
  /** max(obligatorios escritos, planificados): la M. */
  total: number;
  /** Entre 0 y 1. */
  fraccion: number;
  /** Hay contenido pero no se definió cuántos subtemas tendrá la etapa. */
  contenidoParcial: boolean;
}

export interface AvanceGlobal {
  fraccion: number;
  /** Horas que entran en el cálculo. */
  horas: number;
  incluidas: string[];
  /** Etapas sin horas estimadas. */
  excluidas: string[];
}

const propio = <T>(grupo: Record<string, T>, id: string): T | undefined =>
  Object.hasOwn(grupo, id) ? grupo[id] : undefined;

export const estadoDeSubtema = (documento: DocumentoDeProgreso, id: string): EstadoDeSubtema =>
  propio(documento.subtemas, id)?.estado ?? 'no-iniciado';

/** Fecha en que se marcó el estado actual, o `null` si no se marcó. */
export const fechaDeEstadoDeSubtema = (documento: DocumentoDeProgreso, id: string): string | null =>
  propio(documento.subtemas, id)?.fecha ?? null;

/**
 * En qué diapositiva abrir la presentación (desde 1): la última vista, o la
 * primera si no hay ninguna o el contenido cambió y ese número ya no existe.
 */
export function diapositivaInicial(documento: DocumentoDeProgreso, subtema: string, total: number): number {
  const guardada = propio(documento.diapositivas, subtema) ?? 1;
  return guardada <= total ? guardada : 1;
}

/** Los intentos de una unidad, del más viejo al más nuevo (orden en que se guardaron). */
export const intentosDe = (documento: DocumentoDeProgreso, unidad: string): IntentoDeCuestionario[] =>
  propio(documento.cuestionarios, unidad) ?? [];

/**
 * El de mayor proporción de aciertos (la cantidad de preguntas puede haber
 * cambiado); si empatan, el más nuevo. `null` sin intentos.
 */
export function mejorIntento(intentos: IntentoDeCuestionario[]): IntentoDeCuestionario | null {
  return intentos.reduce<IntentoDeCuestionario | null>(
    // a/b >= c/d  <=>  a·d >= c·b, sin decimales.
    (mejor, i) => (mejor === null || i.aciertos * mejor.total >= mejor.aciertos * i.total ? i : mejor),
    null,
  );
}

/** El alcance de un intento; los guardados antes de existir el campo cuentan como «toda la unidad». */
export const alcanceDeIntento = (intento: IntentoDeCuestionario): string => intento.alcance ?? ALCANCE_UNIDAD;

export interface MejorPorAlcance {
  alcance: string;
  mejor: IntentoDeCuestionario;
}

/**
 * El mejor intento de cada alcance (toda la unidad y cada subtema por separado;
 * mismo criterio que `mejorIntento`). Primero «toda la unidad», después los
 * subtemas en el orden dado y al final los que no estén en esa lista, por
 * orden de aparición. Un alcance sin intentos no aparece.
 */
export function mejoresPorAlcance(intentos: IntentoDeCuestionario[], orden: string[] = []): MejorPorAlcance[] {
  const grupos = new Map<string, IntentoDeCuestionario[]>();
  for (const intento of intentos) {
    const alcance = alcanceDeIntento(intento);
    grupos.set(alcance, [...(grupos.get(alcance) ?? []), intento]);
  }
  const posicion = (alcance: string): number => {
    if (alcance === ALCANCE_UNIDAD) return -1;
    const i = orden.findIndex((id) => alcance === `${PREFIJO_ALCANCE_SUBTEMA}${id}`);
    return i < 0 ? orden.length : i;
  };
  return [...grupos.keys()]
    .map((alcance, aparicion) => ({ alcance, aparicion }))
    .sort((a, b) => posicion(a.alcance) - posicion(b.alcance) || a.aparicion - b.aparicion)
    .map(({ alcance }) => ({ alcance, mejor: mejorIntento(grupos.get(alcance)!)! }));
}

export const subtemasDeEtapa =(etapa: EtapaDeCatalogo): SubtemaDeCatalogo[] =>
  etapa.unidades.filter((u) => u.contenido !== 'planificada').flatMap((u) => u.subtemas);

/**
 * 5.4: "Completada" mira solo los subtemas obligatorios; sin ninguno obligatorio
 * no se completa nunca. "No iniciada" mira todos.
 */
export function estadoDeUnidad(unidad: UnidadDeCatalogo, documento: DocumentoDeProgreso): EstadoDeUnidad {
  const estado = (s: SubtemaDeCatalogo) => estadoDeSubtema(documento, s.id);
  if (unidad.subtemas.every((s) => estado(s) === 'no-iniciado')) return 'no-iniciada';
  const obligatorios = unidad.subtemas.filter((s) => !s.opcional);
  const completa = obligatorios.length > 0 && obligatorios.every((s) => estado(s) === 'completado');
  return completa ? 'completada' : 'en-estudio';
}

/**
 * Estado de los subtemas obligatorios escritos de una unidad `parcial`, o `null`
 * si todavía no tiene ninguno. Los opcionales no cuentan.
 */
export function estadoDeEscritos(
  unidad: UnidadDeCatalogo,
  documento: DocumentoDeProgreso,
): EstadoDeEscritos | null {
  const obligatorios = unidad.subtemas.filter((s) => !s.opcional);
  if (obligatorios.length === 0) return null;
  const estados = obligatorios.map((s) => estadoDeSubtema(documento, s.id));
  if (estados.every((e) => e === 'no-iniciado')) return 'no-iniciada';
  return estados.every((e) => e === 'completado') ? 'escritos-completados' : 'en-estudio';
}

/** Fecha de aprobación de la prueba, o `null` si está pendiente. */
export function fechaDeAprobacion(documento: DocumentoDeProgreso, etapa: string): string | null {
  const registro = propio(documento.etapas, etapa);
  return registro?.pruebaDeEtapa === 'aprobada' ? registro.fecha : null;
}

export function estadoDeEtapa(etapa: EtapaDeCatalogo, documento: DocumentoDeProgreso): EstadoDeEtapa {
  if (fechaDeAprobacion(documento, etapa.id) !== null) return 'aprobada';
  const empezada = subtemasDeEtapa(etapa).some((s) => estadoDeSubtema(documento, s.id) !== 'no-iniciado');
  return empezada ? 'en-practica' : 'no-iniciada';
}

export function avanceDeEtapa(etapa: EtapaDeCatalogo, documento: DocumentoDeProgreso): AvanceDeEtapa {
  const escritos = subtemasDeEtapa(etapa);
  const obligatorios = escritos.filter((s) => !s.opcional);
  const completados = obligatorios.filter((s) => estadoDeSubtema(documento, s.id) === 'completado').length;
  const total = Math.max(obligatorios.length, etapa.subtemasPlanificados ?? 0);
  const tieneContenido = escritos.length > 0 && total > 0;
  return {
    tieneContenido,
    completados,
    total,
    fraccion: tieneContenido ? completados / total : 0,
    contenidoParcial: tieneContenido && etapa.subtemasPlanificados === null,
  };
}

/** Todos los subtemas obligatorios completados y la prueba sin aprobar (5.2). */
export function listaParaLaPrueba(etapa: EtapaDeCatalogo, documento: DocumentoDeProgreso): boolean {
  const { tieneContenido, completados, total } = avanceDeEtapa(etapa, documento);
  return tieneContenido && completados === total && fechaDeAprobacion(documento, etapa.id) === null;
}

export function requisitosPendientes(etapa: EtapaDeCatalogo, documento: DocumentoDeProgreso): string[] {
  return etapa.requiere.filter((id) => fechaDeAprobacion(documento, id) === null);
}

/** Σ(horas × avance) / Σ(horas), sin las etapas que no tienen horas estimadas. */
export function avanceGlobal(etapas: EtapaDeCatalogo[], documento: DocumentoDeProgreso): AvanceGlobal {
  const conHoras = etapas.filter((e) => e.horasEstimadas !== null);
  const horas = conHoras.reduce((total, e) => total + e.horasEstimadas!, 0);
  const hechas = conHoras.reduce(
    (total, e) => total + e.horasEstimadas! * avanceDeEtapa(e, documento).fraccion,
    0,
  );
  return {
    fraccion: horas > 0 ? hechas / horas : 0,
    horas,
    incluidas: conHoras.map((e) => e.id),
    excluidas: etapas.filter((e) => e.horasEstimadas === null).map((e) => e.id),
  };
}
