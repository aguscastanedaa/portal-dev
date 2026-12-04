import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { ACCESOS } from '../src/lib/contenido/esquemas.ts';
import { ICONO_DE_ACCESO, insigniaDeAcceso, NOMBRE_DE_ACCESO } from '../src/lib/sitio/acceso.ts';
import { esVisible, textoDeConteo } from '../src/lib/sitio/bibliografia.ts';
import { buscarCita } from '../src/lib/sitio/lectura.ts';
import { apartarMarcas, colocarMarcas } from '../src/lib/sitio/marcas.ts';

describe('insignias de acceso', () => {
  test('cada valor tiene nombre e ícono propio, y los íconos son distintos', () => {
    assert.deepEqual(Object.values(NOMBRE_DE_ACCESO), ['Gratis', 'De pago', 'Acceso sin verificar']);
    const iconos = ACCESOS.map((a) => ICONO_DE_ACCESO[a]);
    assert.equal(new Set(iconos).size, ACCESOS.length);
  });

  test('ícono SVG oculto a lectores de pantalla, texto visible y nada de color como único dato', () => {
    for (const acceso of ACCESOS) {
      const html = insigniaDeAcceso(acceso);
      assert.match(html, /<svg [^>]*aria-hidden="true"/);
      assert.match(html, new RegExp(`class="insignia-acceso acceso-${acceso}" data-acceso="${acceso}"`));
      assert.ok(html.includes(NOMBRE_DE_ACCESO[acceso]));
      if (acceso === 'no-verificado') assert.doesNotMatch(html, /Acceso: /);
      else assert.match(html, /<span class="solo-lectores">Acceso: <\/span>/);
      assert.doesNotMatch(html, /<img|http:\/\/www\.w3\.org|style=/);
    }
  });
});

describe('filtro "Solo gratuitos"', () => {
  const recursos = [
    { filtro: 'cursos', acceso: 'pago' },
    { filtro: 'cursos', acceso: 'gratuito' },
    { filtro: 'libros', acceso: 'gratuito' },
    { filtro: 'libros', acceso: 'no-verificado' },
  ];
  const cuantos = (filtro: string, soloGratuitos: boolean) =>
    recursos.filter((r) => esVisible({ filtro, soloGratuitos }, r)).length;

  test('sin filtros se ve todo', () => assert.equal(cuantos('todos', false), 4));
  test('solo gratuitos deja los de acceso gratuito; el sin verificar no cuenta', () => assert.equal(cuantos('todos', true), 2));
  test('se combina con el tipo', () => {
    assert.equal(cuantos('cursos', false), 2);
    assert.equal(cuantos('cursos', true), 1);
    assert.equal(cuantos('libros', true), 1);
    assert.equal(cuantos('videos', true), 0);
  });

  test('el anuncio dice la cantidad y el filtro', () => {
    assert.equal(textoDeConteo(1, false), '1 recurso');
    assert.equal(textoDeConteo(0, false), '0 recursos');
    assert.equal(textoDeConteo(5, true), '5 recursos, solo gratuitos');
    assert.equal(textoDeConteo(1, true), '1 recurso, solo gratuitos');
  });
});

describe('{{ref}} con insignia', () => {
  const recursos = new Map([['rec', 'Recurso']]);
  const referencias = [{ recurso: 'rec', parteTipo: 'completo' } as never];
  const html = (acceso?: 'gratuito' | 'pago' | 'no-verificado') => {
    const cita = buscarCita('rec', recursos, referencias, new Map([['rec', { url: 'https://a.org', acceso }]]));
    const { markdown, marcas } = apartarMarcas('{{ref:rec}}');
    return colocarMarcas(`<p>${markdown}</p>`, marcas, {
      origen: 'prueba',
      termino: () => undefined,
      referencia: () => cita,
    }).html;
  };

  test('una referencia a un recurso de pago sale marcada, antes del enlace a la fuente', () => {
    const salida = html('pago');
    assert.match(salida, /data-acceso="pago"/);
    assert.ok(salida.indexOf('data-acceso') < salida.indexOf('Abrir la fuente'));
  });

  test('una gratuita sale con su insignia discreta', () => assert.match(html('gratuito'), /data-acceso="gratuito"/));
  test('sin dato de acceso no se inventa una insignia', () => assert.doesNotMatch(html(undefined), /insignia-acceso/));
});
