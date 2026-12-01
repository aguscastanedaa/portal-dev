/**
 * Lectura y escritura del progreso. Si el almacenamiento está bloqueado, lleno
 * o dañado, la app sigue funcionando y avisa. Antes de escribir encima de algo
 * que no se pudo leer entero, se guarda una copia.
 */
import { interpretarProgreso } from './documento.ts';
import { CLAVE_DE_PROGRESO, documentoVacio, type DocumentoDeProgreso } from './tipos.ts';

/** La parte de `localStorage` que se usa. */
export interface Almacen {
  getItem(clave: string): string | null;
  setItem(clave: string, valor: string): void;
}

export type Aviso =
  | { tipo: 'bloqueado' }
  | { tipo: 'no-guardado' }
  | { tipo: 'ilegible' }
  | { tipo: 'parcial'; descartados: number };

export interface Lectura {
  documento: DocumentoDeProgreso;
  aviso: Aviso | null;
}

export interface Progreso {
  leer(): Lectura;
  /** Aplica un cambio sobre lo guardado y devuelve lo que corresponde mostrar. */
  cambiar(cambio: (documento: DocumentoDeProgreso) => DocumentoDeProgreso): Lectura;
  /**
   * Reemplaza todo el progreso (importación). Devuelve `false` si no se pudo
   * escribir, y entonces no cambia nada, ni guardado ni a la vista.
   */
  reemplazar(documento: DocumentoDeProgreso): boolean;
}

export function textoDeAviso(aviso: Aviso): string {
  switch (aviso.tipo) {
    case 'bloqueado':
      return 'Tu navegador no deja guardar datos de este sitio. Podés usar el portal, pero el progreso no se guarda.';
    case 'no-guardado':
      return 'No se pudo guardar el progreso (el almacenamiento puede estar lleno o bloqueado). Este cambio se pierde al recargar o cambiar de página.';
    case 'ilegible':
      return 'El progreso guardado está dañado o es de otra versión y no se puede leer. Se muestran los valores iniciales. Antes de guardar algo nuevo se hace una copia de lo anterior.';
    case 'parcial':
      return `Parte del progreso guardado no se pudo leer (registros ignorados: ${aviso.descartados}). Antes de guardar algo nuevo se hace una copia de lo anterior.`;
  }
}

/** `null` si el navegador impide siquiera acceder a `localStorage`. */
export function almacenDelNavegador(ventana: { readonly localStorage: Almacen }): Almacen | null {
  try {
    return ventana.localStorage;
  } catch {
    return null;
  }
}

export function crearProgreso(almacen: Almacen | null, ahora: () => number = Date.now): Progreso {
  /** Cambios que no se pudieron guardar: se siguen mostrando en esta página. */
  let sinGuardar: Lectura | null = null;

  function leer(): Lectura {
    if (sinGuardar) return sinGuardar;
    if (!almacen) return { documento: documentoVacio(), aviso: { tipo: 'bloqueado' } };
    let texto: string | null;
    try {
      texto = almacen.getItem(CLAVE_DE_PROGRESO);
    } catch {
      return { documento: documentoVacio(), aviso: { tipo: 'bloqueado' } };
    }
    const { documento, resultado, descartados } = interpretarProgreso(texto);
    if (resultado === 'ilegible') return { documento, aviso: { tipo: 'ilegible' } };
    if (resultado === 'parcial') return { documento, aviso: { tipo: 'parcial', descartados } };
    return { documento, aviso: null };
  }

  /** Lanza si no se puede. Antes de pisar algo que no se leyó entero, lo copia. */
  function escribir(destino: Almacen, documento: DocumentoDeProgreso) {
    const previo = destino.getItem(CLAVE_DE_PROGRESO);
    const { resultado } = interpretarProgreso(previo);
    // Si la copia falla, no se pisa el original.
    if (previo !== null && (resultado === 'ilegible' || resultado === 'parcial')) {
      destino.setItem(`${CLAVE_DE_PROGRESO}.respaldo.${ahora()}`, previo);
    }
    destino.setItem(CLAVE_DE_PROGRESO, JSON.stringify(documento));
    sinGuardar = null;
  }

  function cambiar(cambio: (documento: DocumentoDeProgreso) => DocumentoDeProgreso): Lectura {
    const actual = leer();
    const documento = cambio(actual.documento);
    if (!almacen) {
      sinGuardar = { documento, aviso: { tipo: 'bloqueado' } };
      return sinGuardar;
    }
    try {
      escribir(almacen, documento);
      return { documento, aviso: null };
    } catch {
      sinGuardar = { documento, aviso: { tipo: 'no-guardado' } };
      return sinGuardar;
    }
  }

  function reemplazar(documento: DocumentoDeProgreso): boolean {
    if (!almacen) return false;
    try {
      escribir(almacen, documento);
      return true;
    } catch {
      return false;
    }
  }

  return { leer, cambiar, reemplazar };
}
