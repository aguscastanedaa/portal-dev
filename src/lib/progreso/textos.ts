/**
 * Textos de estados y avance. Los usan el build (valores iniciales) y el script
 * del navegador, para que digan exactamente lo mismo.
 */
import type { UnidadDeCatalogo } from './catalogo.ts';
import type { AvanceDeEtapa, AvanceGlobal, EstadoDeEtapa, EstadoDeUnidad } from './derivar.ts';
import type { EstadoDeSubtema } from './tipos.ts';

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

/** Lo que se muestra sin mirar el progreso: `planificada` y `parcial` tienen rótulo fijo. */
export function rotuloDeUnidad(contenido: UnidadDeCatalogo['contenido'], estado: EstadoDeUnidad): string {
  if (contenido === 'planificada') return 'Próximamente';
  if (contenido === 'parcial') return 'En construcción';
  return NOMBRE_DE_ESTADO_DE_UNIDAD[estado];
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
