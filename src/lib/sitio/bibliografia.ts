/** Lógica de la pantalla Bibliografía (especificación 5.3). Funciones puras. */
import type { Recurso, Referencia } from '../contenido/esquemas.ts';
import { rutaDeSubtema, textoDeParte } from './lectura.ts';

export const FILTROS = [
  { id: 'todos', nombre: 'Todos' },
  { id: 'libros', nombre: 'Libros' },
  { id: 'cursos', nombre: 'Cursos' },
  { id: 'documentacion', nombre: 'Documentación' },
  { id: 'videos', nombre: 'Videos' },
] as const;

export type Filtro = (typeof FILTROS)[number]['id'];

/** En qué filtro aparece cada tipo. `rfc` y `repositorio` van en Documentación. */
export const FILTRO_DE_TIPO: Record<Recurso['tipo'], Exclude<Filtro, 'todos'>> = {
  libro: 'libros',
  curso: 'cursos',
  documentacion: 'documentacion',
  rfc: 'documentacion',
  repositorio: 'documentacion',
  video: 'videos',
};

export const NOMBRE_DE_TIPO: Record<Recurso['tipo'], string> = {
  libro: 'Libro',
  curso: 'Curso',
  documentacion: 'Documentación',
  rfc: 'RFC',
  repositorio: 'Repositorio',
  video: 'Video',
};

export const NOMBRE_DE_VERIFICACION: Record<Recurso['estadoVerificacion'], string> = {
  verificado: 'Verificado',
  parcial: 'Parcial',
  'no-verificado': 'No verificado',
};

/**
 * ¿Se ve el recurso con el filtro de tipo y el de "Solo gratuitos" elegidos?
 * Los dos se combinan (ambos tienen que cumplirse). Con "Solo gratuitos" quedan únicamente los
 * de acceso `gratuito`: uno sin verificar no se cuenta como gratuito.
 */
export function esVisible(
  elegido: { filtro: string; soloGratuitos: boolean },
  recurso: { filtro: string; acceso: string },
): boolean {
  if (elegido.filtro !== 'todos' && recurso.filtro !== elegido.filtro) return false;
  return !elegido.soloGratuitos || recurso.acceso === 'gratuito';
}

/** Lo que anuncia el lector de pantalla después de filtrar. */
export function textoDeConteo(visibles: number, soloGratuitos: boolean): string {
  const base = visibles === 1 ? '1 recurso' : `${visibles} recursos`;
  return soloGratuitos ? `${base}, solo gratuitos` : base;
}

export interface Uso {
  subtema: string;
  unidad: string;
  etapa: string;
  /** Página del subtema, o `null` si su unidad es `planificada` (no tiene). */
  ruta: string | null;
  /** Las partes que cita ese subtema (texto de lectura), una por referencia. */
  partes: string[];
}

/**
 * Por id de recurso, los subtemas que lo referencian (una vez cada uno), en el
 * orden de `unidades` y, dentro de cada una, en el de `subtemas`.
 */
export function usosDeRecursos(
  subtemas: {
    id: string;
    titulo: string;
    unidad: string;
    referencias: { recurso: string; parteTipo?: Referencia['parteTipo'] | undefined; parte?: string | undefined }[];
  }[],
  unidades: { id: string; titulo: string; etapa: string; contenido: string }[],
): Map<string, Uso[]> {
  const usos = new Map<string, Uso[]>();
  for (const unidad of unidades) {
    for (const subtema of subtemas.filter((s) => s.unidad === unidad.id)) {
      const ruta = unidad.contenido === 'planificada' ? null : rutaDeSubtema(unidad.id, subtema.id);
      for (const recurso of new Set(subtema.referencias.map((r) => r.recurso))) {
        const lista = usos.get(recurso) ?? [];
        const partes = subtema.referencias
          .filter((r) => r.recurso === recurso)
          .map((r) => textoDeParte({ parteTipo: r.parteTipo ?? 'completo', parte: r.parte }));
        lista.push({ subtema: subtema.titulo, unidad: unidad.titulo, etapa: unidad.etapa, ruta, partes });
        usos.set(recurso, lista);
      }
    }
  }
  return usos;
}

export interface Tramo {
  texto: string;
  enlace: boolean;
}

/** Separa las direcciones web de un texto para poder mostrarlas como enlaces. */
export function dividirEnlaces(texto: string): Tramo[] {
  const tramos: Tramo[] = [];
  let desde = 0;
  for (const hallado of texto.matchAll(/https?:\/\/[^\s"'<>()[\]]+/g)) {
    const url = hallado[0].replace(/[.,;:!?]+$/, '');
    if (hallado.index > desde) tramos.push({ texto: texto.slice(desde, hallado.index), enlace: false });
    tramos.push({ texto: url, enlace: true });
    desde = hallado.index + url.length;
  }
  if (desde < texto.length) tramos.push({ texto: texto.slice(desde), enlace: false });
  return tramos;
}
