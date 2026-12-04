// Prueba temporal del paso 2 sobre el sitio compilado del repositorio.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { abrirNavegador, esperar, informe, PERFILES, REPO, servir } from './cdp.mjs';

const repo = REPO;
const capturas = `${repo}/capturas/paso2`;
const sitio = await servir(repo, 4332);
const navegador = await abrirNavegador(path.join(PERFILES, 'perfil-paso2'), 9335);
const { comprobar, resumen } = informe();
const URL_SUBTEMA = `${sitio.url}/unidades/e0-terminal/e0-terminal-shell-basico`;

const esquema = readFileSync(`${repo}/docs/contenido/e0-terminal-shell-basico-esquema.md`, 'utf8');
const titulos = [...esquema.matchAll(/^#### (\d+)\. (.+)$/gm)].slice(0, 25).map((m) => m[2].replace(/\\/g, '').trim());

try {
  console.log(`Navegador: ${navegador.version}`);
  const p = await navegador.pestana();
  const { evaluar, ir, clic, tecla, captura, tamano } = p;

  const actual = () => evaluar(`(() => {
    const s = [...document.querySelectorAll('[data-diapositiva]')].filter((e) => e.offsetParent !== null || e.getClientRects().length);
    const d = s[0];
    return { visibles: s.length, numero: Number(d?.dataset.diapositiva), titulo: d?.querySelector('.visor-diapositiva :is(h3,h4)')?.textContent.trim(),
      contador: document.querySelector('[data-visor-controles] [data-visor-contador]').textContent.trim(),
      desborde: document.documentElement.scrollWidth - document.documentElement.clientWidth };
  })()`);

  console.log('\n== Las 25 diapositivas existen');
  await ir(URL_SUBTEMA);
  const total = await evaluar(`document.querySelectorAll('[data-diapositiva]').length`);
  comprobar('hay 25 diapositivas en la página', total === 25, total);
  comprobar('el visor arrancó (una sola a la vista)', (await actual()).visibles === 1);
  const conNota = await evaluar(`document.querySelectorAll('[data-diapositiva]').length`);
  const cuerpo = await evaluar(`document.body.innerText`);
  comprobar('no quedan marcas {{...}} a la vista', !/\{\{(t|ref):/.test(cuerpo));

  for (const [ancho, alto] of [[1280, 800], [390, 844]]) {
    await tamano(ancho, alto);
    await ir(URL_SUBTEMA);
    await evaluar(`localStorage.clear(); sessionStorage.clear()`);
    await ir(URL_SUBTEMA);
    console.log(`\n== ${ancho} px: de la 1 a la 25 con "Siguiente"`);
    for (let n = 1; n <= 25; n++) {
      const a = await actual();
      comprobar(`diapositiva ${n}: a la vista, contador y título`, a.visibles === 1 && a.numero === n && a.contador === `${n} de 25` && a.titulo === titulos[n - 1], `${a.contador} · ${a.titulo}`);
      comprobar(`diapositiva ${n}: la página no se desplaza en horizontal`, a.desborde <= 0, a.desborde);
      // Con la explicación abierta.
      await clic('[data-visor-accion="explicacion"]');
      const nota = await evaluar(`(() => { const e = document.querySelector('#visor-explicacion'); return { abierta: !e.hidden, largo: [...e.querySelectorAll('.visor-nota')].filter((x) => x.getClientRects().length).map((x) => x.innerText).join(' ').length,
        sin: !e.querySelector('[data-visor-sin-nota]').hidden, desborde: document.documentElement.scrollWidth - document.documentElement.clientWidth }; })()`);
      comprobar(`diapositiva ${n}: explicación ampliada con texto, sin desplazar la página`, nota.abierta && !nota.sin && nota.largo > 40 && nota.desborde <= 0, `${nota.largo} caracteres, desborde ${nota.desborde}`);
      if (ancho === 390 && [8, 12, 14, 16, 20, 22].includes(n)) await captura(`${capturas}/${ancho}-d${n}.png`, true);
      if (ancho === 1280 && [1, 8, 14, 20].includes(n)) await captura(`${capturas}/${ancho}-d${n}.png`, true);
      await clic('[data-visor-accion="explicacion"]');
      if (n < 25) await clic('[data-visor-accion="siguiente"]');
    }
    comprobar('en la última, "Siguiente" queda deshabilitado', await evaluar(`document.querySelector('[data-visor-accion="siguiente"]').getAttribute('aria-disabled') === 'true'`));

    console.log(`\n== ${ancho} px: términos y definiciones (cada botón de cada diapositiva)`);
    await ir(URL_SUBTEMA);
    await evaluar(`localStorage.clear()`);
    await ir(URL_SUBTEMA);
    let botones = 0;
    const abiertos = new Set();
    const malos = [];
    for (let n = 1; n <= 25; n++) {
      await clic('[data-visor-accion="explicacion"]');
      const cantidad = await evaluar(`(() => { let i = 0; for (const b of document.querySelectorAll('.visor button.termino')) { b.removeAttribute('data-prueba'); if (b.getClientRects().length) b.dataset.prueba = i++; } return i; })()`);
      for (let i = 0; i < cantidad; i++) {
        await clic(`[data-prueba="${i}"]`);
        const d = await evaluar(`(() => { const b = document.querySelector('[data-prueba="${i}"]'); const d = document.getElementById(b.getAttribute('popovertarget'));
          if (!d || !d.matches(':popover-open')) return null; const r = d.getBoundingClientRect();
          return { id: d.id, titulo: d.querySelector('.definicion-titulo').textContent, boton: b.textContent, texto: d.querySelector('.markdown').innerText.trim().length,
            dentro: r.left >= 0 && r.right <= innerWidth + 0.5, glosario: d.querySelector('a').getAttribute('href') }; })()`);
        botones++;
        if (!d || d.titulo !== d.boton || d.texto < 10 || !d.dentro || d.glosario !== `/glosario#${d.id.replace('definicion-', '')}`) malos.push(`d${n} botón ${i}: ${JSON.stringify(d)}`);
        else abiertos.add(d.id);
        await tecla('Escape');
        if (await evaluar(`!!document.querySelector('.definicion:popover-open')`)) malos.push(`d${n} botón ${i}: no cerró con Esc`);
      }
      await clic('[data-visor-accion="explicacion"]');
      if (n < 25) await clic('[data-visor-accion="siguiente"]');
    }
    comprobar(`cada botón de término abre su definición, cabe en la pantalla y cierra con Esc (${botones} botones)`, botones > 0 && malos.length === 0, malos.slice(0, 5).join(' | '));
    comprobar('se abrieron las definiciones de los 20 términos', abiertos.size === 20, abiertos.size);
  }

  console.log('\n== Referencias (diapositiva 20)');
  await tamano(1280, 800);
  await ir(`${URL_SUBTEMA}`);
  await evaluar(`localStorage.setItem('formacion.progreso.v1', JSON.stringify({version:1,subtemas:{},cuestionarios:{},etapas:{},diapositivas:{'e0-terminal-shell-basico':20}}))`);
  await ir(URL_SUBTEMA);
  const refs = await evaluar(`[...document.querySelectorAll('[data-diapositiva="20"] a.referencia')].map((a) => ({ texto: a.textContent, href: a.getAttribute('href'), visible: a.getClientRects().length > 0 }))`);
  const esperadas = [
    ['The Missing Semester of Your CS Education · Clase 1, «Course Overview + Introduction to the Shell»: secciones «What is the shell?» y «Navigating in the shell»', 'missing-semester'],
    ['The Linux Command Line · Capítulo 2, «Navigation» (páginas 7 a 12 de la versión 25.12A)', 'the-linux-command-line'],
    ['The Linux Command Line · Capítulo 1, «What Is the Shell?» (páginas 2 a 6 de la versión 25.12A)', 'the-linux-command-line'],
  ];
  comprobar('hay 3 referencias a la vista', refs.length === 3 && refs.every((r) => r.visible), refs.length);
  esperadas.forEach(([texto, recurso], i) => comprobar(`referencia ${i + 1}: título y parte, y enlace a su ficha`, refs[i]?.texto === texto && refs[i]?.href === `/bibliografia?recurso=${recurso}`, refs[i]?.texto));
  await clic('[data-diapositiva="20"] a.referencia');
  await esperar(600);
  const ficha = await evaluar(`({ ruta: location.pathname + location.search, texto: document.body.innerText.includes('The Missing Semester') })`);
  comprobar('el enlace abre la bibliografía en ese recurso', ficha.ruta === '/bibliografia?recurso=missing-semester' && ficha.texto, ficha.ruta);
  // Con ?recurso= se ve solo esa ficha: la licencia se mira en la del libro.
  await ir(`${sitio.url}/bibliografia?recurso=the-linux-command-line`);
  const licencia = await evaluar(`document.body.innerText.includes('CC BY-NC-ND 3.0 US')`);
  comprobar('la bibliografía muestra la licencia nueva de TLCL', licencia);

  console.log('\n== Consignas, bloques y códigos');
  await ir(URL_SUBTEMA);
  const pagina = await evaluar(`({
    consignas: [...document.querySelectorAll('#consignas ol.consignas > li')].map((li) => li.querySelector('.tipo').textContent.trim()),
    tabla: document.querySelectorAll('#consignas table tbody tr').length,
    rotulos: [...new Set([...document.querySelectorAll('figure.bloque figcaption')].map((f) => f.textContent))].sort(),
    resaltadas: document.querySelectorAll('.visor .linea-comando').length,
    guion: document.querySelector('.visor').textContent.includes('–help'),
    bibliografia: document.querySelectorAll('.referencias li').length,
  })`);
  comprobar('5 consignas', pagina.consignas.length === 5, pagina.consignas.join(', '));
  comprobar('la tabla de la consigna 4 tiene 5 movimientos', pagina.tabla === 5, pagina.tabla);
  comprobar('los tres tipos de bloque tienen rótulo', pagina.rotulos.length === 3, pagina.rotulos.join(' / '));
  comprobar('las líneas con prompt están destacadas', pagina.resaltadas > 0, pagina.resaltadas);
  comprobar('"--help" no se convirtió en un guion largo', !pagina.guion);
  comprobar('3 referencias en la columna de bibliografía', pagina.bibliografia === 3, pagina.bibliografia);
  for (const ancho of [390, 768, 1280]) {
    await tamano(ancho, 844);
    await ir(URL_SUBTEMA);
    const d = await evaluar(`document.documentElement.scrollWidth - document.documentElement.clientWidth`);
    comprobar(`${ancho} px: la página del subtema no se desplaza en horizontal`, d <= 0, d);
    await captura(`${capturas}/${ancho}-pagina.png`, true);
  }

  console.log('\n== Unidad, unidades, etapa y glosario');
  for (const [ruta, textos] of [
    ['/unidades/e0-terminal', ['La terminal y el shell: navegar y pedir ayuda', 'Cómo funciona el shell']],
    ['/unidades', ['Terminal y Linux', 'Git y flujos de trabajo', '4 subtemas: 4 escritos, 0 por escribir']],
    ['/etapas/e0', ['0 de 9 subtemas']],
    ['/glosario', ['interfaz gráfica', 'manual (man)']],
  ]) {
    for (const ancho of [390, 1280]) {
      await tamano(ancho, 844);
      await ir(sitio.url + ruta);
      const r = await evaluar(`({ texto: document.body.innerText, d: document.documentElement.scrollWidth - document.documentElement.clientWidth })`);
      const faltan = textos.filter((t) => !r.texto.toLowerCase().includes(t.toLowerCase()));
      comprobar(`${ruta} a ${ancho} px: muestra lo esperado y no se desplaza`, faltan.length === 0 && r.d <= 0, faltan.length ? `falta: ${faltan.join(', ')}` : r.d);
    }
  }
  await ir(sitio.url + '/glosario');
  comprobar('el glosario lista 79 términos', await evaluar(`document.querySelectorAll('ul.terminos > li').length === 79`));
  comprobar('las definiciones no muestran marcas ni guiones largos', await evaluar(`!/\\{\\{|–help/.test(document.querySelector('ul.terminos').innerText)`));

  console.log('\n== Toque en la palabra de cada término (qué elemento hay en su centro y en sus bordes)');
  for (const ancho of [360, 390, 768, 1280]) {
    await tamano(ancho, 844);
    await ir(URL_SUBTEMA);
    await evaluar(`localStorage.clear(); sessionStorage.clear()`);
    await ir(URL_SUBTEMA);
    const tapados = [];
    let probados = 0;
    for (let n = 1; n <= 25; n++) {
      await clic('[data-visor-accion="explicacion"]');
      const r = await evaluar(`(() => { const mal = []; let total = 0;
        for (const b of document.querySelectorAll('.visor button.termino, #consignas button.termino')) {
          if (!b.getClientRects().length) continue;
          total++; b.scrollIntoView({ block: 'center' });
          for (const c of b.getClientRects()) for (const [x, y] of [[c.x + c.width / 2, c.y + c.height / 2], [c.x + 2, c.y + 2], [c.right - 2, c.bottom - 2]]) {
            const en = document.elementFromPoint(x, y);
            if (en !== b) { mal.push(b.textContent + ' -> ' + (en?.textContent.slice(0, 30))); break; }
          }
        }
        return { mal, total }; })()`);
      probados += r.total;
      tapados.push(...r.mal.map((m) => `d${n}: ${m}`));
      await clic('[data-visor-accion="explicacion"]');
      if (n < 25) await clic('[data-visor-accion="siguiente"]');
    }
    comprobar(`${ancho} px: tocar la palabra visible activa ese término y no el vecino (${probados} botones)`, tapados.length === 0, tapados.slice(0, 5).join(' | '));
  }
  // La zona ampliada sigue respondiendo fuera de la palabra.
  await tamano(390, 844);
  await ir(URL_SUBTEMA);
  await evaluar(`localStorage.setItem('formacion.progreso.v1', JSON.stringify({version:1,subtemas:{},cuestionarios:{},etapas:{},diapositivas:{'e0-terminal-shell-basico':2}}))`);
  await ir(URL_SUBTEMA);
  const zona = await evaluar(`(() => { const b = [...document.querySelectorAll('.visor button.termino')].find((x) => x.getClientRects().length); b.scrollIntoView({ block: 'center' });
    const c = b.getBoundingClientRect(); const x = c.x + c.width / 2; const centro = c.y + c.height / 2;
    return [-21, 21].map((d) => document.elementFromPoint(x, centro + d) === b); })()`);
  comprobar('un término aislado sigue respondiendo 21 px arriba y abajo de su centro', zona.every(Boolean), zona.join(' '));

  console.log('\n== Errores y pedidos');
  comprobar('sin errores en la consola', p.errores.length === 0, p.errores.slice(0, 3).join(' | '));
  const externos = [...new Set(p.pedidos.filter((u) => !u.startsWith(sitio.url) && !u.startsWith('data:') && u !== 'about:blank'))];
  comprobar('sin cargas desde internet', externos.length === 0, externos.join(' '));
} finally {
  navegador.cerrar();
  sitio.cerrar();
}
process.exit(resumen() ? 1 : 0);
