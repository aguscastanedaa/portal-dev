import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { analizarCuadros, convertirCuadros, TIPOS_DE_CUADRO } from '../src/lib/contenido/cuadros.ts';
import { fragmentoConMarcas } from '../src/lib/sitio/markdown.ts';

const mensajes = (markdown: string) => analizarCuadros(markdown).problemas.map((p) => `${p.linea}: ${p.mensaje}`);

describe('revisión de cuadros destacados', () => {
  test('los cuatro tipos bien escritos', () => {
    const md = '> [!MODELO]\n> a\n\nTexto\n\n> [!ERROR]\n> b\n\n> [!EJEMPLO]\n> c\n>\n> d\n\n> [!OJO]\n> e\n';
    const { cuadros, problemas } = analizarCuadros(md);
    assert.deepEqual(problemas, []);
    assert.deepEqual(cuadros.map((c) => c.tipo), ['MODELO', 'ERROR', 'EJEMPLO', 'OJO']);
    assert.deepEqual(cuadros.map((c) => c.linea), [1, 6, 9, 14]);
  });

  test('una cita común no es un cuadro y no da problemas', () => {
    assert.deepEqual(analizarCuadros('> una cita\n> de dos líneas\n').problemas, []);
    assert.deepEqual(analizarCuadros('> una cita\n> de dos líneas\n').cuadros, []);
  });

  test('tipo desconocido, en minúsculas o mal escrito', () => {
    assert.match(mensajes('> [!NOTA]\n> x')[0]!, /^1: Tipo de cuadro desconocido "\[!NOTA\]"\. Los tipos son MODELO, ERROR, EJEMPLO, OJO/);
    assert.match(mensajes('> [!modelo]\n> x')[0]!, /¿quisiste decir \[!MODELO\]\?/);
    assert.match(mensajes('> [!]\n> x')[0]!, /desconocido/);
  });

  test('marca sin cerrar o con espacios', () => {
    assert.match(mensajes('> [!MODELO\n> x')[0]!, /mal formada/);
    assert.match(mensajes('> [! MODELO]\n> x')[0]!, /desconocido|mal formada/);
  });

  test('el texto no puede ir en la línea de la marca', () => {
    assert.match(mensajes('> [!OJO] cuidado\n> x')[0]!, /no puede haber texto en la misma línea/);
  });

  test('un cuadro vacío es un error', () => {
    assert.match(mensajes('> [!ERROR]\n')[0]!, /está vacío/);
    assert.match(mensajes('> [!ERROR]\n>\n>   \n')[0]!, /está vacío/);
  });

  test('un cuadro no admite una cita adentro', () => {
    assert.match(mensajes('> [!EJEMPLO]\n> uno\n> > otra\n')[0]!, /^3: Un cuadro \[!EJEMPLO\] no puede tener una cita adentro/);
  });

  test('dentro de un bloque de código las marcas son texto', () => {
    assert.deepEqual(analizarCuadros('```md\n> [!NOTA]\n> x\n```\n').problemas, []);
    assert.deepEqual(analizarCuadros('~~~\n> [!MODELO\n~~~\n').problemas, []);
  });

  test('informa todos los problemas, con su línea', () => {
    const lista = mensajes('> [!A]\n> x\n\ntexto\n\n> [!OJO]\n');
    assert.equal(lista.length, 2);
    assert.match(lista[0]!, /^1:/);
    assert.match(lista[1]!, /^6:/);
  });
});

describe('conversión de cuadros a HTML', () => {
  test('rótulo en texto, ícono oculto y cuerpo', () => {
    const html = convertirCuadros('<blockquote>\n<p>[!MODELO]\nUn texto.</p>\n<ul>\n<li>a</li>\n</ul>\n</blockquote>');
    assert.match(html, /^<div class="cuadro cuadro-modelo"><p class="cuadro-rotulo"><svg class="cuadro-icono" aria-hidden="true"/);
    assert.match(html, /<span class="cuadro-nombre">Modelo mental<\/span>/);
    assert.match(html, /<div class="cuadro-cuerpo"><p>Un texto\.<\/p>\n<ul>/);
    assert.doesNotMatch(html, /\[!|blockquote/);
  });

  test('marca sola en la primera línea y el texto en un párrafo aparte', () => {
    const html = convertirCuadros('<blockquote>\n<p>[!OJO]</p>\n<p>Texto.</p>\n</blockquote>');
    assert.match(html, /<div class="cuadro-cuerpo"><p>Texto\.<\/p>\n<\/div>/);
  });

  test('una cita común queda como cita', () => {
    const html = '<blockquote>\n<p>cita</p>\n</blockquote>';
    assert.equal(convertirCuadros(html), html);
  });

  test('una marca desconocida detiene la compilación', () => {
    assert.throws(() => convertirCuadros('<blockquote>\n<p>[!NOTA]\nx</p>\n</blockquote>'), /tipo desconocido \[!NOTA\]/);
  });

  test('los cuatro tipos tienen rótulo, clase e ícono distintos', () => {
    const rotulos = new Set(Object.values(TIPOS_DE_CUADRO).map((t) => t.rotulo));
    const clases = new Set(Object.values(TIPOS_DE_CUADRO).map((t) => t.clase));
    assert.equal(rotulos.size, 4);
    assert.equal(clases.size, 4);
    const iconos = new Set(Object.keys(TIPOS_DE_CUADRO).map((t) => convertirCuadros(`<blockquote>\n<p>[!${t}]\nx</p>\n</blockquote>`).match(/<svg.*?<\/svg>/)![0]));
    assert.equal(iconos.size, 4);
  });
});

describe('cuadros en una diapositiva completa', () => {
  const resolutor = {
    origen: 'Subtema "prueba", diapositiva 3',
    termino: (id: string) => (id === 'x' ? 'Término X' : undefined),
    referencia: () => undefined,
  };
  const ajustes = { prefijo: 'd3-', bajar: 1, minimo: 3 };

  test('el contenido del cuadro conserva código, términos y listas', async () => {
    const { html, terminos } = await fragmentoConMarcas(
      'Antes.\n\n> [!ERROR]\n> Escribir `Ls` en vez de `ls`; ver {{t:x}}.\n>\n> - uno\n> - dos\n\nDespués.',
      resolutor,
      ajustes,
    );
    assert.match(html, /<div class="cuadro cuadro-error">/);
    assert.match(html, /<code>Ls<\/code> en vez de <code>ls<\/code>; ver <button type="button" class="termino"/);
    assert.match(html, /<li>uno<\/li>/);
    assert.deepEqual(terminos, ['x']);
    assert.match(html, /<p>Antes\.<\/p>/);
    assert.match(html, /<p>Después\.<\/p>\s*$/);
  });

  test('una marca mal formada detiene la compilación con el origen y la línea', async () => {
    await assert.rejects(
      fragmentoConMarcas('Hola.\n\n> [!CUIDADO]\n> x', resolutor, ajustes),
      /Subtema "prueba", diapositiva 3: cuadro destacado mal formado\. línea 3 de ese texto: Tipo de cuadro desconocido "\[!CUIDADO\]"/,
    );
  });
});
