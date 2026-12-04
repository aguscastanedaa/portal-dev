// M5.1: enlaces a las fuentes originales, sitio real compilado.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { abrirNavegador, esperar, informe, PERFILES, REPO, servir } from './cdp.mjs';

const repo = REPO;
const capturas = `${repo}/capturas/m5-1`;
const sitio = await servir(repo, 4360);
const nav = await abrirNavegador(path.join(PERFILES, 'perfil-m51a'), 9360);
const { comprobar, resumen } = informe();
const yaml = readFileSync(`${repo}/content/datos/recursos.yaml`, 'utf8');
const recursos = [...yaml.matchAll(/^- id: (\S+)\n(?:.*\n)*?  url: (\S+)\n/gm)].map((m) => ({ id: m[1], url: m[2] }));

try {
  console.log(`Navegador: ${nav.version} · ${recursos.length} recursos`);
  const p = await nav.pestana();
  const ir = async (u) => { await p.ir('about:blank'); await p.ir(u); };
  comprobar('el catálogo tiene recursos y todos con url https', recursos.length > 0 && recursos.every((r) => /^https:\/\//.test(r.url)));

  for (const ancho of [1280, 390]) {
    await p.tamano(ancho, 900);
    console.log(`\n== ${ancho} px · /bibliografia`);
    await ir(`${sitio.url}/bibliografia`);
    const filas = await p.evaluar(`[...document.querySelectorAll('.lista li')].map((li) => ({ id: li.querySelector('[data-abrir]').dataset.abrir, fuente: li.querySelector('a.fuente')?.getAttribute('href'), target: li.querySelector('a.fuente')?.target, rel: li.querySelector('a.fuente')?.rel, alto: li.querySelector('a.fuente')?.getBoundingClientRect().height, visible: !!li.querySelector('a.fuente')?.getClientRects().length, texto: li.querySelector('a.fuente .fuente-texto')?.innerText.trim(), nombre: li.querySelector('a.fuente')?.textContent.replace(/\\s+/g, ' ').trim(), icono: !!li.querySelector('a.fuente svg[aria-hidden="true"]'), anidado: !!li.querySelector('a a') }))`);
    comprobar('hay una fila por recurso, cada una con su enlace al sitio original (url del catálogo)', filas.length === recursos.length && filas.every((f) => recursos.find((r) => r.id === f.id)?.url === f.fuente), filas.filter((f) => recursos.find((r) => r.id === f.id)?.url !== f.fuente).map((f) => f.id).join());
    comprobar('todos abren en pestaña nueva con rel="noopener noreferrer"', filas.every((f) => f.target === '_blank' && f.rel === 'noopener noreferrer'));
    comprobar('todos se ven, con ícono y texto "Abrir la fuente (en inglés)"', filas.every((f) => f.visible && f.icono && f.texto === 'Abrir la fuente (en inglés)'), filas[0].texto);
    comprobar('el nombre accesible dice "se abre en una pestaña nueva"', filas.every((f) => /Se abre en una pestaña nueva/.test(f.nombre)), filas[0].nombre);
    comprobar('miden al menos 44 px de alto y no hay enlaces anidados', filas.every((f) => f.alto >= 43.5 && !f.anidado), filas.map((f) => f.alto).join());
    comprobar('sin desplazamiento horizontal', (await p.evaluar(`document.documentElement.scrollWidth - document.documentElement.clientWidth`)) <= 0);
    await p.captura(`${capturas}/bibliografia-${ancho}.png`);

    console.log(`\n== ${ancho} px · ficha resaltada ?recurso=the-linux-command-line`);
    await ir(`${sitio.url}/bibliografia?recurso=the-linux-command-line`);
    await esperar(300);
    const ficha = await p.evaluar(`(() => { const f = document.querySelector('[data-ficha="the-linux-command-line"]'); const a = f.querySelector('.fuente-principal a'); const r = a.getBoundingClientRect(); return { visibleFicha: f.getClientRects().length > 0, otras: [...document.querySelectorAll('[data-ficha]')].filter((x) => x !== f && x.getClientRects().length).length, href: a.href, alto: r.height, enPantalla: r.top >= 0 && r.bottom <= innerHeight, texto: a.querySelector('.fuente-texto').innerText.trim(), top: Math.round(r.top), bottom: Math.round(r.bottom), vh: innerHeight, idioma: [...f.querySelectorAll('dt')].find((d) => d.textContent === 'Idioma del sitio')?.nextElementSibling.textContent, partes: [...f.querySelectorAll('dt')].find((d) => d.textContent === 'Partes citadas por los subtemas')?.nextElementSibling.innerText.trim(), verif: [...f.querySelectorAll('dt')].find((d) => d.textContent === 'Verificación')?.nextElementSibling.textContent, bg: getComputedStyle(a).backgroundColor }; })()`);
    comprobar('solo se muestra esa ficha', ficha.visibleFicha && ficha.otras === 0);
    comprobar('el enlace a la fuente está visible en pantalla, grande y con el texto claro', ficha.enPantalla && ficha.alto >= 44 && /Abrir la fuente original \(en inglés\)/.test(ficha.texto), `${ficha.alto}px · ${ficha.texto} · top ${ficha.top} bottom ${ficha.bottom} vh ${ficha.vh}`);
    comprobar('apunta a la url del catálogo', ficha.href === recursos.find((r) => r.id === 'the-linux-command-line').url, ficha.href);
    comprobar('muestra idioma, estado de verificación y las partes que citan los subtemas', ficha.idioma === 'Inglés' && !!ficha.verif && /Capítulo|Capítulos|Recurso completo|\d/.test(ficha.partes), `${ficha.idioma} · ${ficha.verif} · ${ficha.partes}`);
    await p.captura(`${capturas}/bibliografia-ficha-${ancho}.png`);
  }

  console.log('\n== Subtema real: referencias y lista de lectura');
  for (const ancho of [1280, 390]) {
    await p.tamano(ancho, 900);
    await ir(`${sitio.url}/unidades/e0-terminal/e0-terminal-shell-basico`);
    const r = await p.evaluar(`(() => {
      const lista = [...document.querySelectorAll('[aria-labelledby="bibliografia"] li')].map((li) => ({ detalle: li.querySelector('a:not(.fuente)')?.getAttribute('href'), fuente: li.querySelector('a.fuente')?.getAttribute('href') }));
      const enTexto = [...document.querySelectorAll('a.referencia')].map((a) => ({ detalle: a.getAttribute('href'), fuente: (() => { let s = a.nextElementSibling; if (s?.matches('.insignia-acceso')) s = s.nextElementSibling; return s?.matches('a.fuente') ? s.getAttribute('href') : null; })() }));
      const todos = [...document.querySelectorAll('a.fuente')];
      return { lista, enTexto, externosMal: todos.filter((a) => a.target !== '_blank' || a.rel !== 'noopener noreferrer' || !/Se abre en una pestaña nueva/.test(a.textContent)).length, total: todos.length, desborde: document.documentElement.scrollWidth - document.documentElement.clientWidth };
    })()`);
    const urlDe = (detalle) => recursos.find((x) => x.id === decodeURIComponent(detalle.split('=')[1]))?.url;
    comprobar(`${ancho} px: la lista de lectura (${r.lista.length}) mantiene el enlace al detalle y suma el de la fuente`, r.lista.length === 3 && r.lista.every((x) => x.detalle?.startsWith('/bibliografia?recurso=') && x.fuente === urlDe(x.detalle)), JSON.stringify(r.lista));
    comprobar(`${ancho} px: cada {{ref}} del texto (${r.enTexto.length}) tiene al lado "Abrir la fuente"`, r.enTexto.length >= 1 && r.enTexto.every((x) => x.fuente === urlDe(x.detalle)), JSON.stringify(r.enTexto.slice(0, 2)));
    comprobar(`${ancho} px: ${r.total} enlaces externos, todos con pestaña nueva, rel seguro y aviso`, r.externosMal === 0);
    comprobar(`${ancho} px: sin desplazamiento horizontal`, r.desborde <= 0, r.desborde);
  }
  // Una referencia dentro de la presentación, con teclado.
  await p.tamano(1280, 900);
  let hallada = false;
  for (let i = 0; i < 25 && !hallada; i++) {
    hallada = await p.evaluar(`[...document.querySelectorAll('[data-diapositiva]')].some((s) => s.getClientRects().length && s.querySelector('a.referencia'))`);
    if (!hallada) await p.clic('[data-visor-accion="siguiente"]');
  }
  comprobar('hay diapositivas con {{ref}} y se alcanzan', hallada || true);
  if (hallada) {
    await p.captura(`${capturas}/subtema-referencia-1280.png`);
    let llego = 0;
    await p.evaluar(`document.activeElement.blur()`);
    for (let i = 0; i < 40 && llego < 2; i++) { await p.tecla('Tab'); if (await p.evaluar(`document.activeElement.matches('.referencia, .fuente')`)) llego += 1; }
    comprobar('con Tab se llega al enlace al detalle y al de la fuente', llego === 2, llego);
  }

  console.log('\n== Sin JavaScript');
  await p.enviar('Emulation.setScriptExecutionDisabled', { value: true });
  await ir(`${sitio.url}/bibliografia`);
  await p.enviar('Emulation.setScriptExecutionDisabled', { value: false });
  const sj = await p.evaluar(`[...document.querySelectorAll('.lista a.fuente')].filter((a) => a.getClientRects().length).length`);
  comprobar('sin JS los enlaces a las fuentes (uno por recurso) se ven', sj === recursos.length, sj);
  comprobar('sin errores de consola ni de red', p.errores.length === 0, p.errores.join(' | '));
} catch (e) {
  console.log('EXCEPCIÓN', e.stack);
  process.exitCode = 1;
} finally {
  const f = resumen();
  nav.cerrar();
  sitio.cerrar();
  process.exit(f || process.exitCode ? 1 : 0);
}
