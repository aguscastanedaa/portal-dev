/**
 * El visor de presentaciones. La página ya trae todas las diapositivas escritas
 * una debajo de otra; si este script corre, muestra una por vez. reveal.js solo
 * lleva cuál está a la vista (ADR 005): controles, teclado, explicación,
 * pantalla completa y definiciones son propios.
 */
import Reveal from 'reveal.js';
import { recordarDiapositiva } from '../lib/progreso/acciones.ts';
import { diapositivaInicial } from '../lib/progreso/derivar.ts';
import { accionDeTecla, anuncioDeDiapositiva, ubicarVentana, type Accion } from '../lib/visor/logica.ts';
import { progreso, publicarCambio } from './progreso-compartido.ts';

/** La elección de ver o no la explicación dura lo que la pestaña. */
const CLAVE_DE_EXPLICACION = 'formacion.visor.explicacion';

const CAMPOS = 'input, textarea, select, [contenteditable]:not([contenteditable="false"])';

function leerPreferencia(): boolean {
  try {
    return window.sessionStorage.getItem(CLAVE_DE_EXPLICACION) === 'abierta';
  } catch {
    return false;
  }
}

function guardarPreferencia(abierta: boolean) {
  try {
    window.sessionStorage.setItem(CLAVE_DE_EXPLICACION, abierta ? 'abierta' : 'cerrada');
  } catch {
    // Sin almacenamiento, la elección vale solo mientras no se cambie de página.
  }
}

async function iniciar(raiz: HTMLElement) {
  const buscar = <T extends HTMLElement = HTMLElement>(selector: string) => raiz.querySelector<T>(selector)!;
  const todos = (selector: string) => [...raiz.querySelectorAll<HTMLElement>(selector)];

  const subtema = raiz.dataset.visor!;
  const secciones = todos('[data-diapositiva]');
  const total = secciones.length;
  if (total === 0) return;

  const mazoElemento = buscar('.reveal');
  const escenario = buscar('[data-visor-escenario]');
  const controles = buscar('[data-visor-controles]');
  const cabecera = buscar('[data-visor-cabecera]');
  const explicacion = buscar('[data-visor-explicacion]');
  const sinNota = buscar('[data-visor-sin-nota]');
  const anuncio = buscar('[data-visor-anuncio]');
  const botones = {
    anterior: buscar<HTMLButtonElement>('[data-visor-accion="anterior"]'),
    siguiente: buscar<HTMLButtonElement>('[data-visor-accion="siguiente"]'),
    maximizar: buscar<HTMLButtonElement>('[data-visor-accion="maximizar"]'),
    salir: buscar<HTMLButtonElement>('[data-visor-accion="salir"]'),
    explicacion: buscar<HTMLButtonElement>('[data-visor-accion="explicacion"]'),
  };

  const mazo = new Reveal(mazoElemento, {
    embedded: true,
    // Sin escalado propio: el tamaño y el desplazamiento los resuelve el CSS.
    disableLayout: true,
    keyboard: false,
    touch: false,
    controls: false,
    progress: false,
    slideNumber: false,
    center: false,
    fragments: false,
    overview: false,
    help: false,
    pause: false,
    jumpToSlide: false,
    transition: 'none',
    backgroundTransition: 'none',
    autoAnimate: false,
    autoSlide: 0,
    mouseWheel: false,
    previewLinks: false,
    hideInactiveCursor: false,
    // No toca la dirección, no acepta órdenes de otras ventanas y no mueve el foco.
    hash: false,
    history: false,
    respondToHashChanges: false,
    postMessage: false,
    postMessageEvents: false,
    focusBodyOnPageVisibilityChange: false,
  });
  await mazo.initialize();

  // reveal.js se declara "application", lo que cambia cómo lo recorre un lector de
  // pantalla, y anuncia la diapositiva entera: se quitan las dos cosas.
  mazoElemento.removeAttribute('role');
  const anuncioDeReveal = mazoElemento.querySelector('.aria-status');
  anuncioDeReveal?.setAttribute('aria-live', 'off');
  anuncioDeReveal?.setAttribute('aria-hidden', 'true');

  // Las explicaciones pasan al panel de abajo de los controles.
  const notas = todos('[data-nota]');
  explicacion.append(...notas);

  let actual = 0;
  let maximizado = false;
  let enPantallaCompleta = false;
  /** Fuera de pantalla completa se recuerda; dentro, empieza cerrada cada vez. */
  let abiertaNormal = leerPreferencia();
  let abiertaMaximizada = false;
  const inertes: HTMLElement[] = [];

  const explicacionAbierta = () => (maximizado ? abiertaMaximizada : abiertaNormal);

  function mostrarExplicacion() {
    const abierta = explicacionAbierta();
    botones.explicacion.setAttribute('aria-expanded', String(abierta));
    explicacion.hidden = !abierta;
    let hay = false;
    for (const nota of notas) {
      const es = Number(nota.dataset.nota) === actual + 1;
      nota.hidden = !es;
      hay ||= es;
    }
    sinNota.hidden = hay;
  }

  function guardarPosicion() {
    const lectura = progreso.leer();
    // Si lo guardado está dañado, moverse por las diapositivas no lo pisa.
    if (lectura.aviso?.tipo === 'ilegible' || lectura.aviso?.tipo === 'parcial') return;
    if ((lectura.documento.diapositivas[subtema] ?? 1) === actual + 1) return;
    publicarCambio(progreso.cambiar((documento) => recordarDiapositiva(documento, subtema, actual + 1)));
  }

  function mostrar(indice: number, { porElUsuario }: { porElUsuario: boolean }) {
    const destino = Math.min(Math.max(indice, 0), total - 1);
    // Si el foco estaba en la diapositiva que se va, pasa al escenario.
    const teniaElFoco = secciones[actual]!.contains(document.activeElement) && destino !== actual;
    actual = destino;
    mazo.slide(actual);
    escenario.scrollTop = 0;
    if (teniaElFoco) escenario.focus({ preventScroll: true });

    for (const contador of todos('[data-visor-contador]')) contador.textContent = `${actual + 1} de ${total}`;
    for (const faltan of todos('[data-visor-faltan]')) {
      const quedan = total - actual - 1;
      faltan.textContent = quedan === 0 ? 'última' : quedan === 1 ? 'falta 1' : `faltan ${quedan}`;
    }
    buscar('[data-visor-barra]').style.width = `${((actual + 1) / total) * 100}%`;
    // aria-disabled y no disabled: el botón conserva el foco al llegar al extremo.
    botones.anterior.setAttribute('aria-disabled', String(actual === 0));
    botones.siguiente.setAttribute('aria-disabled', String(actual === total - 1));
    mostrarExplicacion();

    if (porElUsuario) {
      const titulo = secciones[actual]!.querySelector('h1, h2, h3, h4, h5, h6')?.textContent ?? '';
      anuncio.textContent = anuncioDeDiapositiva(actual + 1, total, titulo);
      guardarPosicion();
    }
  }

  function alternarExplicacion() {
    if (maximizado) abiertaMaximizada = !abiertaMaximizada;
    else {
      abiertaNormal = !abiertaNormal;
      guardarPreferencia(abiertaNormal);
    }
    // Si el foco estaba dentro de lo que se cierra, vuelve al botón.
    if (!explicacionAbierta() && explicacion.contains(document.activeElement)) botones.explicacion.focus();
    mostrarExplicacion();
  }

  /** Sin pantalla completa del navegador: una capa encima de todo lo demás. */
  function superponer() {
    for (let nodo: HTMLElement = raiz; nodo !== document.body; nodo = nodo.parentElement!) {
      for (const hermano of nodo.parentElement!.children) {
        if (hermano !== nodo && hermano instanceof HTMLElement && !hermano.inert) {
          hermano.inert = true;
          inertes.push(hermano);
        }
      }
    }
    raiz.setAttribute('role', 'dialog');
    raiz.setAttribute('aria-modal', 'true');
    raiz.setAttribute('aria-label', `Presentación a pantalla completa: ${raiz.dataset.titulo}`);
  }

  function quitarSuperposicion() {
    for (const elemento of inertes.splice(0)) elemento.inert = false;
    raiz.removeAttribute('role');
    raiz.removeAttribute('aria-modal');
    raiz.removeAttribute('aria-label');
  }

  function vestir(si: boolean) {
    maximizado = si;
    raiz.classList.toggle('visor-maximizado', si);
    document.documentElement.classList.toggle('visor-sin-desplazamiento', si);
    cabecera.hidden = !si;
    botones.maximizar.hidden = si;
    // Maximizada, la diapositiva larga se desplaza por dentro y con el teclado.
    escenario.tabIndex = si ? 0 : -1;
    mostrarExplicacion();
  }

  async function maximizar() {
    if (maximizado) return;
    abiertaMaximizada = false;
    vestir(true);
    botones.salir.focus();
    if (document.fullscreenEnabled && typeof raiz.requestFullscreen === 'function') {
      try {
        await raiz.requestFullscreen();
        // Se pudo haber salido mientras se esperaba.
        if (maximizado) enPantallaCompleta = true;
        else await document.exitFullscreen();
        return;
      } catch {
        // El navegador no la permitió: se usa la superposición.
      }
    }
    if (maximizado) superponer();
  }

  async function salir() {
    if (!maximizado) return;
    // Salir por cualquier camino (botón, Esc, o el navegador por su cuenta) deja cerrada la definición:
    // quedaría abierta, ubicada con las medidas de la pantalla completa.
    definicionAbierta()?.hidePopover();
    vestir(false);
    quitarSuperposicion();
    const estaba = enPantallaCompleta;
    enPantallaCompleta = false;
    if (estaba && document.fullscreenElement === raiz) {
      try {
        await document.exitFullscreen();
      } catch {
        // Ya estaba saliendo.
      }
    }
    botones.maximizar.focus();
  }

  // Esc en la pantalla completa del navegador sale sin avisar a la página.
  document.addEventListener('fullscreenchange', () => {
    if (enPantallaCompleta && document.fullscreenElement !== raiz) void salir();
  });

  const hacer: Record<Accion | 'maximizar', () => void> = {
    anterior: () => mostrar(actual - 1, { porElUsuario: true }),
    siguiente: () => mostrar(actual + 1, { porElUsuario: true }),
    explicacion: alternarExplicacion,
    maximizar: () => void maximizar(),
    salir: () => void salir(),
  };

  raiz.addEventListener('click', (evento) => {
    const boton = (evento.target as Element).closest<HTMLElement>('[data-visor-accion]');
    if (!boton || boton.getAttribute('aria-disabled') === 'true') return;
    hacer[boton.dataset.visorAccion as keyof typeof hacer]();
  });

  const definicionAbierta = () => document.querySelector<HTMLElement>('.definicion:popover-open');

  document.addEventListener('keydown', (evento) => {
    if (evento.defaultPrevented) return;
    const origen = evento.target instanceof Element ? evento.target : null;
    const desplazable = origen?.closest<HTMLElement>('pre, .desplazable');
    const accion = accionDeTecla(evento, {
      enCampo: origen?.closest(CAMPOS) != null,
      enZonaDesplazable: desplazable != null && desplazable.scrollWidth > desplazable.clientWidth,
      ventanaAbierta: definicionAbierta() !== null,
      maximizado,
    });
    if (!accion) return;
    evento.preventDefault();
    hacer[accion]();
  });

  /* ---------- Definiciones: junto al término y sin tapar los controles ---------- */

  let termino: HTMLElement | null = null;
  document.addEventListener(
    'click',
    (evento) => {
      const boton = (evento.target as Element).closest<HTMLElement>('button.termino');
      if (boton) termino = boton;
    },
    true,
  );

  function ubicar(ventana: HTMLElement) {
    if (!termino) return;
    ventana.style.maxHeight = '';
    const { top, left, maxHeight } = ubicarVentana({
      boton: termino.getBoundingClientRect(),
      controles: controles.getBoundingClientRect(),
      pantalla: { ancho: document.documentElement.clientWidth, alto: window.innerHeight },
      ventana: { ancho: ventana.offsetWidth, alto: ventana.scrollHeight + ventana.offsetHeight - ventana.clientHeight },
    });
    Object.assign(ventana.style, {
      margin: '0',
      inset: 'auto',
      top: `${top}px`,
      left: `${left}px`,
      maxHeight: `${maxHeight}px`,
    });
  }

  for (const ventana of document.querySelectorAll<HTMLElement>('.definicion')) {
    ventana.addEventListener('toggle', (evento) => {
      if ((evento as ToggleEvent).newState === 'open') ubicar(ventana);
      else ventana.removeAttribute('style');
    });
  }

  const reubicar = () => {
    const abierta = definicionAbierta();
    if (abierta) ubicar(abierta);
  };
  window.addEventListener('resize', reubicar);
  // En captura: también cuando se desplaza el escenario y no la página.
  document.addEventListener(
    'scroll',
    (evento) => {
      const abierta = definicionAbierta();
      if (abierta && !abierta.contains(evento.target as Node)) ubicar(abierta);
    },
    true,
  );

  /* ---------- Arranque ---------- */

  raiz.classList.add('visor-activo');
  escenario.tabIndex = -1;
  for (const elemento of todos('[data-visor-con-script]')) elemento.hidden = false;
  mostrar(diapositivaInicial(progreso.leer().documento, subtema, total) - 1, { porElUsuario: false });

  // Al achicarse la página, lo que se pedía con "#..." puede haber quedado corrido.
  const ancla = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (ancla) ancla.scrollIntoView();
}

const raiz = document.querySelector<HTMLElement>('[data-visor]');
if (raiz) {
  iniciar(raiz).catch((error: unknown) => {
    console.error(error);
    // La lista completa sigue estando: se quita lo que reveal.js haya ocultado.
    raiz.classList.remove('visor-activo');
    for (const seccion of raiz.querySelectorAll<HTMLElement>('[data-diapositiva]')) {
      seccion.hidden = false;
      seccion.inert = false;
      seccion.removeAttribute('aria-hidden');
      seccion.style.removeProperty('display');
    }
    raiz.querySelector<HTMLElement>('[data-visor-fallo]')!.hidden = false;
  });
}
