/**
 * Menú desplegable (cajón) de la barra lateral a ancho de celular. A ancho de
 * escritorio, o sin este script, la barra es la de siempre.
 *
 * Abierto: el resto de la página queda inerte, el foco se queda dentro (Tab y
 * Mayús+Tab dan la vuelta), Esc, "Cerrar menú", el fondo y cualquier enlace lo
 * cierran, y el foco vuelve al botón "Menú".
 */
import { ANCHO_DE_CELULAR, siguienteEnfocable } from '../lib/menu/foco.ts';

const SELECTOR = 'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])';

/** Lo que se puede enfocar con Tab dentro del panel y se ve (sin diálogos cerrados ni ocultos). */
const enfocables = (panel: HTMLElement) =>
  [...panel.querySelectorAll<HTMLElement>(SELECTOR)].filter(
    (e) => !(e as HTMLInputElement).disabled && e.getClientRects().length > 0,
  );

const barra = document.querySelector<HTMLElement>('[data-menu]');
const abrir = barra?.querySelector<HTMLButtonElement>('[data-menu-abrir]');
const cerrar = barra?.querySelector<HTMLButtonElement>('[data-menu-cerrar]');
const velo = barra?.querySelector<HTMLElement>('[data-menu-velo]');
const panel = barra?.querySelector<HTMLElement>('[data-menu-panel]');
const principal = document.getElementById('contenido');
const saltar = document.querySelector<HTMLElement>('.saltar');
const celular = matchMedia(`(max-width: ${ANCHO_DE_CELULAR})`);

if (barra && abrir && cerrar && velo && panel) {
  const fuera = [principal, saltar].filter((e): e is HTMLElement => e !== null && e !== undefined);

  const estaAbierto = () => barra.hasAttribute('data-abierto');

  function abrirMenu() {
    barra!.setAttribute('data-abierto', '');
    abrir!.setAttribute('aria-expanded', 'true');
    panel!.setAttribute('role', 'dialog');
    panel!.setAttribute('aria-modal', 'true');
    panel!.setAttribute('aria-label', 'Menú');
    for (const elemento of fuera) elemento.inert = true;
    document.body.classList.add('menu-abierto');
    cerrar!.focus();
  }

  function cerrarMenu(devolverFoco = true) {
    if (!estaAbierto()) return;
    barra!.removeAttribute('data-abierto');
    abrir!.setAttribute('aria-expanded', 'false');
    panel!.removeAttribute('role');
    panel!.removeAttribute('aria-modal');
    panel!.removeAttribute('aria-label');
    for (const elemento of fuera) elemento.inert = false;
    document.body.classList.remove('menu-abierto');
    if (devolverFoco) abrir!.focus();
  }

  abrir.addEventListener('click', () => (estaAbierto() ? cerrarMenu() : abrirMenu()));
  cerrar.addEventListener('click', () => cerrarMenu());
  velo.addEventListener('click', () => cerrarMenu());

  // Elegir un enlace cierra el menú; la página nueva ya empieza arriba.
  panel.addEventListener('click', (evento) => {
    if ((evento.target as Element).closest('a[href]')) cerrarMenu(false);
  });

  document.addEventListener('keydown', (evento) => {
    if (!estaAbierto()) return;
    const objetivo = evento.target as Element;
    // Dentro de un diálogo abierto (importar progreso) las teclas son de él.
    if (objetivo.closest('dialog[open]')) return;
    if (evento.key === 'Escape') {
      evento.preventDefault();
      cerrarMenu();
    } else if (evento.key === 'Tab') {
      const lista = enfocables(panel);
      const siguiente = siguienteEnfocable(lista, document.activeElement as HTMLElement | null, evento.shiftKey);
      if (siguiente) {
        evento.preventDefault();
        siguiente.focus();
      }
    }
  });

  // Si la ventana se ensancha con el menú abierto, vuelve la barra fija.
  celular.addEventListener('change', () => {
    if (!celular.matches) cerrarMenu(false);
  });
}
