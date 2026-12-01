/**
 * Filtros y ficha elegida. Sin este script se ven todos los recursos y todas
 * las fichas, y cada recurso de la lista salta a la suya.
 */
const raiz = document.querySelector<HTMLElement>('[data-biblioteca]')!;
const todos = <T extends HTMLElement = HTMLElement>(selector: string) => [...raiz.querySelectorAll<T>(selector)];
const uno = <T extends HTMLElement = HTMLElement>(selector: string) => raiz.querySelector<T>(selector)!;

const fichas = todos('[data-ficha]');
const enlaces = todos<HTMLAnchorElement>('a[data-abrir]');
const botonesDeFiltro = todos<HTMLButtonElement>('button[data-filtro]');
const vacia = uno('[data-ficha-vacia]');

const idDeLaDireccion = () => new URLSearchParams(location.search).get('recurso');

const direccionDe = (id: string | null) =>
  id === null ? location.pathname : `${location.pathname}?recurso=${encodeURIComponent(id)}`;

function mostrarFicha(id: string | null) {
  let encontrada = false;
  for (const ficha of fichas) {
    ficha.hidden = ficha.dataset.ficha !== id;
    encontrada ||= !ficha.hidden;
  }
  vacia.hidden = encontrada;
  vacia.querySelector('p')!.textContent =
    id !== null && !encontrada
      ? `No hay ningún recurso con el id "${id}". Elegí uno de la lista.`
      : 'Elegí un recurso para ver su ficha.';
  for (const enlace of enlaces) {
    if (enlace.dataset.abrir === id) enlace.setAttribute('aria-current', 'true');
    else enlace.removeAttribute('aria-current');
  }
}

function cerrar() {
  const id = idDeLaDireccion();
  history.pushState(null, '', direccionDe(null));
  mostrarFicha(null);
  // El foco vuelve al recurso que estaba abierto.
  enlaces.find((e) => e.dataset.abrir === id)?.focus();
}

function filtrar(filtro: string) {
  for (const boton of botonesDeFiltro) boton.setAttribute('aria-pressed', String(boton.dataset.filtro === filtro));
  let visibles = 0;
  for (const elemento of todos('li[data-filtro-de-tipo]')) {
    elemento.hidden = filtro !== 'todos' && elemento.dataset.filtroDeTipo !== filtro;
    if (!elemento.hidden) visibles += 1;
  }
  uno('[data-sin-resultados]').hidden = visibles > 0;
  uno('[data-conteo]').textContent = visibles === 1 ? '1 recurso' : `${visibles} recursos`;

  // Si el recurso abierto quedó fuera del filtro, se cierra su ficha.
  const abierto = enlaces.find((e) => e.dataset.abrir === idDeLaDireccion());
  if (abierto?.closest('li')?.hidden) {
    history.replaceState(null, '', direccionDe(null));
    mostrarFicha(null);
  }
}

for (const enlace of enlaces) {
  enlace.addEventListener('click', (evento) => {
    // Ctrl, Mayús o botón central abren en otra pestaña, como cualquier enlace.
    if (evento.button !== 0 || evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey) return;
    evento.preventDefault();
    const id = enlace.dataset.abrir!;
    if (idDeLaDireccion() !== id) history.pushState(null, '', direccionDe(id));
    mostrarFicha(id);
    fichas.find((f) => f.dataset.ficha === id)?.querySelector('h2')?.focus();
  });
}

for (const boton of botonesDeFiltro) boton.addEventListener('click', () => filtrar(boton.dataset.filtro!));
for (const boton of todos('[data-cerrar]')) {
  boton.hidden = false;
  boton.addEventListener('click', cerrar);
}
document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape' && fichas.some((f) => !f.hidden)) cerrar();
});
window.addEventListener('popstate', () => mostrarFicha(idDeLaDireccion()));

uno('[data-filtros]').hidden = false;
mostrarFicha(idDeLaDireccion());

// Si se llegó con ?recurso=id y la ficha queda debajo de la lista (pantallas angostas), se lleva a la vista.
const abierta = fichas.find((f) => !f.hidden);
if (abierta && abierta.getBoundingClientRect().top > window.innerHeight * 0.6) abierta.scrollIntoView({ block: 'start' });
