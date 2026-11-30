/**
 * Lo mínimo del contenido que hace falta para calcular estados y avance.
 * Se arma al compilar y viaja a cada página.
 */

export interface SubtemaDeCatalogo {
  id: string;
  opcional: boolean;
}

export interface UnidadDeCatalogo {
  id: string;
  contenido: 'planificada' | 'parcial' | 'escrita';
  subtemas: SubtemaDeCatalogo[];
}

export interface EtapaDeCatalogo {
  id: string;
  horasEstimadas: number | null;
  subtemasPlanificados: number | null;
  requiere: string[];
  unidades: UnidadDeCatalogo[];
}

interface EtapaDeContenido {
  id: string;
  orden: number;
  horasEstimadas: number | null;
  subtemasPlanificados: number | null;
  requiere: string[];
}

interface UnidadDeContenido {
  id: string;
  etapa: string;
  orden: number;
  contenido: UnidadDeCatalogo['contenido'];
}

interface SubtemaDeContenido {
  id: string;
  unidad: string;
  orden: number;
  opcional: boolean;
}

const porOrden = (a: { orden: number }, b: { orden: number }) => a.orden - b.orden;

/**
 * Los borradores se incluyen (cuentan para el avance). Los subtemas de una
 * unidad `planificada` no: todavía no se pueden abrir.
 */
export function construirCatalogo(
  etapas: EtapaDeContenido[],
  unidades: UnidadDeContenido[],
  subtemas: SubtemaDeContenido[],
): EtapaDeCatalogo[] {
  return [...etapas].sort(porOrden).map((etapa) => ({
    id: etapa.id,
    horasEstimadas: etapa.horasEstimadas,
    subtemasPlanificados: etapa.subtemasPlanificados,
    requiere: etapa.requiere,
    unidades: unidades
      .filter((u) => u.etapa === etapa.id)
      .sort(porOrden)
      .map((unidad) => ({
        id: unidad.id,
        contenido: unidad.contenido,
        subtemas:
          unidad.contenido === 'planificada'
            ? []
            : subtemas
                .filter((s) => s.unidad === unidad.id)
                .sort(porOrden)
                .map(({ id, opcional }) => ({ id, opcional })),
      })),
  }));
}
