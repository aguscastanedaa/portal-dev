/** Cambios sobre el progreso. Funciones puras: devuelven un documento nuevo. */
import type { DocumentoDeProgreso, EstadoDeSubtema, IntentoDeCuestionario } from './tipos.ts';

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

/**
 * El estado lo elige siempre el usuario. `no-iniciado` no se guarda: sin
 * registro, el subtema está sin empezar.
 */
export function cambiarEstadoDeSubtema(
  documento: DocumentoDeProgreso,
  subtema: string,
  estado: EstadoDeSubtema,
  fecha: string,
): DocumentoDeProgreso {
  const otros = Object.entries(documento.subtemas).filter(([id]) => id !== subtema);
  const subtemas = Object.fromEntries(
    estado === 'no-iniciado' ? otros : [...otros, [subtema, { estado, fecha }]],
  );
  return { ...documento, subtemas };
}

/** La primera no se guarda: sin registro, la presentación se abre en la primera. */
export function recordarDiapositiva(
  documento: DocumentoDeProgreso,
  subtema: string,
  numero: number,
): DocumentoDeProgreso {
  const otras = Object.entries(documento.diapositivas).filter(([id]) => id !== subtema);
  const diapositivas = Object.fromEntries(numero <= 1 ? otras : [...otras, [subtema, numero]]);
  return { ...documento, diapositivas };
}

/**
 * Agrega un intento terminado al final del historial de la unidad. No cambia el
 * estado de ningún subtema: eso se elige a mano.
 */
export function registrarIntento(
  documento: DocumentoDeProgreso,
  unidad: string,
  intento: IntentoDeCuestionario,
): DocumentoDeProgreso {
  const previos = Object.hasOwn(documento.cuestionarios, unidad) ? documento.cuestionarios[unidad]! : [];
  return { ...documento, cuestionarios: { ...documento.cuestionarios, [unidad]: [...previos, intento] } };
}

/** Sin registro, la prueba está pendiente. */
export function deshacerAprobacion(documento: DocumentoDeProgreso, etapa: string): DocumentoDeProgreso {
  const etapas = Object.fromEntries(Object.entries(documento.etapas).filter(([id]) => id !== etapa));
  return { ...documento, etapas };
}
