import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { problemasDeAccesibilidad } from '../scripts/sitio/sitio.ts';

const pagina = (cuerpo: string, cabeza = '<title>Prueba</title>', html = '<html lang="es">') =>
  `<!doctype html>${html}<head>${cabeza}</head><body>${cuerpo}</body></html>`;

const revisar = (...paginas: string[]) =>
  problemasDeAccesibilidad({
    textos: new Map(paginas.map((p, i) => [`p${i}/index.html`, p])),
    archivos: new Set(),
  }).map((p) => p.problema);

const BIEN = '<nav aria-label="Principal"><a href="/a">Inicio</a></nav><main><h1>Título</h1><h2>Sub</h2><h3>Sub sub</h3><h2>Otro</h2></main>';

describe('estructura accesible del sitio compilado', () => {
  test('una página bien armada no tiene problemas', () => {
    assert.deepEqual(revisar(pagina(BIEN)), []);
  });

  test('sin idioma, sin título o con título vacío', () => {
    assert.match(revisar(pagina(BIEN, '<title>X</title>', '<html>'))[0]!, /idioma/);
    assert.match(revisar(pagina(BIEN, ''))[0]!, /<title>/);
    assert.match(revisar(pagina(BIEN, '<title>  </title>'))[0]!, /<title>/);
  });

  test('tiene que haber un solo h1 y una sola región principal', () => {
    assert.ok(revisar(pagina('<main><h2>x</h2></main>')).some((p) => /0 encabezados h1/.test(p)));
    assert.ok(revisar(pagina('<main><h1>a</h1><h1>b</h1></main>')).some((p) => /2 encabezados h1/.test(p)));
    assert.ok(revisar(pagina('<h1>a</h1>')).some((p) => /0 regiones <main>/.test(p)));
    assert.ok(revisar(pagina('<main><h1>a</h1></main><main></main>')).some((p) => /2 regiones <main>/.test(p)));
  });

  test('los encabezados no saltan niveles, pero sí pueden subir de golpe', () => {
    assert.ok(revisar(pagina('<main><h1>a</h1><h3>c</h3></main>')).some((p) => /h1 seguido de h3/.test(p)));
    assert.deepEqual(revisar(pagina('<main><h1>a</h1><h2>b</h2><h3>c</h3><h2>d</h2></main>')), []);
  });

  test('lo que está en <template> o en <dialog> no cuenta para el orden de los encabezados', () => {
    const plantilla = '<template><h4>suelto</h4></template><dialog><h2>Diálogo</h2></dialog>';
    assert.deepEqual(revisar(pagina(`<header>${plantilla}</header><main><h1>a</h1><h2>b</h2></main>`)), []);
  });

  test('enlaces sin nombre o con nombres vagos', () => {
    const rotos = revisar(pagina('<main><h1>a</h1><a href="/x"></a><a href="/y"> <span></span> </a><a href="/z">aquí</a><a href="/w">Más.</a></main>'));
    assert.equal(rotos.filter((p) => /sin nombre accesible/.test(p)).length, 2);
    assert.equal(rotos.filter((p) => /poco claro/.test(p)).length, 2);
    assert.deepEqual(revisar(pagina('<main><h1>a</h1><a href="/x" aria-label="Abrir x"><svg></svg></a><a href="/y"><img src="a.png" alt="Logo"></a></main>')), []);
  });

  test('un ancla sin href (destino) no se revisa como enlace', () => {
    assert.deepEqual(revisar(pagina('<main><h1>a</h1><a id="destino"></a></main>')), []);
  });

  test('botones sin nombre', () => {
    assert.ok(revisar(pagina('<main><h1>a</h1><button type="button"></button></main>')).some((p) => /botón sin nombre/.test(p)));
    assert.deepEqual(revisar(pagina('<main><h1>a</h1><button type="button" aria-label="Cerrar">×</button><button>Ir</button></main>')), []);
  });

  test('campos con etiqueta: for, dentro de label, aria-label; los ocultos no se piden', () => {
    const bien = '<main><h1>a</h1><label for="u">Usuario</label><input id="u"><label>Sí <input type="checkbox"></label><input aria-label="Buscar"><input type="hidden"><input type="submit"></main>';
    assert.deepEqual(revisar(pagina(bien)), []);
    assert.ok(revisar(pagina('<main><h1>a</h1><input id="x"></main>')).some((p) => /campo sin etiqueta/.test(p)));
  });

  test('imágenes sin alt y nav sin nombre', () => {
    assert.ok(revisar(pagina('<main><h1>a</h1><img src="a.png"></main>')).some((p) => /alt/.test(p)));
    assert.deepEqual(revisar(pagina('<main><h1>a</h1><img src="a.png" alt=""></main>')), []);
    assert.ok(revisar(pagina('<nav></nav><main><h1>a</h1></main>')).some((p) => /<nav> sin nombre/.test(p)));
  });

  test('las referencias aria deben apuntar a un id que exista', () => {
    const mal = revisar(pagina('<main><h1 id="t">a</h1><section aria-labelledby="t falta"></section><button aria-controls="panel" aria-label="x"></button></main>'));
    assert.equal(mal.filter((p) => /no existe/.test(p)).length, 2);
    assert.deepEqual(revisar(pagina('<main><h1 id="t">a</h1><section aria-labelledby="t"></section><div id="panel"></div><button aria-controls="panel" aria-label="x"></button></main>')), []);
  });

  test('los archivos que no son HTML se ignoran', () => {
    assert.deepEqual(
      problemasDeAccesibilidad({ textos: new Map([['a.css', 'h1{}']]), archivos: new Set() }),
      [],
    );
  });
});

describe('enlaces externos', () => {
  const externo = (atributos: string, texto: string) => revisar(pagina(`<main><h1>a</h1><a href="https://x.org" target="_blank"${atributos}>${texto}</a></main>`));

  test('abrir otra pestaña exige rel="noopener noreferrer" y avisarlo en el nombre', () => {
    assert.deepEqual(externo(' rel="noopener noreferrer"', 'Abrir la fuente. Se abre en una pestaña nueva.'), []);
    assert.ok(externo(' rel="noopener"', 'Abrir. Se abre en una pestaña nueva.').some((p) => /noopener noreferrer/.test(p)));
    assert.ok(externo('', 'Abrir. Se abre en una pestaña nueva.').some((p) => /noopener noreferrer/.test(p)));
    assert.ok(externo(' rel="noopener noreferrer"', 'Abrir la fuente').some((p) => /pestaña nueva/.test(p)));
  });
});
