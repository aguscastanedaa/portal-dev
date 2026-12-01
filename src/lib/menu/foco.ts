/**
 * Foco atrapado del menú del celular. Función pura (se prueba sin navegador).
 */

/** Ancho hasta el que la barra lateral pasa a ser un menú desplegable (768 px). */
export const ANCHO_DE_CELULAR = '48rem';

/**
 * Hacia dónde mover el foco con Tab para que no salga del menú.
 * Devuelve el elemento al que hay que saltar a mano, o `undefined` si Tab
 * puede seguir su curso normal (el foco está en el medio de la lista).
 * Si el foco no está en la lista (cayó afuera), se lleva al primero o al último.
 */
export function siguienteEnfocable<T>(lista: readonly T[], actual: T | null, atras: boolean): T | undefined {
  if (lista.length === 0) return undefined;
  const primero = lista[0] as T;
  const ultimo = lista[lista.length - 1] as T;
  const indice = actual === null ? -1 : lista.indexOf(actual);
  if (indice === -1) return atras ? ultimo : primero;
  if (!atras && indice === lista.length - 1) return primero;
  if (atras && indice === 0) return ultimo;
  return undefined;
}
