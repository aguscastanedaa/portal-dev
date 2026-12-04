import type {
  Cuestionario,
  Etapa,
  Recurso,
  Subtema,
  Termino,
  Unidad,
} from '../../src/lib/contenido/esquemas.ts';

/**
 * R1 a R12: reglas de validación (esquema, sección 7, con C1 a C11).
 * C12 a C14: reglas agregadas por la especificación v1.1.1. C15 (acceso) es del ADR 009 y C16 (plan de subtemas) del ADR 010.
 * `esquema`: un dato no tiene la forma esperada.
 * `formato`: un archivo o una marca no se puede interpretar.
 */
export type Regla =
  | 'R1' | 'R2' | 'R3' | 'R4' | 'R5' | 'R6' | 'R7' | 'R8' | 'R9' | 'R10' | 'R11' | 'R12'
  | 'C12' | 'C13' | 'C14' | 'C15' | 'C16'
  | 'esquema'
  | 'formato';

export interface Problema {
  gravedad: 'error' | 'aviso';
  regla: Regla;
  archivo: string;
  /** Id del elemento afectado; vacío si el problema es del archivo entero. */
  id: string;
  mensaje: string;
}

export interface Entrada<T> {
  archivo: string;
  datos: T;
}

export interface EntradaConCuerpo<T> extends Entrada<T> {
  cuerpo: string;
}

export interface EntradaEtapa extends EntradaConCuerpo<Etapa> {
  /** Nombre del archivo sin `.md`. */
  nombre: string;
}

export interface EntradaUnidad extends EntradaConCuerpo<Unidad> {
  carpeta: string;
}

export interface EntradaSubtema extends EntradaConCuerpo<Subtema> {
  carpetaUnidad: string;
  carpeta: string;
}

export interface EntradaPresentacion {
  archivo: string;
  carpetaUnidad: string;
  carpeta: string;
  texto: string;
}

export interface EntradaCuestionario extends Entrada<Cuestionario> {
  carpeta: string;
}

export type Coleccion = 'etapas' | 'unidades' | 'subtemas' | 'recursos' | 'terminos' | 'cuestionarios';

export interface Contenido {
  etapas: EntradaEtapa[];
  unidades: EntradaUnidad[];
  subtemas: EntradaSubtema[];
  presentaciones: EntradaPresentacion[];
  cuestionarios: EntradaCuestionario[];
  recursos: Entrada<Recurso>[];
  terminos: Entrada<Termino>[];
  /** Ids declarados en datos con errores de forma: existen, aunque no se puedan revisar. */
  idsConErrores: Record<Coleccion, Set<string>>;
  /** Carpetas de unidad que tienen `cuestionario.yaml`, válido o no. */
  carpetasConCuestionario: Set<string>;
}
