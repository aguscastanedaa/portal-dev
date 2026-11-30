/**
 * El único acceso al progreso de la página: lo comparten todos los scripts, así
 * lo que no se pudo guardar se sigue viendo igual en todos lados.
 */
import { almacenDelNavegador, crearProgreso, type Lectura } from '../lib/progreso/almacenamiento.ts';

export const progreso = crearProgreso(almacenDelNavegador(window));

/** Evento con el que un script avisa que cambió algo, para actualizar la pantalla. */
export const CAMBIO_DE_PROGRESO = 'formacion:progreso';

export const publicarCambio = (lectura: Lectura) =>
  document.dispatchEvent(new CustomEvent<Lectura>(CAMBIO_DE_PROGRESO, { detail: lectura }));
