/** Cambios sobre el progreso. Funciones puras: devuelven un documento nuevo. */
import type { DocumentoDeProgreso } from './tipos.ts';

/** Fecha local (no UTC) en formato AAAA-MM-DD. */
export function fechaLocal(momento: Date): string {
  const dos = (n: number) => String(n).padStart(2, '0');
  return `${momento.getFullYear()}-${dos(momento.getMonth() + 1)}-${dos(momento.getDate())}`;
}

export function aprobarPrueba(documento: DocumentoDeProgreso, etapa: string, fecha: string): DocumentoDeProgreso {
  return {
    ...documento,
    etapas: { ...documento.etapas, [etapa]: { pruebaDeEtapa: 'aprobada', fecha } },
  };
}

/** Sin registro, la prueba está pendiente. */
export function deshacerAprobacion(documento: DocumentoDeProgreso, etapa: string): DocumentoDeProgreso {
  const etapas = Object.fromEntries(Object.entries(documento.etapas).filter(([id]) => id !== etapa));
  return { ...documento, etapas };
}
