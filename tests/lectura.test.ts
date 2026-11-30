/** Lógica pura de cómo se muestran unidades y subtemas (M2). */
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { analizarPresentacion, reemplazarMarcas } from '../src/lib/contenido/presentacion.ts';
import { cambiarEstadoDeSubtema } from '../src/lib/progreso/acciones.ts';
import { estadoDeSubtema, fechaDeEstadoDeSubtema } from '../src/lib/progreso/derivar.ts';
import { documentoVacio } from '../src/lib/progreso/tipos.ts';
import { ajustarHtml } from '../src/lib/sitio/html.ts';
import {
  crearNombrador,
  ordenarReferencias,
  rutaDeSubtema,
  subtemaEsBorrador,
  textoDeParte,
  textoLiteral,
} from '../src/lib/sitio/lectura.ts';
import { fragmentoAHtml, prepararDiapositivas } from '../src/lib/sitio/markdown.ts';

const nombrar = (tipo: string, id: string) => `<${tipo}:${id}>`;

describe('reemplazo de marcas', () => {
  test('reemplaza términos y referencias', () => {
    assert.equal(reemplazarMarcas('Un {{t:a}} y {{ref:b-c}}.', nombrar), 'Un <t:a> y <ref:b-c>.');
  });

  test('deja igual lo que está en código en línea', () => {
    assert.equal(reemplazarMarcas('`{{t:a}}` {{t:a}} ``x `{{t:b}}` ``', nombrar), '`{{t:a}}` <t:a> ``x `{{t:b}}` ``');
  });

  test('deja igual lo que está en bloques de código', () => {
    const texto = '{{t:a}}\n```bash\necho {{t:b}}\n```\n~~~\n{{ref:c}}\n~~~\n{{t:d}}';
    assert.equal(reemplazarMarcas(texto, nombrar), '<t:a>\n```bash\necho {{t:b}}\n```\n~~~\n{{ref:c}}\n~~~\n<t:d>');
  });

  test('conserva las líneas vacías y el resto del texto', () => {
    const texto = '# Título\n\n- uno\n  - dos\n';
    assert.equal(reemplazarMarcas(texto, nombrar), texto);
  });

  test('el analizador conserva la sangría de un bloque de código inicial', () => {
    const [primera] = analizarPresentacion('\n\n    ls -l\n\n---\n\n## Dos\n').diapositivas;
    assert.equal(primera!.visible, '    ls -l');
  });
});

describe('nombres de las marcas', () => {
  const nombrador = crearNombrador(
    new Map([['shell', 'Shell']]),
    new Map([['libro', 'Un libro'], ['otro', 'Otro libro']]),
    [{ recurso: 'libro', id: 'parte-uno' }, { recurso: 'otro' }],
  );

  test('término por su nombre; referencia por el título de su recurso', () => {
    assert.equal(nombrador('t', 'shell'), 'Shell');
    assert.equal(nombrador('ref', 'parte-uno'), 'Un libro');
    assert.equal(nombrador('ref', 'otro'), 'Otro libro');
  });

  test('si algo no existe se muestra el id', () => {
    assert.equal(nombrador('t', 'nada'), 'nada');
    // Una referencia con id propio no se cita por el id del recurso.
    assert.equal(nombrador('ref', 'libro'), 'libro');
  });

  test('un nombre con símbolos se ve como texto simple', async () => {
    const raro = 'a_b *c* <d> [e](f) `g` & "h" # 1.';
    const html = await fragmentoAHtml('Es {{t:raro}}', () => raro, { prefijo: '', bajar: 0, minimo: 1 });
    assert.doesNotMatch(html, /<(em|a|d|code|strong)\b/);
    const visible = html
      .replace(/<[^>]+>/g, '')
      .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
      .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, '&');
    assert.equal(visible.trim(), `Es ${raro}`);
  });

  test('textoLiteral no toca letras, números ni tildes', () => {
    assert.equal(textoLiteral('Área 51 de señales'), 'Área 51 de señales');
  });
});

describe('referencias y estado de revisión', () => {
  test('obligatorias primero, sin cambiar el orden dentro de cada grupo', () => {
    const lista = [
      { n: 1, obligatoria: false },
      { n: 2, obligatoria: true },
      { n: 3, obligatoria: false },
      { n: 4, obligatoria: true },
    ];
    assert.deepEqual(ordenarReferencias(lista).map((r) => r.n), [2, 4, 1, 3]);
    assert.equal(lista[0]!.n, 1, 'no modifica la lista original');
  });

  test('parte exacta', () => {
    assert.equal(textoDeParte({ parteTipo: 'capitulo', parte: 'Capítulo 2' }), 'Capítulo 2');
    assert.equal(textoDeParte({ parteTipo: 'completo' }), 'Recurso completo');
    assert.equal(textoDeParte({ parteTipo: 'completo', parte: 'las 3 clases' }), 'Recurso completo: las 3 clases');
  });

  test('BORRADOR si el subtema o su unidad no están revisados', () => {
    assert.equal(subtemaEsBorrador('revisada', 'revisado'), false);
    assert.equal(subtemaEsBorrador('borrador', 'revisado'), true);
    assert.equal(subtemaEsBorrador('revisada', 'borrador'), true);
    assert.equal(subtemaEsBorrador(undefined, 'revisado'), true);
  });

  test('ruta de un subtema', () => {
    assert.equal(rutaDeSubtema('e0-a', 'e0-a-uno'), '/unidades/e0-a/e0-a-uno');
  });
});

describe('ajuste del HTML de un fragmento', () => {
  const ajustes = { prefijo: 'd2-', bajar: 1, minimo: 3 };

  test('baja los títulos sin pasar de h6 ni quedar por encima del mínimo', () => {
    assert.equal(
      ajustarHtml('<h1>a</h1><h2>b</h2><h3>c</h3><h6>d</h6>', ajustes),
      '<h3>a</h3><h3>b</h3><h4>c</h4><h6>d</h6>',
    );
  });

  test('antepone el prefijo a los id y a los enlaces internos', () => {
    assert.equal(
      ajustarHtml('<h2 id="errores">E</h2><a href="#errores">ir</a><a href="/x#y">no</a>', ajustes),
      '<h3 id="d2-errores">E</h3><a href="#d2-errores">ir</a><a href="/x#y">no</a>',
    );
  });

  test('no toca el contenido del código', () => {
    const codigo = '<pre><code>&lt;h1 id="x"&gt; href="#y"</code></pre>';
    assert.equal(ajustarHtml(codigo, ajustes), codigo.replace('<pre>', '<pre tabindex="0">'));
  });

  test('las tablas y el código se pueden recorrer con el teclado', () => {
    const html = ajustarHtml('<table><tr></tr></table>', ajustes);
    assert.match(html, /^<div class="desplazable" tabindex="0" role="region" aria-label="Tabla"><table>.*<\/table><\/div>$/);
  });
});

describe('diapositivas listas para mostrar', () => {
  const presentacion = '# Portada {{t:x}}\n\n---\n\n## Errores\n\n```\n{{t:x}}\n---\n```\n\nNote: Más sobre {{t:x}}.\n\n---\n\n## Errores\n';

  test('una por diapositiva, con su explicación y sin la palabra Note:', async () => {
    const lista = await prepararDiapositivas(presentacion, () => 'Equis');
    assert.deepEqual(lista.map((d) => d.numero), [1, 2, 3]);
    assert.match(lista[0]!.html, /<h3 id="d1-portada-equis">Portada Equis<\/h3>/);
    assert.equal(lista[0]!.notaHtml, null);
    assert.match(lista[1]!.notaHtml!, /Más sobre Equis\./);
    assert.doesNotMatch(lista.map((d) => d.html + d.notaHtml).join(''), /Note:/);
  });

  test('el código queda literal y sin colores en línea', async () => {
    const lista = await prepararDiapositivas(presentacion, () => 'Equis');
    assert.match(lista[1]!.html, /\{\{t:x\}\}\n---/);
    assert.doesNotMatch(lista[1]!.html, /style=/);
  });

  test('los id no se repiten entre diapositivas', async () => {
    const html = (await prepararDiapositivas(presentacion, () => 'Equis')).map((d) => d.html).join('');
    const ids = [...html.matchAll(/ id="([^"]*)"/g)].map((m) => m[1]);
    assert.equal(new Set(ids).size, ids.length, ids.join());
  });
});

describe('estado de un subtema en el progreso', () => {
  test('se guarda con su fecha y se cambia', () => {
    const uno = cambiarEstadoDeSubtema(documentoVacio(), 's1', 'en-estudio', '2026-12-01');
    assert.equal(estadoDeSubtema(uno, 's1'), 'en-estudio');
    assert.equal(fechaDeEstadoDeSubtema(uno, 's1'), '2026-12-01');
    const dos = cambiarEstadoDeSubtema(uno, 's1', 'completado', '2026-12-02');
    assert.deepEqual(dos.subtemas, { s1: { estado: 'completado', fecha: '2026-12-02' } });
    assert.equal(estadoDeSubtema(uno, 's1'), 'en-estudio', 'no modifica el original');
  });

  test('volver a "no-iniciado" borra el registro y no toca los demás', () => {
    let d = cambiarEstadoDeSubtema(documentoVacio(), 's1', 'completado', '2026-12-01');
    d = cambiarEstadoDeSubtema(d, 's2', 'en-estudio', '2026-12-01');
    d = cambiarEstadoDeSubtema(d, 's1', 'no-iniciado', '2026-12-03');
    assert.deepEqual(Object.keys(d.subtemas), ['s2']);
    assert.equal(estadoDeSubtema(d, 's1'), 'no-iniciado');
    assert.equal(fechaDeEstadoDeSubtema(d, 's1'), null);
  });
});
