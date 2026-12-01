/**
 * Buscador del glosario. Sin este script se ve la lista completa. El HTML ya
 * trae todos los términos: acá solo se muestran u ocultan.
 */
import { coincide, textoDeResultados } from '../lib/glosario/filtro.ts';

const buscador = document.querySelector<HTMLFormElement>('[data-buscador]');
const campo = buscador?.querySelector<HTMLInputElement>('[data-consulta]');
const limpiar = buscador?.querySelector<HTMLButtonElement>('[data-limpiar]');
const cantidad = buscador?.querySelector<HTMLElement>('[data-cantidad]');
const anuncio = buscador?.querySelector<HTMLElement>('[data-anuncio]');
const sinResultados = document.querySelector<HTMLElement>('[data-sin-resultados]');
const terminos = [...document.querySelectorAll<HTMLElement>('[data-termino]')];

/** Lo que se busca: nombre, otros nombres, definición y ejemplo (no los enlaces de "aparece en"). */
const textos = terminos.map((t) =>
  [...t.querySelectorAll('h2, .markdown, p.secundario-texto:not(.aparece *)')].map((e) => e.textContent).join(' '),
);

let pendiente: ReturnType<typeof setTimeout> | undefined;

function filtrar() {
  if (!campo || !cantidad || !anuncio || !limpiar) return;
  const consulta = campo.value;
  let visibles = 0;
  terminos.forEach((termino, i) => {
    const ver = coincide(textos[i] ?? '', consulta);
    termino.hidden = !ver;
    if (ver) visibles += 1;
  });
  const texto = textoDeResultados(visibles, terminos.length, consulta);
  cantidad.textContent = texto;
  limpiar.hidden = consulta === '';
  if (sinResultados) sinResultados.hidden = visibles > 0;
  // El anuncio espera a que se deje de escribir, para no leer cada letra.
  clearTimeout(pendiente);
  pendiente = setTimeout(() => {
    anuncio.textContent = texto;
  }, 500);
}

/** Va al término del ancla y lo enfoca; si un filtro lo oculta, lo quita. */
function irAlAncla() {
  const id = decodeURIComponent(location.hash.slice(1));
  const destino = id ? terminos.find((t) => t.id === id) : undefined;
  if (!destino) return;
  if (destino.hidden && campo) {
    campo.value = '';
    filtrar();
  }
  destino.scrollIntoView({ block: 'start' });
  destino.focus({ preventScroll: true });
}

if (buscador && campo && limpiar && terminos.length > 0) {
  buscador.hidden = false;
  buscador.addEventListener('submit', (evento) => evento.preventDefault());
  campo.addEventListener('input', filtrar);
  campo.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && campo.value !== '') {
      campo.value = '';
      filtrar();
    }
  });
  limpiar.addEventListener('click', () => {
    campo.value = '';
    filtrar();
    campo.focus();
  });
}
addEventListener('hashchange', irAlAncla);
irAlAncla();
