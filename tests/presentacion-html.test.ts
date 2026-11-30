/** El procesamiento de presentacion.md al compilar: diapositivas listas para el visor (M3). */
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { rotularBloques } from '../src/lib/sitio/html.ts';
import { buscarCita } from '../src/lib/sitio/lectura.ts';
import type { Resolutor } from '../src/lib/sitio/marcas.ts';
import { fragmentoConMarcas, prepararDiapositivas } from '../src/lib/sitio/markdown.ts';

const terminos = new Map([
  ['shell', 'Shell'],
  ['raro', 'a_b *c* <d> & "e"'],
]);
const recursos = new Map([['libro', 'Un libro'], ['curso', 'Un curso']]);
const referencias = [
  { id: 'cap-uno', recurso: 'libro', parteTipo: 'capitulo' as const, parte: 'Capítulo 1' },
  { id: 'cap-dos', recurso: 'libro', parteTipo: 'capitulo' as const, parte: 'Capítulo <2>' },
  { recurso: 'curso', parteTipo: 'completo' as const },
  { id: 'sin-recurso', recurso: 'no-existe', parteTipo: 'completo' as const },
];
const resolutor: Resolutor = {
  origen: 'Subtema "e0-demo-uno"',
  termino: (id) => terminos.get(id),
  referencia: (clave) => buscarCita(clave, recursos, referencias),
};

const preparar = (markdown: string) => prepararDiapositivas(markdown, resolutor);
const uno = async (markdown: string) => (await preparar(markdown)).diapositivas[0]!.html;
const BOTON = '<button type="button" class="termino" popovertarget="definicion-shell">Shell</button>';

describe('separación en diapositivas y explicación ampliada', () => {
  const presentacion = '# Portada\n\n---\n\n## Errores\n\nTexto.\n\nNote: Primera línea.\n\nSegundo párrafo.\n\n---\n\n## Errores\n';

  test('una entrada {html, nota} por diapositiva, en orden', async () => {
    const { diapositivas } = await preparar(presentacion);
    assert.equal(diapositivas.length, 3);
    assert.deepEqual(Object.keys(diapositivas[0]!), ['html', 'nota']);
    assert.match(diapositivas[0]!.html, /<h3 id="d1-portada">Portada<\/h3>/);
    assert.match(diapositivas[1]!.html, /<p>Texto\.<\/p>/);
  });

  test('Note: va a la nota, con todos sus párrafos, y no se muestra la palabra', async () => {
    const { diapositivas } = await preparar(presentacion);
    assert.match(diapositivas[1]!.nota!, /<p>Primera línea\.<\/p>\s*<p>Segundo párrafo\.<\/p>/);
    assert.doesNotMatch(diapositivas[1]!.html, /Primera línea/);
    assert.doesNotMatch(JSON.stringify(diapositivas), /Note:/);
  });

  test('una diapositiva sin Note: tiene la nota en null', async () => {
    const { diapositivas } = await preparar(presentacion);
    assert.equal(diapositivas[0]!.nota, null);
    assert.equal(diapositivas[2]!.nota, null);
  });

  test('un texto sin diapositivas da una lista vacía', async () => {
    for (const texto of ['', '\n\n', '---\n\n---\n']) {
      assert.deepEqual(await preparar(texto), { diapositivas: [], terminos: [] }, JSON.stringify(texto));
    }
  });

  test('un texto sin separadores es una sola diapositiva', async () => {
    const { diapositivas } = await preparar('Solo un párrafo.');
    assert.deepEqual(diapositivas, [{ html: '<p>Solo un párrafo.</p>\n', nota: null }]);
  });

  test('los id no se repiten entre diapositivas ni entre diapositiva y nota', async () => {
    const { diapositivas } = await preparar('## Igual\n\nNote:\n## Igual\n\n---\n\n## Igual\n\nUn pie[^1].\n\n[^1]: Pie.');
    const html = diapositivas.map((d) => d.html + (d.nota ?? '')).join('');
    const ids = [...html.matchAll(/ id="([^"]*)"/g)].map((m) => m[1]);
    assert.equal(new Set(ids).size, ids.length, ids.join());
  });

  test('las notas al pie no generan <section>: el visor la tomaría como otra diapositiva', async () => {
    const html = await uno('Un pie[^1].\n\n[^1]: Pie.');
    assert.doesNotMatch(html, /<\/?section/);
    assert.match(html, /<div data-footnotes class="footnotes">/);
  });
});

describe('términos', () => {
  test('cada término es un botón que abre su definición', async () => {
    assert.equal(await uno('Un {{t:shell}}.'), `<p>Un ${BOTON}.</p>\n`);
  });

  test('en títulos, listas, tablas y énfasis', async () => {
    const html = await uno('## El {{t:shell}}\n\n- **{{t:shell}}**\n\n| {{t:shell}} |\n|---|\n| x |');
    assert.equal(html.split(BOTON).length - 1, 3);
  });

  test('se informa cada término usado, una vez, también si solo está en la nota', async () => {
    const lista = await preparar('{{t:shell}} y {{t:shell}}\n\nNote: {{t:raro}}');
    assert.deepEqual(lista.terminos, ['shell', 'raro']);
  });

  test('un nombre con símbolos se ve tal cual y no agrega etiquetas', async () => {
    const html = await uno('{{t:raro}}');
    assert.match(html, /popovertarget="definicion-raro">a_b \*c\* &lt;d&gt; &amp; &quot;e&quot;<\/button>/);
  });

  test('dentro de un enlace queda como texto: no se anidan controles', async () => {
    const lista = await preparar('[el {{t:shell}}](/roadmap)');
    assert.equal(lista.diapositivas[0]!.html, '<p><a href="/roadmap">el Shell</a></p>\n');
    assert.deepEqual(lista.terminos, []);
  });

  test('en el texto alternativo de un enlace o en un atributo queda el nombre', async () => {
    const html = await uno('[ir](/roadmap "sobre {{t:shell}}")');
    assert.match(html, /title="sobre Shell"/);
  });

  test('dentro de código en línea, de un bloque y de un bloque sangrado queda literal', async () => {
    const html = await uno('`{{t:nada}}`\n\n```bash\necho {{t:nada}}\n```\n\nx\n\n    {{ref:nada}}');
    assert.doesNotMatch(html, /<button/);
    assert.equal(html.split('{{t:nada}}').length - 1, 2);
    assert.match(html, /\{\{ref:nada\}\}/);
  });

  test('un id que no está en el glosario hace fallar la compilación con un mensaje claro', async () => {
    await assert.rejects(
      preparar('# Uno\n\n---\n\nUn {{t:inventado}}.'),
      /Subtema "e0-demo-uno", diapositiva 2: usa \{\{t:inventado\}\}, que no está en el glosario\. "npm run validate"/,
    );
  });

  test('también si el id inexistente está en la explicación ampliada', async () => {
    await assert.rejects(preparar('x\n\nNote: {{t:inventado}}'), /diapositiva 1: usa \{\{t:inventado\}\}/);
  });
});

describe('referencias', () => {
  test('muestra el título y la parte citada, con enlace a la ficha del recurso', async () => {
    assert.equal(
      await uno('Leé {{ref:cap-uno}}.'),
      '<p>Leé <a class="referencia" href="/bibliografia?recurso=libro">Un libro · Capítulo 1</a>.</p>\n',
    );
  });

  test('dos partes del mismo recurso se distinguen; la parte se escapa', async () => {
    const html = await uno('{{ref:cap-uno}} {{ref:cap-dos}}');
    assert.match(html, />Un libro · Capítulo 1<\/a>/);
    assert.match(html, />Un libro · Capítulo &lt;2&gt;<\/a>/);
  });

  test('sin id propio se cita por el recurso; "completo" lo dice', async () => {
    assert.match(await uno('{{ref:curso}}'), />Un curso · Recurso completo<\/a>/);
  });

  for (const [caso, marca] of [
    ['un recurso que el subtema no cita', '{{ref:otro}}'],
    ['una parte que no está en la lista (id propio sin usar)', '{{ref:libro}}'],
    ['una referencia a un recurso que no existe', '{{ref:sin-recurso}}'],
  ]) {
    test(`falla con ${caso}`, async () => {
      await assert.rejects(preparar(marca!), /que no está en las referencias del subtema o apunta a un recurso que no existe/);
    });
  }

  test('en una consigna funciona igual', async () => {
    const r = await fragmentoConMarcas('Con {{ref:cap-uno}} y {{t:shell}}.', resolutor, { prefijo: 'c1-', bajar: 2, minimo: 3 });
    assert.match(r.html, /recurso=libro">Un libro · Capítulo 1/);
    assert.deepEqual(r.terminos, ['shell']);
  });
});

describe('bloques de código', () => {
  test('comandos y salida llevan rótulos distintos y se recorren con el teclado', async () => {
    const html = await uno('```bash\nls -l\n```\n\n```salida\nuno\n```');
    assert.match(html, /<figure class="bloque bloque-comando"><figcaption>Comandos<\/figcaption><pre tabindex="0"><code class="language-bash">ls -l\n<\/code><\/pre><\/figure>/);
    assert.match(html, /<figure class="bloque bloque-salida"><figcaption>Salida<\/figcaption><pre tabindex="0">/);
  });

  test('en una sesión de terminal se marcan las líneas con aviso del shell', async () => {
    const html = await uno('```consola\nestudiante@equipo:~$ pwd\n/home/estudiante\n$ ls\nPS C:\\> dir\ncuesta 5$ hoy\n```');
    assert.deepEqual(
      [...html.matchAll(/<span class="linea-comando">([^<]*)<\/span>/g)].map((m) => m[1]),
      ['estudiante@equipo:~$ pwd', '$ ls', 'PS C:\\&gt; dir'],
    );
    assert.match(html, /\n\/home\/estudiante\n/);
  });

  test('un bloque sin idioma o con otro idioma queda sin rótulo', () => {
    const html = '<pre tabindex="0"><code>a</code></pre><pre tabindex="0"><code class="language-ts">b</code></pre>';
    assert.equal(rotularBloques(html), html);
  });

  test('las líneas largas no se cortan en el HTML', async () => {
    const larga = `echo ${'x'.repeat(200)}`;
    assert.match(await uno(`\`\`\`bash\n${larga}\n\`\`\``), new RegExp(`>${larga}\n</code>`));
  });
});
