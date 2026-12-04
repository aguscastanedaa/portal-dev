import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import {
  cargasExternas,
  enlacesFaltantes,
  enlacesRotos,
  idsRepetidos,
  indicesIncompletos,
  paginasEsperadas,
  paginasSobrantes,
  type Estructura,
  type Sitio,
} from '../scripts/sitio/sitio.ts';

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

const estructura: Estructura = {
  etapas: ['e0', 'e4b'],
  unidades: [
    { id: 'e0-a', etapa: 'e0', contenido: 'parcial' },
    { id: 'e0-p', etapa: 'e0', contenido: 'planificada' },
  ],
  subtemas: [
    { id: 'e0-a-uno', unidad: 'e0-a' },
    { id: 'e0-a-dos', unidad: 'e0-a' },
    { id: 'e0-p-x', unidad: 'e0-p' },
  ],
  // La planificada también tiene archivo, y no le corresponde página.
  cuestionarios: ['e0-a', 'e0-p'],
};

describe('páginas de unidades y subtemas', () => {
  test('esperadas: fijas, etapas, unidades abiertas, sus subtemas y su cuestionario', () => {
    const paginas = paginasEsperadas(estructura);
    assert.equal(paginas.length, 5 + 2 + 1 + 2 + 1);
    assert.ok(paginas.includes('unidades/e0-a/cuestionario/index.html'));
    assert.ok(paginas.includes('unidades/e0-a/e0-a-dos/index.html'));
    assert.ok(!paginas.some((p) => p.includes('e0-p')), 'una planificada no tiene páginas');
  });

  test('sin unidades abiertas solo quedan las fijas y las de etapa', () => {
    assert.equal(paginasEsperadas({ etapas: ['e0'], unidades: [], subtemas: [], cuestionarios: [] }).length, 6);
  });

  test('una página de una unidad planificada sobra', () => {
    const s = sitio({ 'unidades/index.html': '', 'unidades/e0-p/index.html': '' });
    assert.deepEqual(paginasSobrantes(s, estructura), ['unidades/e0-p/index.html']);
  });

  const enlaces = (...destinos: string[]) => destinos.map((d) => `<a href="${d}">x</a>`).join('');
  const todos = ['/unidades/e0-a/e0-a-uno', '/unidades/e0-a/e0-a-dos'];
  const cuestionario = '/unidades/e0-a/cuestionario';
  const completas = {
    'unidades/index.html': enlaces('/unidades/e0-a'),
    'etapas/e0/index.html': enlaces('/unidades/e0-a/'),
    'unidades/e0-a/index.html': enlaces(...todos, cuestionario),
    'unidades/e0-a/e0-a-uno/index.html': enlaces(...todos, `${cuestionario}?desde=e0-a-uno`),
    'unidades/e0-a/e0-a-dos/index.html': enlaces(...todos, `${cuestionario}/`),
  };

  test('con toda la navegación no falta ningún enlace', () => {
    assert.deepEqual(enlacesFaltantes(sitio(completas), estructura), []);
  });

  for (const pagina of Object.keys(completas) as (keyof typeof completas)[]) {
    test(`detecta un enlace que falta en ${pagina}`, () => {
      const faltan = enlacesFaltantes(sitio({ ...completas, [pagina]: '' }), estructura);
      assert.ok(faltan.length > 0 && faltan.every((f) => f.desde === pagina), JSON.stringify(faltan));
    });
  }

  test('detecta que falta el enlace al cuestionario', () => {
    const sin = sitio({ ...completas, 'unidades/e0-a/e0-a-uno/index.html': enlaces(...todos) });
    assert.deepEqual(enlacesFaltantes(sin, estructura), [
      { desde: 'unidades/e0-a/e0-a-uno/index.html', destino: cuestionario },
    ]);
  });

  test('detecta ids repetidos en una página', () => {
    const s = sitio({ 'a.html': '<p id="x"></p><p id="x"></p>', 'b.html': '<p id="x"></p>' });
    assert.deepEqual(idsRepetidos(s), [{ desde: 'a.html', id: 'x' }]);
  });
});

describe('índice de subtemas en el sitio compilado (M6)', () => {
  const estructura: Estructura = {
    etapas: ['e0'],
    unidades: [
      { id: 'u1', etapa: 'e0', contenido: 'parcial', subtemasPlan: [{ id: 'u1-a' }, { id: 'u1-b' }] },
      { id: 'u2', etapa: 'e0', contenido: 'planificada', subtemasPlan: [{ id: 'u2-a' }] },
    ],
    subtemas: [{ id: 'u1-a', unidad: 'u1' }],
    cuestionarios: [],
  };
  const fila = (id: string, unidad: string, enlace: boolean) =>
    `<li data-indice-subtema="${id}">${enlace ? `<a href="/unidades/${unidad}/${id}">x</a>` : '<span>x</span>'}</li>`;
  const completo = {
    'etapas/e0/index.html': fila('u1-a', 'u1', true) + fila('u1-b', 'u1', false) + fila('u2-a', 'u2', false),
    'unidades/u1/index.html': fila('u1-a', 'u1', true) + fila('u1-b', 'u1', false),
  };

  test('un sitio con todos los subtemas del plan no informa nada', () => {
    assert.deepEqual(indicesIncompletos(sitio(completo), estructura), []);
  });

  test('un subtema planificado que falta en el índice de la etapa o de la unidad', () => {
    const roto = { ...completo, 'etapas/e0/index.html': fila('u1-a', 'u1', true) + fila('u2-a', 'u2', false) };
    assert.deepEqual(indicesIncompletos(sitio(roto), estructura).map((f) => `${f.desde}: ${f.destino}`), [
      'etapas/e0/index.html: el subtema "u1-b" en el índice',
    ]);
  });

  test('un subtema escrito sin enlace', () => {
    const roto = { ...completo, 'unidades/u1/index.html': fila('u1-a', 'u1', false) + fila('u1-b', 'u1', false) };
    assert.deepEqual(indicesIncompletos(sitio(roto), estructura).map((f) => f.destino), ['el enlace al subtema escrito "u1-a"']);
  });

  test('una unidad planificada solo se exige en el índice de su etapa; sin plan no se exige nada', () => {
    const sinPlan: Estructura = { ...estructura, unidades: estructura.unidades.map((u) => ({ id: u.id, etapa: u.etapa, contenido: u.contenido })) };
    assert.deepEqual(indicesIncompletos(sitio({}), sinPlan), []);
  });
});
