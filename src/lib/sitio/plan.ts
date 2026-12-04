/**
 * M6 (ADR 010): el índice de subtemas de cada unidad, escritos o no.
 * Funciones puras: las cantidades se calculan siempre de los datos.
 */
type Profundidad = 'P' | 'F' | 'C';
import { rutaDeSubtema } from './lectura.ts';

export interface DatosDePlan {
  id: string;
  titulo: string;
  alcance: string;
  nivel: Profundidad;
  minutos: number;
  requiere: string[];
}

export interface UnidadConPlan {
  id: string;
  subtemasPlan?: DatosDePlan[] | undefined;
}

export interface SubtemaEscrito {
  id: string;
  unidad: string;
  titulo: string;
  nivel: Profundidad;
  opcional: boolean;
  minutosEstimados: number;
}

export interface Requisito {
  id: string;
  titulo: string;
  /** Número del subtema en el índice de su unidad. */
  numero: number;
  /** `true` si pertenece a otra unidad. */
  deOtraUnidad: boolean;
  ruta: string | null;
  unidad: string;
}

export interface EntradaDeIndice {
  /** Posición en el índice de la unidad, desde 1. */
  numero: number;
  id: string;
  unidad: string;
  titulo: string;
  alcance: string;
  nivel: Profundidad;
  minutos: number;
  escrito: boolean;
  opcional: boolean;
  /** Solo si está escrito. */
  ruta: string | null;
  requiere: Requisito[];
}

export interface ResumenDeIndice {
  total: number;
  escritos: number;
  porEscribir: number;
  /** Suma de los minutos de todos los subtemas del plan. */
  minutos: number;
}

/** Los índices de todas las unidades que tienen plan, por id de unidad. */
export function construirIndices(unidades: UnidadConPlan[], subtemas: SubtemaEscrito[]): Map<string, EntradaDeIndice[]> {
  const escritos = new Map(subtemas.map((s) => [s.id, s]));
  const lugares = new Map<string, { numero: number; titulo: string; unidad: string }>();
  for (const unidad of unidades) {
    unidad.subtemasPlan?.forEach((item, i) => {
      lugares.set(item.id, { numero: i + 1, titulo: escritos.get(item.id)?.titulo ?? item.titulo, unidad: unidad.id });
    });
  }

  const indices = new Map<string, EntradaDeIndice[]>();
  for (const unidad of unidades) {
    if (!unidad.subtemasPlan) continue;
    indices.set(
      unidad.id,
      unidad.subtemasPlan.map((item, i) => {
        const escrito = escritos.get(item.id);
        return {
          numero: i + 1,
          id: item.id,
          unidad: unidad.id,
          titulo: escrito?.titulo ?? item.titulo,
          alcance: item.alcance,
          nivel: escrito?.nivel ?? item.nivel,
          minutos: escrito?.minutosEstimados ?? item.minutos,
          escrito: escrito !== undefined,
          opcional: escrito?.opcional ?? false,
          ruta: escrito ? rutaDeSubtema(unidad.id, item.id) : null,
          requiere: item.requiere.flatMap((id) => {
            const lugar = lugares.get(id);
            if (!lugar) return [];
            return [
              {
                id,
                titulo: lugar.titulo,
                numero: lugar.numero,
                deOtraUnidad: lugar.unidad !== unidad.id,
                ruta: escritos.has(id) ? rutaDeSubtema(lugar.unidad, id) : null,
                unidad: lugar.unidad,
              },
            ];
          }),
        };
      }),
    );
  }
  return indices;
}

export function resumirIndice(entradas: EntradaDeIndice[] | undefined): ResumenDeIndice {
  const lista = entradas ?? [];
  const escritos = lista.filter((e) => e.escrito).length;
  return {
    total: lista.length,
    escritos,
    porEscribir: lista.length - escritos,
    minutos: lista.reduce((suma, e) => suma + e.minutos, 0),
  };
}

/** Suma de varios resúmenes (por ejemplo, los de las unidades de una etapa). */
export function sumarResumenes(resumenes: ResumenDeIndice[]): ResumenDeIndice {
  return resumenes.reduce(
    (suma, r) => ({
      total: suma.total + r.total,
      escritos: suma.escritos + r.escritos,
      porEscribir: suma.porEscribir + r.porEscribir,
      minutos: suma.minutos + r.minutos,
    }),
    { total: 0, escritos: 0, porEscribir: 0, minutos: 0 },
  );
}

/** «3 subtemas: 1 escrito, 2 por escribir». */
export function textoDeResumen(r: ResumenDeIndice): string {
  if (r.total === 0) return 'Subtemas por definir';
  const subtemas = `${r.total} ${r.total === 1 ? 'subtema' : 'subtemas'}`;
  const escritos = `${r.escritos} ${r.escritos === 1 ? 'escrito' : 'escritos'}`;
  return `${subtemas}: ${escritos}, ${r.porEscribir} por escribir`;
}

/** «1 h 30 min», «45 min», «2 h». */
export function textoDeDuracion(minutos: number): string {
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  if (h === 0) return `${m} min`;
  return m === 0 ? `${h} h` : `${h} h ${m} min`;
}

/** Subtema anterior y siguiente dentro del índice de su unidad (los escritos son navegables). */
export function vecinos(entradas: EntradaDeIndice[], id: string) {
  const i = entradas.findIndex((e) => e.id === id);
  return {
    anterior: i > 0 ? entradas[i - 1]! : null,
    siguiente: i >= 0 && i < entradas.length - 1 ? entradas[i + 1]! : null,
    numero: i + 1,
    total: entradas.length,
  };
}
