/**
 * Compila una copia temporal con los datos ficticios (`npm run demo -- --solo-armar`)
 * y revisa el HTML generado de las pantallas de M2.
 */
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, before, describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const REPO = fileURLToPath(new URL('../..', import.meta.url));
let base = '';
let sitio = '';

const ejecutar = (...args: string[]) => spawnSync(process.execPath, args, { cwd: REPO, encoding: 'utf8' });

before(async () => {
  base = await mkdtemp(path.join(tmpdir(), 'portal-html-'));
  sitio = path.join(base, 'sitio');
  const armado = ejecutar('scripts/demo.ts', '--solo-armar', '--destino', sitio);
  assert.equal(armado.status, 0, armado.stdout + armado.stderr);
});

after(async () => {
  // `--borrar` quita primero el enlace a node_modules.
  const borrado = ejecutar('scripts/demo.ts', '--borrar', '--destino', sitio);
  assert.equal(borrado.status, 0, borrado.stdout + borrado.stderr);
  assert.ok(!existsSync(sitio), 'la copia se borró');
  assert.ok(existsSync(path.join(REPO, 'node_modules', 'astro', 'package.json')), 'las dependencias siguen');
  await rm(base, { recursive: true, force: true });
});

/** El HTML de una página, sin scripts, estilos ni los atributos que agrega Astro. */
async function pagina(ruta: string): Promise<string> {
  const html = await readFile(path.join(sitio, 'dist', ruta, 'index.html'), 'utf8');
  return html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '').replace(/ data-astro-cid-\w+(="[^"]*")?/g, '');
}

const texto = (html: string) =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

/** Desde donde aparece `desde` hasta la próxima vez que aparece `hasta` (o el final). */
function trozo(html: string, desde: string, hasta?: string): string {
  const inicio = html.indexOf(desde);
  assert.ok(inicio >= 0, `no está: ${desde}`);
  const fin = hasta ? html.indexOf(hasta, inicio + desde.length) : -1;
  return html.slice(inicio, fin === -1 ? undefined : fin);
}

const veces = (html: string, patron: RegExp) => [...html.matchAll(patron)].length;

test('el sitio de la copia pasa check:site', () => {
  const r = ejecutar('scripts/comprobar-sitio.ts', '--proyecto', sitio);
  assert.equal(r.status, 0, r.stdout);
  assert.match(r.stdout, /de unidad: 3 de 3; de subtema: 7 de 7; de cuestionario: 3 de 3/);
});

describe('/unidades', () => {
  const fila = (html: string, id: string) => trozo(html, `<li data-unidad="${id}"`, '</li>');

  test('lista las unidades en el orden del recorrido', async () => {
    const html = await pagina('unidades');
    assert.deepEqual(
      [...html.matchAll(/<li data-unidad="([^"]+)"/g)].map((m) => m[1]),
      ['e0-alfa', 'e0-beta', 'e1-delta', 'e1-gama', 'e2-epsilon'],
    );
  });

  test('parcial y escritas con enlace; planificadas "Próximamente" sin enlace', async () => {
    const html = await pagina('unidades');
    assert.match(fila(html, 'e0-alfa'), /<a class="fila" href="\/unidades\/e0-alfa"/);
    assert.match(texto(fila(html, 'e0-alfa')), /E0 Unidad alfa \(parcial\).*Estado: En construcción · No iniciada ›/);
    assert.match(texto(fila(html, 'e0-beta')), /Estado: No iniciada ›/);
    const planificada = fila(html, 'e1-gama');
    assert.doesNotMatch(planificada, /href=/);
    assert.match(texto(planificada), /E1 .*profunda.*Estado: Próximamente$/);
  });
});

describe('detalle de unidad', () => {
  const tarjeta = (html: string, id: string) => trozo(html, `data-subtema="${id}"`, 'data-subtema="');

  test('estado de la parcial: "En construcción" más el de lo escrito, en detalle y en etapa', async () => {
    for (const ruta of ['unidades/e0-alfa', 'etapas/e0']) {
      assert.match(await pagina(ruta), /data-estado-unidad="e0-alfa"[^>]*>\s*En construcción · No iniciada\s*</, ruta);
    }
  });

  test('migas, descripción con las marcas como texto y BORRADOR de la unidad', async () => {
    const html = await pagina('unidades/e0-alfa');
    assert.match(texto(trozo(html, '<nav class="migas"', '</nav>')), /Unidades › E0 Etapa ficticia cero › Unidad alfa/);
    assert.match(trozo(html, '<h1', '</h1>'), /class="borrador"/);
    assert.match(texto(html), /Menciona un término, Término ficticio, que debe verse/);
    assert.doesNotMatch(html, /\{\{/);
  });

  test('una tarjeta por subtema, en orden, con resumen, diapositivas, enlaces y estado', async () => {
    const html = await pagina('unidades/e0-alfa');
    assert.deepEqual(
      [...html.matchAll(/data-subtema="([^"]+)"/g)].map((m) => m[1]),
      ['e0-alfa-primero', 'e0-alfa-segundo', 'e0-alfa-visor'],
    );
    const primera = tarjeta(html, 'e0-alfa-primero');
    assert.match(texto(primera), /resumen del subtema primero/);
    assert.match(texto(primera), /11 diapositivas Estado: No iniciado/);
    assert.match(primera, /class="boton" href="\/unidades\/e0-alfa\/e0-alfa-primero"/);
    assert.match(primera, /href="\/unidades\/e0-alfa\/e0-alfa-primero#consignas"/);
    assert.match(texto(tarjeta(html, 'e0-alfa-segundo')), /8 diapositivas/);
  });

  test('todas las referencias, obligatorias primero, con su parte exacta', async () => {
    const referencias = texto(trozo(tarjeta(await pagina('unidades/e0-alfa'), 'e0-alfa-primero'), '<ul class="referencias"', '</ul>'));
    const sinFuentes = referencias
      .replace(/ Abrir la fuente[^.]*. Se abre en una pestaña nueva./g, '')
      .replace(/ Acceso: Gratis/g, '');
    assert.equal(
      sinFuentes.replace(/^<ul class="referencias" ?>? ?/, ''),
      'Obligatoria Curso ficticio · Clase ficticia 3 Obligatoria Libro ficticio · Recurso completo Opcional Libro ficticio · Capítulo ficticio 1',
    );
    assert.equal((referencias.match(/Abrir la fuente/g) ?? []).length, 3, 'una fuente por referencia');
    assert.equal((referencias.match(/Acceso: Gratis/g) ?? []).length, 3, 'una insignia de acceso por referencia');
  });

  test('solo la primera consigna, con su tipo, y "Ver todas"', async () => {
    const primera = texto(tarjeta(await pagina('unidades/e0-alfa'), 'e0-alfa-primero'));
    assert.match(primera, /Predecir Dato ficticio: antes de ejecutar ls -l , predecí .* Término ficticio\. Ver todas \(5\)/);
    assert.doesNotMatch(primera, /dibujá el recorrido/);
  });

  test('BORRADOR solo en el subtema sin revisar; marca de opcional', async () => {
    const html = await pagina('unidades/e0-alfa');
    assert.match(tarjeta(html, 'e0-alfa-primero'), /class="borrador"/);
    const segunda = trozo(tarjeta(html, 'e0-alfa-segundo'), 'data-subtema', 'class="tarjeta cuestionario"');
    assert.doesNotMatch(segunda, /class="borrador"/);
    assert.match(segunda, /class="marca-opcional">Opcional</);
    assert.doesNotMatch(tarjeta(html, 'e0-alfa-primero'), /marca-opcional/);
  });

  test('una unidad revisada con todo revisado no tiene ningún BORRADOR', async () => {
    const html = await pagina('unidades/e0-beta');
    assert.doesNotMatch(html, /class="borrador"/);
    assert.match(texto(html), /Estado: No iniciada/);
  });

  test('cuestionario: cantidad de preguntas y enlace a su página', async () => {
    const cuestionario = trozo(await pagina('unidades/e0-beta'), 'aria-labelledby="cuestionario"', '</section>');
    assert.match(texto(cuestionario), /Solo repaso\. 11 preguntas: podés responder las de toda la unidad o solo las de un subtema\./);
    assert.match(cuestionario, /<a class="boton" href="\/unidades\/e0-beta\/cuestionario">Responder el cuestionario<\/a>/);
  });

  test('no hay páginas de unidades planificadas', () => {
    assert.ok(!existsSync(path.join(sitio, 'dist/unidades/e1-gama')));
  });
});

describe('página de subtema', () => {
  const ruta = 'unidades/e0-alfa/e0-alfa-primero';

  test('migas y pestañas con la actual marcada', async () => {
    const html = await pagina(ruta);
    assert.match(texto(trozo(html, '<nav class="migas"', '</nav>')), /Unidades › E0 Etapa ficticia cero › Unidad alfa \(parcial\) › 1. Subtema ficticio completo/);
    const pestanas = trozo(html, 'aria-label="Subtemas de la unidad"', '</nav>');
    assert.equal(veces(pestanas, /<a href=/g), 3);
    assert.equal(veces(pestanas, /aria-current="page"/g), 1);
    assert.match(pestanas, /e0-alfa-primero" aria-current="page"/);
  });

  test('Requiere: nada; otro de la unidad; y uno de otra unidad con su nombre', async () => {
    const requiere = async (r: string) => texto(trozo(await pagina(r), '<div class="requiere"', '<div class="columnas"'));
    assert.match(await requiere(ruta), /Requiere: ningún subtema previo\./);
    assert.match(await requiere('unidades/e0-alfa/e0-alfa-segundo'), /Requiere: 1. Subtema ficticio completo Estado: No iniciado/);
    assert.match(
      await requiere('unidades/e0-beta/e0-beta-uno'),
      /Subtema ficticio completo \(unidad Unidad alfa \(parcial\)\) Estado: No iniciado/,
    );
    assert.equal(veces(await pagina('unidades/e1-delta/e1-delta-extra'), /data-estado-subtema="(e0-beta-dos|e0-alfa-segundo)"/g), 2);
  });

  test('BORRADOR si el subtema o su unidad no están revisados', async () => {
    const encabezado = async (r: string) => trozo(await pagina(r), '<div class="encabezado"', '</div>');
    assert.match(await encabezado(ruta), /class="borrador"/);
    // Subtema revisado dentro de una unidad en borrador.
    assert.match(await encabezado('unidades/e0-alfa/e0-alfa-segundo'), /class="borrador"/);
    assert.doesNotMatch(await encabezado('unidades/e0-beta/e0-beta-uno'), /class="borrador"/);
  });

  test('sin script: todas las diapositivas y sus explicaciones a la vista, con el aviso', async () => {
    const html = await pagina(ruta);
    assert.doesNotMatch(texto(html), /Vista provisoria/);
    assert.equal(veces(html, /<section data-diapositiva="\d+" role="group" aria-roledescription="diapositiva" aria-label="Diapositiva \d+ de 11">/g), 11);
    assert.equal(veces(html, /<div class="visor-nota" data-nota="\d+">/g), 9, 'portada y cierre no tienen');
    // Ninguna diapositiva ni explicación viene oculta desde el servidor.
    assert.doesNotMatch(html, /<(section|div)[^>]*data-(diapositiva|nota)="\d+"[^>]*\shidden/);
    assert.match(texto(html), /Explicación ampliada Esta explicación ampliada desarrolla la idea\./);
    const avisos = [...html.matchAll(/<noscript>([\s\S]*?)<\/noscript>/g)].map((m) => texto(m[1]!));
    assert.ok(
      avisos.includes('Sin JavaScript no hay visor: ves todas las diapositivas, una debajo de otra, con su explicación ampliada.'),
      avisos.join(' | '),
    );
    assert.doesNotMatch(texto(html), /Note:/);
  });

  test('los controles vienen ocultos hasta que corra el script, con la ayuda de atajos', async () => {
    const html = await pagina(ruta);
    assert.equal(veces(html, /data-visor-con-script hidden/g), 3, 'controles, explicación y ayuda');
    for (const accion of ['anterior', 'siguiente', 'maximizar', 'salir', 'explicacion']) {
      assert.equal(veces(html, new RegExp(`data-visor-accion="${accion}"`, 'g')), 1, accion);
    }
    assert.match(texto(trozo(html, 'class="visor-ayuda"', '</p>')), /← → cambian de diapositiva · N abre o cierra la explicación ampliada · Esc sale de pantalla completa/);
    assert.match(html, /<p class="solo-lectores" aria-live="polite" data-visor-anuncio><\/p>/);
  });

  test('el visor (con reveal.js) se carga solo en las páginas de subtema', async () => {
    const guiones = async (r: string) => {
      const html = await readFile(path.join(sitio, 'dist', r, 'index.html'), 'utf8');
      const rutas = [...html.matchAll(/<script type="module" src="([^"]+)"/g)].map((m) => m[1]!);
      return (await Promise.all(rutas.map((g) => readFile(path.join(sitio, 'dist', g), 'utf8')))).join('\n');
    };
    assert.match(await guiones(ruta), /reveal/);
    for (const otra of ['roadmap', 'unidades', 'unidades/e0-alfa', 'glosario', 'bibliografia']) {
      assert.doesNotMatch(await guiones(otra), /reveal/, otra);
    }
  });

  test('cada término con botón tiene su definición, con enlace a un ancla del glosario', async () => {
    const html = await pagina(ruta);
    const botones = new Set([...html.matchAll(/class="termino" popovertarget="definicion-([^"]+)"/g)].map((m) => m[1]!));
    const ventanas = [...html.matchAll(/<div class="definicion" id="definicion-([^"]+)" popover="auto" role="dialog"/g)].map((m) => m[1]!);
    assert.equal(ventanas.length, 2);
    assert.deepEqual([...ventanas].sort(), [...botones].sort());
    const glosario = await pagina('glosario');
    for (const id of ventanas) {
      assert.match(html, new RegExp(`<a href="/glosario#${id}">Ver en el glosario</a>`));
      assert.match(glosario, new RegExp(`id="${id}"`));
    }
  });

  test('los términos son botones y las referencias dicen título y parte; en el código quedan literales', async () => {
    const html = await pagina(ruta);
    assert.match(html, /<button type="button" class="termino" popovertarget="definicion-termino-ficticio">Término ficticio<\/button>/);
    assert.deepEqual(
      [...html.matchAll(/<a class="referencia" href="([^"]*)">([^<]*)<\/a>/g)].map((m) => [m[1], m[2]]),
      [
        ['/bibliografia?recurso=libro-ficticio', 'Libro ficticio · Capítulo ficticio 1'],
        ['/bibliografia?recurso=libro-ficticio', 'Libro ficticio · Recurso completo'],
        ['/bibliografia?recurso=curso-ficticio', 'Curso ficticio · Clase ficticia 3'],
      ],
    );
    const fuera = html.replace(/<(pre|code)\b[\s\S]*?<\/\1>/g, '');
    assert.doesNotMatch(fuera, /\{\{/);
    assert.match(html, /\{\{t:no-es-marca\}\} y \{\{ref:tampoco\}\}/);
    assert.match(html, /<code>\{\{t:literal\}\}<\/code>/);
  });

  test('un solo h1, sin colores en línea y sin ids repetidos', async () => {
    const html = await pagina(ruta);
    assert.equal(veces(html, /<h1[\s>]/g), 1);
    assert.doesNotMatch(html, /<(pre|span)[^>]*style=/);
    const ids = [...html.matchAll(/ id="([^"]*)"/g)].map((m) => m[1]);
    assert.equal(new Set(ids).size, ids.length);
  });

  test('todas las consignas, numeradas y con los 5 tipos', async () => {
    const consignas = trozo(await pagina(ruta), 'id="consignas"', '</section>');
    assert.match(consignas, /<ol class="consignas"/);
    assert.deepEqual(
      [...consignas.matchAll(/<p class="tipo">([^<]+)<\/p>/g)].map((m) => m[1]),
      ['Predecir', 'Explicar', 'Dibujar', 'Romper y diagnosticar', 'Implementar'],
    );
  });

  test('bibliografía: obligatorias primero, parte, motivo y verificación', async () => {
    const bibliografia = texto(trozo(await pagina(ruta), 'aria-labelledby="bibliografia"', '</section>'));
    const orden = ['Curso ficticio', 'Recurso completo', 'Capítulo ficticio 1'].map((s) => bibliografia.indexOf(s));
    assert.deepEqual(orden, [...orden].sort((a, b) => a - b));
    assert.match(bibliografia, /Obligatoria Acceso: Gratis Curso ficticio Clase ficticia 3 .*Por qué leerla acá: .* Verificación del recurso: Parcial\. Parte verificada\./);
    assert.match(bibliografia, /Verificación del recurso: Verificado\. Parte sin verificar\./);
  });

  test('dos copias del selector del mismo subtema, cada una con su grupo de opciones', async () => {
    const html = await pagina(ruta);
    assert.equal(veces(html, /data-selector-subtema="e0-alfa-primero"/g), 2);
    for (const copia of ['final', 'columna']) {
      const estado = trozo(html, `aria-labelledby="titulo-estado-${copia}"`, '</section>');
      assert.match(estado, /<fieldset hidden/, 'oculto hasta que corra el script');
      assert.deepEqual(
        [...estado.matchAll(new RegExp(`type="radio" name="estado-del-subtema-${copia}" value="([^"]+)"`, 'g'))].map(
          (m) => m[1],
        ),
        ['no-iniciado', 'en-estudio', 'completado'],
      );
      assert.match(texto(estado), /No iniciado/);
    }
  });

  test('una copia va debajo de las consignas y otra en la columna lateral', async () => {
    const html = await pagina(ruta);
    const posicion = (marca: string) => html.indexOf(marca);
    assert.ok(posicion('id="consignas"') < posicion('titulo-estado-final'));
    assert.ok(posicion('titulo-estado-final') < posicion('id="bibliografia"'));
    assert.ok(posicion('id="bibliografia"') < posicion('titulo-estado-columna'));
  });
});

describe('subtema de muestra del visor (M3)', () => {
  const ruta = 'unidades/e0-alfa/e0-alfa-visor';
  const diapositivas = (html: string) =>
    [...html.matchAll(/<section data-diapositiva="(\d+)"[^>]*>([\s\S]*?)<\/section>/g)].map((m) => m[2]!);

  test('tiene al menos 12 diapositivas, con y sin explicación', async () => {
    const lista = diapositivas(await pagina(ruta));
    assert.equal(lista.length, 14);
    const conNota = lista.filter((d) => d.includes('class="visor-nota"')).length;
    assert.ok(conNota > 0 && conNota < lista.length, `${conNota} de ${lista.length}`);
  });

  test('tiene código largo, comandos y salida, tabla, términos, referencias y nota al pie', async () => {
    const lista = diapositivas(await pagina(ruta));
    const alguna = (patron: RegExp) => lista.some((d) => patron.test(d));
    assert.ok(lista.some((d) => /<pre[^>]*><code class="language-bash">(?:[^<\n]*\n){16}/.test(d)), 'bloque largo');
    for (const clase of ['comando', 'salida', 'consola']) assert.ok(alguna(new RegExp(`class="bloque bloque-${clase}"`)), clase);
    assert.ok(alguna(/<div class="desplazable"[^>]*><table>/), 'tabla');
    assert.ok(alguna(/class="termino" popovertarget="definicion-termino-con-definicion-larga"/), 'término');
    assert.ok(alguna(/class="referencia" href="\/bibliografia\?recurso=libro-ficticio">Libro ficticio · Capítulo ficticio 2/), 'referencia');
    assert.ok(alguna(/<div data-footnotes class="footnotes">/), 'nota al pie sin <section>');
  });
});

describe('cuestionario (M4)', () => {
  const ruta = 'unidades/e0-beta/cuestionario';
  const lista = async () => trozo(await pagina(ruta), '<ol class="lista" data-lista>', '<section class="tarjeta" data-vista="pregunta"');
  /** Los datos que lee el script, tal como van en la página. */
  const datos = async () => {
    const html = await readFile(path.join(sitio, 'dist', ruta, 'index.html'), 'utf8');
    return JSON.parse(/<script type="application\/json" data-datos[^>]*>([\s\S]*?)<\/script>/.exec(html)![1]!);
  };

  test('desde el subtema se llega al cuestionario de la unidad', async () => {
    const html = await pagina('unidades/e0-beta/e0-beta-uno');
    const tarjeta = trozo(html, 'aria-labelledby="titulo-cuestionario"', '</section>');
    assert.match(tarjeta, /href="\/unidades\/e0-beta\/cuestionario\?desde=e0-beta-uno"/);
    assert.match(texto(tarjeta), /Es de toda la unidad: 11 preguntas, \d+ de este subtema\. Solo repaso\./);
  });

  test('sin script: todas las preguntas con sus opciones y la explicación para abrir', async () => {
    const html = await lista();
    assert.equal(veces(html, /<li class="tarjeta">/g), 11);
    assert.equal(veces(html, /<details>/g), 11);
    assert.equal(veces(html, /<details[^>]*\sopen/g), 0, 'la respuesta empieza cerrada');
    assert.match(texto(html), /Pregunta ficticia número 1 Respuesta ficticia uno .* Respuesta correcta: Respuesta ficticia uno Explicación ficticia 1\./);
    const avisos = [...(await pagina(ruta)).matchAll(/<noscript>([\s\S]*?)<\/noscript>/g)].map((m) => texto(m[1]!));
    assert.ok(avisos.some((a) => a.startsWith('Sin JavaScript no se corrigen respuestas')), avisos.join(' | '));
  });

  test('sin script no se muestra el error de ninguna opción', async () => {
    assert.doesNotMatch(texto(await pagina(ruta)), /Confunde el caso/);
  });

  test('las vistas del script vienen ocultas', async () => {
    const html = await pagina(ruta);
    assert.equal(veces(html, /<section class="tarjeta" data-vista="(pregunta|resultado)" aria-labelledby="\w+" hidden>/g), 2);
    assert.match(html, /<p class="solo-lectores" aria-live="polite" data-anuncio><\/p>/);
    assert.equal(veces(html, /<h1[\s>]/g), 1);
  });

  test('los símbolos del contenido se ven como texto y los datos no cierran la etiqueta', async () => {
    const html = await pagina(ruta);
    assert.match(html, /&lt;b&gt;no es negrita&lt;\/b&gt; &amp; &quot;comillas&quot; &lt;\/script&gt; \{\{t:no-es-marca\}\}/);
    const { preguntas, subtemas, unidad } = await datos();
    assert.equal(unidad, 'e0-beta');
    assert.equal(preguntas.length, 11);
    assert.match(preguntas[9].enunciado, /<\/script> \{\{t:no-es-marca\}\}\n?$/);
    assert.deepEqual(subtemas['e0-beta-uno'], { titulo: 'Beta uno', ruta: '/unidades/e0-beta/e0-beta-uno' });
  });

  test('una unidad parcial también tiene su cuestionario; una planificada, no', () => {
    assert.ok(existsSync(path.join(sitio, 'dist/unidades/e0-alfa/cuestionario/index.html')));
    assert.ok(!existsSync(path.join(sitio, 'dist/unidades/e1-gama')));
  });

  test('marca BORRADOR según la unidad', async () => {
    assert.doesNotMatch(await pagina(ruta), /class="borrador"/);
    assert.match(await pagina('unidades/e0-alfa/cuestionario'), /class="borrador"/);
  });

  test('el script del cuestionario se carga solo en sus páginas', async () => {
    const guiones = async (r: string) => {
      const html = await readFile(path.join(sitio, 'dist', r, 'index.html'), 'utf8');
      const rutas = [...html.matchAll(/<script type="module" src="([^"]+)"/g)].map((m) => m[1]!);
      const incluidos = [...html.matchAll(/<script type="module">([\s\S]*?)<\/script>/g)].map((m) => m[1]!);
      return [...incluidos, ...(await Promise.all(rutas.map((g) => readFile(path.join(sitio, 'dist', g), 'utf8'))))].join('\n');
    };
    assert.match(await guiones(ruta), /data-cuestionario-app/);
    for (const otra of ['roadmap', 'unidades/e0-beta', 'unidades/e0-beta/e0-beta-uno']) {
      assert.doesNotMatch(await guiones(otra), /data-cuestionario-app/, otra);
    }
  });
});

describe('historial y progreso portátil (M4)', () => {
  test('la tarjeta del cuestionario trae el historial vacío', async () => {
    const tarjeta = trozo(await pagina('unidades/e0-beta'), 'aria-labelledby="cuestionario"', '</section>');
    assert.match(tarjeta, /<div class="historial" data-historial="e0-beta" data-subtemas="[^"]*">/);
    assert.match(tarjeta, /<p data-sin-intentos>Todavía sin intentos\.<\/p>/);
    assert.equal(veces(tarjeta, /data-con-intentos hidden/g), 3);
    assert.match(tarjeta, /<ul data-mejores><\/ul>/);
    assert.match(tarjeta, /<ol data-intentos reversed><\/ol>/);
  });

  test('exportar e importar están al pie de la barra en todas las páginas, ocultos sin script', async () => {
    for (const ruta of ['roadmap', 'unidades/e0-beta', 'unidades/e0-beta/e0-beta-uno', 'unidades/e0-beta/cuestionario', 'glosario']) {
      const barra = trozo(await pagina(ruta), '<header class="lateral"', '</header>');
      assert.match(barra, /<div class="portatil" data-portatil hidden>/, ruta);
      assert.ok(barra.indexOf('Avance global') < barra.indexOf('Exportar progreso'), ruta);
      assert.match(barra, />Exportar progreso<\/button>[\s\S]*>Importar progreso<\/button>/, ruta);
      assert.match(barra, /<dialog data-portatil-dialogo/, ruta);
    }
  });

  test('la página lleva los ids de todo el contenido, también los de unidades planificadas', async () => {
    const html = await readFile(path.join(sitio, 'dist/roadmap/index.html'), 'utf8');
    const ids = JSON.parse(/<script type="application\/json" id="ids-del-contenido"[^>]*>([\s\S]*?)<\/script>/.exec(html)![1]!);
    assert.deepEqual(ids.etapas, ['e0', 'e1', 'e2']);
    assert.deepEqual(ids.unidades.sort(), ['e0-alfa', 'e0-beta', 'e1-delta', 'e1-gama', 'e2-epsilon']);
    assert.equal(ids.subtemas.length, 7);
  });
});

describe('enlaces que M1 dejó sin destino', () => {
  test('la etapa enlaza sus unidades parciales y escritas, no las planificadas', async () => {
    const unidades = trozo(await pagina('etapas/e1'), 'aria-labelledby="unidades"', '</section>');
    assert.match(unidades, /href="\/unidades\/e1-delta"/);
    assert.doesNotMatch(unidades, /href="\/unidades\/e1-gama/);
    assert.match(texto(unidades), /Unidad gama \(planificada\) Próximamente/);
  });

  test('"Usado en" enlaza a cada subtema', async () => {
    const ficha = trozo(await pagina('bibliografia'), 'data-ficha="libro-ficticio"', '</article>');
    for (const id of ['e0-alfa/e0-alfa-primero', 'e0-alfa/e0-alfa-segundo', 'e0-alfa/e0-alfa-visor', 'e0-beta/e0-beta-uno', 'e1-delta/e1-delta-extra']) {
      assert.match(ficha, new RegExp(`href="/unidades/${id}"`));
    }
  });

  test('el Roadmap cuenta los subtemas obligatorios', async () => {
    const roadmap = texto(await pagina('roadmap'));
    assert.match(roadmap, /0 de 9 subtemas/);
    assert.match(roadmap, /E1 .*Sin contenido aún/);
  });
});

describe('glosario (M5)', () => {
  const nombres = (html: string) => [...html.matchAll(/<li class="tarjeta termino-glosario" id="([^"]+)"[^>]*>\s*<h2>([^<]*)<\/h2>/g)].map((m) => [m[1]!, m[2]!]);

  test('lista todos los términos en orden alfabético, cada uno con su ancla', async () => {
    const lista = nombres(await pagina('glosario'));
    assert.equal(lista.length, 6);
    const orden = lista.map(([, n]) => n!);
    assert.deepEqual(orden, [...orden].sort((a, b) => a.localeCompare(b, 'es', { sensitivity: 'base' })));
    assert.equal(orden[0], 'Árbol ficticio');
    assert.ok(orden.indexOf('Ñandú ficticio') < orden.indexOf('Término ficticio'));
  });

  test('sin JavaScript se ve la lista completa: el buscador nace oculto y los términos no', async () => {
    const html = await pagina('glosario');
    assert.match(html, /<form class="buscador" role="search"[^>]* data-buscador hidden>/);
    assert.doesNotMatch(html, /data-termino[^>]* hidden/);
    assert.match(html, /<label for="buscar-termino">Buscar en el glosario<\/label>/);
    assert.match(html, /role="status"[^>]*data-anuncio/);
  });

  test('definición, ejemplo, véase también, fuentes, otros nombres y "aparece en"', async () => {
    const html = await pagina('glosario');
    const arbol = trozo(html, 'id="ficticio-con-alias-y-fuente"', '</li>\n');
    const t = texto(arbol);
    assert.match(t, /También: Arbol de prueba, ÁRBOL inventado\./);
    assert.match(arbol, /<code>código<\/code>/);
    assert.match(arbol, /href="#termino-ficticio">Término ficticio</);
    assert.match(arbol, /href="#termino-con-definicion-larga"/);
    assert.match(arbol, /href="\/bibliografia\?recurso=libro-ficticio"/);
    assert.match(t, /Todavía no se usa en ninguna unidad ni subtema/);
  });

  test('"Aparece en" enlaza a los subtemas y unidades que usan el término', async () => {
    const html = await pagina('glosario');
    const usado = trozo(html, 'id="termino-ficticio"', '</li>\n');
    assert.match(usado, /Subtema: <a href="\/unidades\/e0-alfa\/e0-alfa-primero">/);
    assert.doesNotMatch(usado, /href="\/unidades\/e1-gama/, 'una unidad planificada no se enlaza');
  });

  test('las marcas {{t:...}} de una definición se ven como el nombre del término', async () => {
    const larga = texto(trozo(await pagina('glosario'), 'id="termino-con-definicion-larga"', '</li>\n'));
    assert.match(larga, /otro término, Término ficticio, que se muestra/);
    assert.doesNotMatch(larga, /\{\{/);
  });

  test('los símbolos del nombre se ven como texto', async () => {
    const html = await pagina('glosario');
    assert.match(html, /<h2>PATH_de_prueba \*literal\* &#60;así&#62;<\/h2>|<h2>PATH_de_prueba \*literal\* &lt;así&gt;<\/h2>/);
  });

  test('los ids de los términos son únicos en la página', async () => {
    const ids = [...(await pagina('glosario')).matchAll(/ id="([^"]+)"/g)].map((m) => m[1]!);
    assert.equal(ids.length, new Set(ids).size);
  });
});

describe('menú del celular (M5)', () => {
  test('todas las páginas tienen el botón, el panel con la navegación y la marca js antes de dibujar', async () => {
    for (const ruta of ['roadmap', 'glosario', 'unidades/e0-beta/cuestionario', 'etapas/e0']) {
      const html = await pagina(ruta);
      assert.match(html, /<html lang="es"/, ruta);
      assert.match(html, /<button type="button" class="secundario boton-menu" data-menu-abrir aria-expanded="false" aria-controls="panel-menu">/, ruta);
      const panel = trozo(html, 'id="panel-menu"', '</header>');
      assert.match(panel, /<nav aria-label="Principal">/, ruta);
      assert.match(panel, /data-menu-cerrar/, ruta);
      assert.match(panel, /class="avance-global"/, ruta);
      assert.match(panel, /data-portatil-accion="exportar"/, ruta);
      assert.match(panel, /data-portatil-accion="importar"/, ruta);
      const crudo = await readFile(path.join(sitio, 'dist', ruta, 'index.html'), 'utf8');
      assert.match(crudo, /<script>\s*document\.documentElement\.classList\.add\('js'\);?\s*<\/script>/, ruta);
    }
  });

  test('la navegación viene antes del contenido en el orden del documento (sin JavaScript queda como lista arriba)', async () => {
    const html = await pagina('roadmap');
    assert.ok(html.indexOf('<nav aria-label="Principal">') < html.indexOf('id="contenido"'));
  });
});

describe('enlaces a las fuentes originales (M5.1)', () => {
  const abrir = (html: string, url: string) => {
    const hallados = [...html.matchAll(/<a class="fuente"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)].filter((m) => m[1] === url);
    return hallados.map((m) => texto(m[0]));
  };

  test('cada fila de Bibliografía tiene su enlace al sitio original, aparte del que abre la ficha', async () => {
    const html = await pagina('bibliografia');
    const filas = [...html.matchAll(/<li data-filtro-de-tipo[\s\S]*?<\/li>/g)].map((m) => m[0]);
    assert.equal(filas.length, 4);
    for (const fila of filas) {
      assert.equal((fila.match(/<a /g) ?? []).length, 2, 'un enlace a la ficha y uno a la fuente, sin anidar');
      assert.match(fila, /target="_blank" rel="noopener noreferrer"/);
    }
    assert.match(filas[0]!, /href="https:\/\/example\.com\/libro-ficticio"/);
    assert.match(texto(filas[0]!), /Abrir la fuente \(en inglés\) de «Libro ficticio»\. Se abre en una pestaña nueva\./);
    assert.match(texto(filas[1]!), /Abrir la fuente de «Curso ficticio»\. Se abre en una pestaña nueva\./, 'en español no se aclara el idioma');
  });

  test('la ficha muestra el enlace bien visible, el idioma y las partes que citan los subtemas', async () => {
    const ficha = trozo(await pagina('bibliografia'), 'data-ficha="libro-ficticio"', '</article>');
    assert.match(ficha, /<p class="fuente-principal"><a class="fuente boton-fuente" href="https:\/\/example\.com\/libro-ficticio"/);
    assert.match(texto(ficha), /Abrir la fuente original \(en inglés\)/);
    assert.match(texto(ficha), /Idioma del sitio Inglés/);
    assert.match(texto(ficha), /Partes citadas por los subtemas/);
    assert.match(texto(ficha), /Capítulo ficticio 1/);
  });

  test('en el subtema, la lista de bibliografía y las referencias de la presentación llevan a la fuente', async () => {
    const html = await pagina('unidades/e0-alfa/e0-alfa-primero');
    assert.ok(abrir(html, 'https://example.com/libro-ficticio').length >= 1);
    const lado = trozo(html, 'aria-labelledby="bibliografia"', '</section>');
    assert.match(lado, /class="abrir-fuente"/);
    assert.match(lado, /href="\/bibliografia\?recurso=libro-ficticio"/, 'sigue el enlace a la ficha del portal');
  });

  test('{{ref:id}} mantiene el enlace al detalle y agrega "Abrir la fuente" al lado', async () => {
    const html = await pagina('unidades/e0-alfa/e0-alfa-primero');
    assert.match(html, /<a class="referencia" href="\/bibliografia\?recurso=[^"]+">[^<]*<\/a> <span class="insignia-acceso acceso-gratuito"[\s\S]*?Gratis<\/span> <a class="fuente" href="https:\/\/example\.com\//);
  });

  test('en el glosario, las fuentes de un término tienen enlace a la ficha y al sitio original', async () => {
    const arbol = trozo(await pagina('glosario'), 'id="ficticio-con-alias-y-fuente"', '</li>\n');
    assert.match(arbol, /href="\/bibliografia\?recurso=libro-ficticio"/);
    assert.match(arbol, /<a class="fuente" href="https:\/\/example\.com\/libro-ficticio"/);
  });

  test('los enlaces externos del sitio llevan rel seguro y no hay cargas externas', async () => {
    for (const ruta of ['bibliografia', 'glosario', 'unidades/e0-alfa/e0-alfa-primero', 'unidades/e0-alfa']) {
      const crudo = await readFile(path.join(sitio, 'dist', ruta, 'index.html'), 'utf8');
      for (const m of crudo.matchAll(/<a [^>]*target="_blank"[^>]*>/g)) assert.match(m[0], /rel="noopener noreferrer"/, ruta);
      assert.doesNotMatch(crudo, /<(script|link|img)\b[^>]*(src|href)="https?:/, ruta);
    }
  });
});

describe('portada del subtema y botones (M5.2)', () => {
  test('la portada reúne la unidad, el título, el nivel, los minutos, las diapositivas y los requisitos', async () => {
    const html = await pagina('unidades/e0-alfa/e0-alfa-segundo');
    const portada = trozo(html, '<div class="portada">', '<nav class="pestanas"');
    assert.match(portada, /<p class="portada-unidad"><a href="\/unidades\/e0-alfa">/);
    assert.match(portada, /<h1>/);
    assert.match(portada, /class="etiqueta etiqueta-[PFC]"/);
    assert.match(texto(portada), /Profundidad (profunda|funcional|conceptual)/);
    assert.match(texto(portada), /\d+ min estimados/);
    assert.match(texto(portada), /\d+ diapositivas?/);
    assert.match(portada, /<div class="requiere">/);
    assert.equal((html.match(/<h1>/g) ?? []).length, 1);
  });

  test('las pestañas siguen después de la portada y antes de las columnas', async () => {
    const html = await pagina('unidades/e0-alfa/e0-alfa-segundo');
    assert.ok(html.indexOf('class="portada"') < html.indexOf('<nav class="pestanas"'));
    assert.ok(html.indexOf('<nav class="pestanas"') < html.indexOf('<div class="columnas"'));
  });

  test('el visor muestra cuántas diapositivas faltan', async () => {
    const html = await pagina('unidades/e0-alfa/e0-alfa-visor');
    assert.match(html, /<strong class="visor-actual" data-visor-contador[^>]*>1 de \d+<\/strong>/);
    assert.match(html, /<span class="visor-faltan" data-visor-faltan[^>]*>faltan \d+<\/span>/);
  });
});

describe('cuadros destacados en el visor (M5.2)', () => {
  const ruta = 'unidades/e0-alfa/e0-alfa-visor';

  test('los cuatro tipos, con rótulo escrito e ícono oculto, en la diapositiva larga y en su nota', async () => {
    const html = await pagina(ruta);
    for (const [clase, rotulo] of [['modelo', 'Modelo mental'], ['error', 'Error típico'], ['ejemplo', 'Ejemplo'], ['ojo', 'Ojo']]) {
      const cuadros = [...html.matchAll(new RegExp(String.raw`<div class="cuadro cuadro-${clase}">[\s\S]*?</p><div class="cuadro-cuerpo">`, 'g'))].map((m) => m[0]);
      assert.equal(cuadros.length, 2, `${clase}: uno en la diapositiva y uno en la nota`);
      for (const c of cuadros) {
        assert.match(c, /<svg class="cuadro-icono" aria-hidden="true"/);
        assert.match(texto(c), new RegExp(`^${rotulo}$`));
      }
    }
  });

  test('no queda ninguna marca [!…] a la vista', async () => {
    assert.doesNotMatch(texto(await pagina(ruta)), /\[![A-Z]+\]/);
  });

  test('dentro de un cuadro valen el código, las listas, los enlaces y las referencias', async () => {
    const html = await pagina(ruta);
    assert.match(html, /<div class="cuadro cuadro-ejemplo">[\s\S]*?<ul>\s*<li>primer punto inventado<\/li>/);
    assert.match(html, /<div class="cuadro cuadro-error">[\s\S]*?<a href="\/bibliografia">bibliografía<\/a>/);
    assert.match(html, /<div class="cuadro cuadro-ojo">[\s\S]*?<a class="referencia"/);
    assert.match(html, /<div class="cuadro cuadro-ejemplo">[\s\S]*?<figure class="bloque bloque-comando">/);
  });
});

describe('acceso gratuito o de pago (ADR 009)', () => {
  test('cada fila de /bibliografia tiene su insignia, con ícono oculto y texto, sin JavaScript', async () => {
    const html = await pagina('bibliografia');
    const filas = [...html.matchAll(/<li data-filtro-de-tipo[\s\S]*?<\/li>/g)].map((m) => m[0]);
    assert.equal(filas.length, 4);
    const esperado = ['gratuito', 'gratuito', 'no-verificado', 'pago'];
    // El orden de las filas es el del archivo: libro, curso, sin-usar y curso de pago.
    assert.deepEqual(filas.map((f) => /data-acceso-de="([^"]+)"/.exec(f)![1]), esperado);
    for (const fila of filas) {
      assert.equal(veces(fila, /class="insignia-acceso /g), 1);
      assert.match(fila, /<svg class="icono-acceso" aria-hidden="true"/);
    }
    assert.match(texto(filas[3]!), /Acceso: De pago/);
    assert.match(texto(filas[0]!), /Acceso: Gratis/);
    assert.match(texto(filas[2]!), /Acceso sin verificar/);
  });

  test('"Solo gratuitos" está en el grupo de filtros (oculto hasta que corra el script) y la lista queda completa', async () => {
    const html = await pagina('bibliografia');
    const filtros = trozo(html, 'data-filtros', '</div>');
    assert.match(filtros, /^data-filtros hidden/);
    assert.match(filtros, /<button type="button" class="secundario separado" data-solo-gratuitos aria-pressed="false">\s*Solo gratuitos\s*<\/button>/);
    const lista = trozo(html, '<ul class="lista">', '</ul>');
    assert.equal(veces(lista, /<li data-filtro-de-tipo/g), 4);
    assert.doesNotMatch(lista, /<li [^>]*hidden/);
  });

  test('la ficha muestra el acceso y su nota', async () => {
    const html = await pagina('bibliografia');
    const ficha = trozo(html, 'id="ficha-curso-de-pago-ficticio"', '</article>');
    assert.match(texto(ficha), /Acceso Acceso: De pago Dato ficticio: curso de pago inventado para ver la insignia\./);
    assert.doesNotMatch(texto(ficha), /Costo/);
    assert.match(texto(trozo(html, 'id="ficha-libro-ficticio"', '</article>')), /Acceso Acceso: Gratis/);
  });

  test('el subtema marca la lectura de pago en su bibliografía', async () => {
    const html = await pagina('unidades/e0-alfa/e0-alfa-segundo');
    const biblio = trozo(html, 'aria-labelledby="bibliografia"', '</section>');
    assert.match(texto(biblio), /Opcional Acceso: De pago Curso de pago ficticio/);
    assert.match(texto(biblio), /Obligatoria Acceso: Gratis Libro ficticio/);
  });

  test('el detalle de unidad y las fuentes del glosario también la muestran', async () => {
    const unidad = texto(trozo(await pagina('unidades/e0-alfa'), 'data-subtema="e0-alfa-segundo"', 'data-subtema="e0-alfa-visor"'));
    assert.match(unidad, /Curso de pago ficticio · Recurso completo Acceso: De pago/);
    const glosario = trozo(await pagina('glosario'), 'id="ficticio-con-alias-y-fuente"', '</li>\n');
    assert.match(glosario, /class="insignia-acceso acceso-gratuito"/);
  });
});

describe('índice de subtemas (M6)', () => {
  test('la unidad lista todos los subtemas del plan en orden, escritos y por escribir', async () => {
    const html = await pagina('unidades/e0-alfa');
    const indice = trozo(html, 'data-indice-de="e0-alfa"', '</ol>');
    assert.equal(veces(indice, /<li class="(escrito|por-escribir)"/g), 5);
    assert.equal(veces(indice, /<li class="escrito"/g), 3);
    assert.equal(veces(indice, /<li class="por-escribir"/g), 2);
    const orden = [...indice.matchAll(/data-indice-subtema="([^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(orden, ['e0-alfa-primero', 'e0-alfa-segundo', 'e0-alfa-visor', 'e0-alfa-pendiente-uno', 'e0-alfa-pendiente-dos']);
    assert.match(texto(trozo(html, 'data-resumen-indice="e0-alfa"', '</p>')), /5 subtemas: 3 escritos, 2 por escribir · unos 6 h 15 min en total/);
  });

  test('un subtema escrito lleva enlace; uno por escribir, no, y dice «Por escribir» con texto', async () => {
    const indice = trozo(await pagina('unidades/e0-alfa'), 'data-indice-de="e0-alfa"', '</ol>');
    const escrito = trozo(indice, 'data-indice-subtema="e0-alfa-primero"', '</li>');
    assert.match(escrito, /<a class="titulo" href="\/unidades\/e0-alfa\/e0-alfa-primero">/);
    assert.match(texto(escrito), /Escrito/);
    const pendiente = trozo(indice, 'data-indice-subtema="e0-alfa-pendiente-uno"', '</li>');
    assert.match(pendiente, /<span class="titulo">Subtema ficticio pendiente uno<\/span>/);
    assert.doesNotMatch(pendiente, /<a class="titulo"/);
    assert.match(texto(pendiente), /Por escribir/);
    assert.match(texto(pendiente), /≈ 1 h/);
    assert.match(pendiente, /<span aria-hidden="true">○ <\/span>/);
  });

  test('el subtema por escribir se marca provisorio y su lectura prevista va en una línea aparte', async () => {
    const indice = trozo(await pagina('unidades/e0-alfa'), 'data-indice-de="e0-alfa"', '</ol>');
    const pendiente = trozo(indice, 'data-indice-subtema="e0-alfa-pendiente-uno"', '</li>');
    assert.match(pendiente, /<p class="provisorio">Título y alcance provisorios.<[/]p>/);
    assert.match(pendiente, /<p class="lectura"><strong>Lectura prevista:<[/]strong> DATO FICTICIO: lectura prevista de prueba, en línea aparte.<[/]p>/);
    assert.doesNotMatch(trozo(pendiente, 'class="alcance"', '</p>'), /Lectura/);
    const escrito = trozo(indice, 'data-indice-subtema="e0-alfa-primero"', '</li>');
    assert.doesNotMatch(escrito, /provisorios|Lectura prevista/);
  });

  test('requisitos con número, y los de otra unidad lo dicen', async () => {
    const indice = trozo(await pagina('unidades/e0-alfa'), 'data-indice-de="e0-alfa"', '</ol>');
    assert.match(texto(trozo(indice, 'data-indice-subtema="e0-alfa-segundo"', '</li>')), /Requiere: 1\. Subtema ficticio completo/);
    assert.match(texto(trozo(indice, 'data-indice-subtema="e0-alfa-pendiente-dos"', '</li>')), /Requiere: 7. Beta dos \(otra unidad\)/);
  });

  test('la numeración de la etapa es corrida (1 a 9) y la unidad dice «n de N en esta unidad»', async () => {
    const patron = /class="numero"><span class="solo-lectores">Subtema <\/span>(\d+)</g;
    const etapa = await pagina('etapas/e0');
    assert.deepEqual([...etapa.matchAll(patron)].map((m) => Number(m[1])), [1, 2, 3, 4, 5, 6, 7, 8, 9]);
    assert.doesNotMatch(etapa, /en esta unidad/);
    const beta = await pagina('unidades/e0-beta');
    assert.deepEqual([...trozo(beta, 'data-indice-de="e0-beta"', '</ol>').matchAll(patron)].map((m) => Number(m[1])), [6, 7, 8, 9]);
    assert.match(texto(trozo(beta, 'data-indice-subtema="e0-beta-dos"', '</li>')), /2 de 4 en esta unidad/);
    assert.match(texto(trozo(beta, 'data-indice-subtema="e0-beta-uno"', '</li>')), /Requiere: 1\. Subtema ficticio completo \(otra unidad\)/);
  });

  test('el subtema de la segunda unidad dice su número de etapa y el de su unidad; migas, pestañas y vecinos usan el de la etapa', async () => {
    const html = await pagina('unidades/e0-beta/e0-beta-dos');
    assert.match(texto(trozo(html, 'data-lugar-en-la-unidad', '</li>')), /Subtema 7 de la etapa · 2 de 4 en esta unidad/);
    assert.match(texto(trozo(html, '<nav class="migas"', '</nav>')), /› 7\. Beta dos$/);
    assert.match(texto(trozo(html, 'class="navegacion"', '</nav>')), /Anterior: 6\. Beta uno.*Siguiente: 8\. Beta extra/);
    assert.match(texto(trozo(html, 'aria-label="Subtemas de la unidad"', '</nav>')), /6 Beta uno 7 Beta dos 8 Beta extra/);
    assert.match(texto(trozo(html, '<div class="requiere">', '</div>')), /Requiere: 6\. Beta uno/);
  });

  test('la etapa muestra el índice de cada unidad y la suma de sus planes', async () => {
    const html = await pagina('etapas/e0');
    assert.match(texto(html), /9 subtemas: 6 escritos, 3 por escribir/);
    assert.equal(veces(html, /data-indice-de="/g), 2);
    assert.match(texto(trozo(html, 'data-unidad-del-indice="e0-beta"', '</li>\n')), /4 subtemas: 3 escritos, 1 por escribir/);
  });

  test('una unidad planificada sin plan dice «Subtemas por definir»; /unidades y el roadmap suman', async () => {
    assert.match(texto(trozo(await pagina('etapas/e1'), 'data-unidad-del-indice="e1-gama"', '</li>\n')), /Subtemas por definir/);
    const unidades = await pagina('unidades');
    assert.match(texto(trozo(unidades, 'data-unidad="e0-alfa"', '</li>')), /5 subtemas: 3 escritos, 2 por escribir/);
    assert.match(texto(trozo(unidades, 'data-unidad="e1-gama"', '</li>')), /Subtemas por definir/);
    assert.match(texto(trozo(await pagina('roadmap'), 'data-resumen-indice="e0"', '</td>')), /9 subtemas: 6 escritos, 3 por escribir/);
  });

  test('el subtema dice su lugar y enlaza al anterior y al siguiente; los por escribir no tienen enlace', async () => {
    const medio = trozo(await pagina('unidades/e0-alfa/e0-alfa-segundo'), 'class="navegacion"', '</nav>');
    assert.match(texto(medio), /Subtema 2 de la etapa · 2 de 5 en esta unidad/);
    assert.match(medio, /rel="prev" href="\/unidades\/e0-alfa\/e0-alfa-primero"/);
    assert.match(medio, /rel="next" href="\/unidades\/e0-alfa\/e0-alfa-visor"/);
    const ultimoEscrito = trozo(await pagina('unidades/e0-alfa/e0-alfa-visor'), 'class="navegacion"', '</nav>');
    assert.doesNotMatch(ultimoEscrito, /rel="next"/);
    assert.match(texto(ultimoEscrito), /Siguiente: 4\. Subtema ficticio pendiente uno \(por escribir\)/);
    const primero = trozo(await pagina('unidades/e0-alfa/e0-alfa-primero'), 'class="navegacion"', '</nav>');
    assert.match(texto(primero), /Es el primer subtema de la unidad\./);
  });

  test('la barra lateral lista las etapas (plegable, sin script) y enlaza «¿Cómo se organiza?»', async () => {
    const html = await pagina('unidades/e0-alfa');
    const etapas = trozo(html, 'aria-label="Índice de etapas"', '</nav>');
    assert.match(etapas, /<details open/);
    assert.match(etapas, /href="\/etapas\/e0" aria-current="true"/);
    assert.match(html, /<a href="\/roadmap#como-se-organiza">¿Cómo se organiza\?<\/a>/);
    assert.doesNotMatch(trozo(await pagina('bibliografia'), 'aria-label="Índice de etapas"', '</nav>'), /<details open/);
  });

  test('el roadmap explica cómo está organizado con tres niveles y flechas decorativas', async () => {
    const caja = trozo(await pagina('roadmap'), 'data-como-se-organiza', '</section>');
    assert.equal(veces(caja, /<li class="nivel /g), 3);
    assert.equal(veces(caja, /<svg class="flecha"[^>]*aria-hidden="true"/g), 2);
    assert.match(texto(caja), /Subtema \(\d+ planificados, \d+ escritos\)/);
  });
});

describe('prueba de etapa en la página de la etapa (C6, ADR 012)', () => {
  test('antes del texto de la prueba están el aviso de que se hace fuera de la app y el requisito previo', async () => {
    const html = await pagina('etapas/e2');
    const tarjeta = trozo(html, 'data-prueba-de-etapa="e2"', '</section>');
    const aviso = tarjeta.indexOf('data-fuera-de-la-app');
    const requisito = tarjeta.indexOf('data-requisito-previo');
    const cuerpo = tarjeta.indexOf('mini proyecto de prueba');
    assert.ok(aviso > 0 && requisito > aviso && cuerpo > requisito, `orden: ${aviso} ${requisito} ${cuerpo}`);
    assert.match(texto(trozo(tarjeta, 'data-fuera-de-la-app', '</p>')), /Esta prueba se hace fuera de la app/);
    assert.match(texto(trozo(tarjeta, 'data-requisito-previo', '</div>')), /Requisito previo: antes de empezar el reloj DATO FICTICIO: tener una cuenta inventada/);
  });

  test('el texto de la prueba se ve como Markdown (título, secciones y listas) y el botón de aprobar sigue donde estaba', async () => {
    const html = await pagina('etapas/e2');
    const tarjeta = trozo(html, 'data-prueba-de-etapa="e2"', '</section>');
    assert.match(tarjeta, /<h3[^>]*>DATO FICTICIO: mini proyecto de prueba<\/h3>/);
    assert.equal(veces(tarjeta, /<h4[^>]*>/g), 2);
    assert.match(tarjeta, /<li>Sin IA\.<\/li>/);
    assert.match(html, /data-prueba="e2"[\s\S]*data-accion="aprobar"[\s\S]*data-accion="deshacer"/);
  });

  test('una etapa con la prueba pendiente muestra el aviso, no inventa requisito previo y dice «Pendiente de definir»', async () => {
    const tarjeta = trozo(await pagina('etapas/e1'), 'data-prueba-de-etapa="e1"', '</section>');
    assert.match(tarjeta, /data-fuera-de-la-app/);
    assert.doesNotMatch(tarjeta, /data-requisito-previo/);
    assert.match(texto(tarjeta), /Pendiente de definir/);
  });
});
