import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { cargasExternas, enlacesRotos, paginasEsperadas, type Sitio } from '../scripts/sitio/sitio.ts';

function sitio(paginas: Record<string, string>, otros: string[] = []): Sitio {
  const textos = new Map(Object.entries(paginas));
  return { textos, archivos: new Set([...textos.keys(), ...otros]) };
}

const motivos = (s: Sitio) => enlacesRotos(s).map((r) => `${r.destino} -> ${r.motivo}`);

describe('enlaces internos del sitio compilado', () => {
  const buenas = {
    'index.html': '<meta http-equiv="refresh" content="0; url=/roadmap">',
    'roadmap/index.html':
      '<a href="/etapas/e0">E0</a> <a href="#abajo">x</a> <p id="abajo"></p> <a href="/bibliografia?recurso=uno#ficha-uno">r</a> <a href="https://example.com/no-se-revisa">e</a>',
    'etapas/e0/index.html': '<a href="/roadmap/">volver</a><link rel="icon" href="/favicon.svg">',
    'bibliografia/index.html': '<article id="ficha-uno" data-ficha="uno"></article>',
  };

  test('un sitio correcto no informa nada', () => {
    assert.deepEqual(motivos(sitio(buenas, ['favicon.svg'])), []);
  });

  const casos: [string, string, RegExp][] = [
    ['página inexistente', '<a href="/etapas/e99">x</a>', /no existe la página/],
    ['archivo inexistente', '<script src="/_astro/nada.js"></script>', /no existe la página o el archivo/],
    ['ancla inexistente', '<a href="/bibliografia#nada">x</a>', /no existe el ancla #nada/],
    ['recurso inexistente', '<a href="/bibliografia?recurso=dos">x</a>', /no existe el recurso "dos"/],
    ['redirección rota', '<meta http-equiv="refresh" content="0; url=/nada">', /no existe la página/],
  ];
  for (const [nombre, html, esperado] of casos) {
    test(nombre, () => {
      const hallados = motivos(sitio({ ...buenas, 'x/index.html': html }, ['favicon.svg']));
      assert.equal(hallados.length, 1, hallados.join('\n'));
      assert.match(hallados[0]!, esperado);
    });
  }

  test('ignora lo que está dentro de <script>', () => {
    const s = sitio({ 'index.html': '<script type="application/json">{"x":"<a href=\\"/nada\\">"}</script>' });
    assert.deepEqual(enlacesRotos(s), []);
  });
});

describe('nada se carga de internet', () => {
  test('detecta hojas, scripts, imágenes y fuentes externas', () => {
    const s = sitio({
      'a.html':
        '<link rel="stylesheet" href="https://fonts.example.com/x.css"><script src="//cdn.example.com/x.js"></script><img src="https://example.com/i.png">',
      'b.css': '@font-face { src: url("https://example.com/f.woff2") } @import "https://example.com/c.css";',
    });
    assert.equal(cargasExternas(s).length, 5);
  });

  test('un enlace para navegar no es una carga', () => {
    assert.deepEqual(cargasExternas(sitio({ 'a.html': '<a href="https://example.com">x</a>' })), []);
  });
});

test('páginas esperadas: las fijas más una por etapa', () => {
  const paginas = paginasEsperadas(['e0', 'e4b']);
  assert.ok(paginas.includes('etapas/e4b/index.html'));
  assert.equal(paginas.length, 7);
});
