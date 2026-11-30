/** Decisiones del visor de presentaciones. Funciones puras, sin acceso a la página. */

export type Accion = 'anterior' | 'siguiente' | 'explicacion' | 'salir';

export interface Tecla {
  key: string;
  ctrlKey?: boolean;
  altKey?: boolean;
  metaKey?: boolean;
  shiftKey?: boolean;
}

export interface Contexto {
  /** El foco está en un campo: texto, opción, lista o contenido editable. */
  enCampo: boolean;
  /** El foco está en algo que se desplaza en horizontal con las flechas. */
  enZonaDesplazable: boolean;
  /** Hay una definición abierta. */
  ventanaAbierta: boolean;
  maximizado: boolean;
}

/** Qué hace una tecla, o `null` si el visor no tiene que intervenir. */
export function accionDeTecla(tecla: Tecla, contexto: Contexto): Accion | null {
  // Con Ctrl, Alt o la tecla del sistema son atajos del navegador (Alt+← es "atrás").
  if (tecla.ctrlKey || tecla.altKey || tecla.metaKey) return null;
  // Con una definición abierta, Esc la cierra (lo hace el navegador) y nada más actúa.
  if (contexto.ventanaAbierta) return null;
  if (tecla.key === 'Escape') return contexto.maximizado ? 'salir' : null;
  if (contexto.enCampo) return null;
  if (tecla.key === 'n' || tecla.key === 'N') return 'explicacion';
  if (tecla.key !== 'ArrowLeft' && tecla.key !== 'ArrowRight') return null;
  // Shift+flecha extiende la selección de texto.
  if (tecla.shiftKey || contexto.enZonaDesplazable) return null;
  return tecla.key === 'ArrowLeft' ? 'anterior' : 'siguiente';
}

export interface Franja {
  top: number;
  bottom: number;
}

export interface Ubicacion {
  top: number;
  left: number;
  maxHeight: number;
}

export interface DatosDeVentana {
  /** El término que la abrió, respecto de la pantalla. */
  boton: Franja & { left: number };
  /** Los controles de navegación, que no se pueden tapar; `null` si no hay. */
  controles: Franja | null;
  pantalla: { ancho: number; alto: number };
  /** Tamaño que ocuparía la ventana sin límites. */
  ventana: { ancho: number; alto: number };
}

export const MARGEN_DE_VENTANA = 8;
/** Con menos alto que esto, la definición no se puede leer cómodamente al lado del término. */
export const ALTO_MINIMO_DE_VENTANA = 160;

const limitar = (valor: number, minimo: number, maximo: number) => Math.min(Math.max(valor, minimo), Math.max(minimo, maximo));

/**
 * Dónde mostrar la definición: debajo del término si entra, si no arriba; sin
 * salirse de la pantalla ni tapar los controles.
 */
export function ubicarVentana({ boton, controles, pantalla, ventana }: DatosDeVentana): Ubicacion {
  const m = MARGEN_DE_VENTANA;
  const left = limitar(boton.left, m, pantalla.ancho - ventana.ancho - m);

  /** Recorta una franja para que no pise los controles; queda el tramo del lado del término. */
  const sinControles = ({ top, bottom }: Franja, haciaAbajo: boolean): Franja => {
    if (!controles || controles.bottom + m <= top || controles.top - m >= bottom) return { top, bottom };
    const controlesDespues = haciaAbajo ? controles.top >= boton.bottom : controles.top > boton.top;
    return controlesDespues
      ? { top, bottom: Math.min(bottom, controles.top - m) }
      : { top: Math.max(top, controles.bottom + m), bottom };
  };
  const alto = (f: Franja) => Math.max(0, f.bottom - f.top);

  const abajo = sinControles({ top: Math.max(m, boton.bottom + m), bottom: pantalla.alto - m }, true);
  const arriba = sinControles({ top: m, bottom: Math.min(pantalla.alto - m, boton.top - m) }, false);

  const entraAbajo = alto(abajo) >= Math.min(ventana.alto, alto(arriba) >= ventana.alto ? ventana.alto : ALTO_MINIMO_DE_VENTANA);
  const usarAbajo = entraAbajo || alto(abajo) >= alto(arriba);
  const elegida = usarAbajo ? abajo : arriba;

  if (alto(elegida) >= Math.min(ventana.alto, ALTO_MINIMO_DE_VENTANA)) {
    const maxHeight = alto(elegida);
    // Arriba, la ventana queda pegada al término.
    const top = usarAbajo ? elegida.top : elegida.bottom - Math.min(ventana.alto, maxHeight);
    return { top, left, maxHeight };
  }

  // No hay lugar al lado del término: se usa el espacio libre más grande de la pantalla.
  const libres: Franja[] = controles
    ? [
        { top: m, bottom: Math.min(pantalla.alto - m, controles.top - m) },
        { top: Math.max(m, controles.bottom + m), bottom: pantalla.alto - m },
      ]
    : [{ top: m, bottom: pantalla.alto - m }];
  const mayor = libres.reduce((a, b) => (alto(b) > alto(a) ? b : a));
  return { top: mayor.top, left, maxHeight: alto(mayor) };
}

/** Texto que escucha un lector de pantalla al cambiar de diapositiva. */
export function anuncioDeDiapositiva(numero: number, total: number, titulo: string): string {
  const posicion = `Diapositiva ${numero} de ${total}`;
  const limpio = titulo.replace(/\s+/g, ' ').trim();
  return limpio ? `${posicion}: ${limpio}` : posicion;
}
