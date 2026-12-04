// M6: índice de subtemas como índice de libro. Etapa, unidad, subtema, barra lateral, menú del celular y roadmap;
// a 1280, 768 y 390 px, con y sin JavaScript, con teclado y con movimiento reducido.
// Uso: node probar-m6.mjs <copia ficticia compilada>
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { abrirNavegador, informe, PERFILES, REPO, servir } from './cdp.mjs';

const [copia] = process.argv.slice(2);
const real = await servir(REPO, 4397);
const ficticia = await servir(copia, 4398);
const navegador = await abrirNavegador(path.join(PERFILES, 'perfil-m6'), 9397);
const { comprobar, resumen } = informe();
const capturas = `${REPO}/capturas/m6`;

/** Lo que dice el plan en los datos, sin pasar por el sitio. */
const plan = (unidad) => {
  const texto = readFileSync(`${REPO}/content/unidades/${unidad}/unidad.md`, 'utf8');
  const bloque = texto.split('\n---')[0].split('subtemasPlan:')[1] ?? '';
  const ids = [...bloque.matchAll(/^ {2}- id: (\S+)/gm)].map((m) => m[1]);
  return ids;
};
const planTerminal = plan('e0-terminal');
const planGit = plan('e0-git');
const totalDatos = planTerminal.length + planGit.length;
// Escritos: carpetas de subtemas que existen.
import { readdirSync, existsSync } from 'node:fs';
const escritos = (u) => (existsSync(`${REPO}/content/unidades/${u}/subtemas`) ? readdirSync(`${REPO}/content/unidades/${u}/subtemas`).length : 0);
const escritosDatos = escritos('e0-terminal') + escritos('e0-git');

try {
  const p = await navegador.pestana();
  const ir = async (url, ancho, js = true) => {
    await p.tamano(ancho, 900);
    await p.enviar('Emulation.setScriptExecutionDisabled', { value: !js });
    await p.ir(url);
  };
  const ev = (e) => p.evaluar(e);
  const medir = `(() => ({ desborde: document.documentElement.scrollWidth > innerWidth }))()`;

  for (const w of [1280, 768, 390]) {
    for (const js of [true, false]) {
      const etiqueta = `${w} px ${js ? 'con' : 'sin'} JS`;
      console.log(`\n== ${etiqueta}`);

      // Etapa E0
      await ir(`${real.url}/etapas/e0`, w, js);
      let r = await ev(`(() => { const li = [...document.querySelectorAll('li[data-indice-subtema]')];
        const res = document.querySelector('[data-resumen-indice="e0"]').textContent.replace(/\\s+/g, ' ').trim();
        return { n: li.length, escritos: li.filter((x) => x.dataset.escrito === 'si').length, res, listas: [...document.querySelectorAll('ol[data-indice-de]')].map((o) => o.querySelectorAll(':scope > li').length),
          sinPorUnidad: !/en esta unidad/.test(document.querySelector('main').innerText), reqGit: document.querySelector('li[data-indice-subtema="e0-git-concepto-config"] .requisitos')?.innerText.replace(/s+/g, ' '), numeros: [...document.querySelectorAll('ol[data-indice-de]')].map((o) => [...o.querySelectorAll(':scope > li .numero')].map((x) => x.textContent.replace('Subtema', '').trim()).join(',')),
          desborde: document.documentElement.scrollWidth > innerWidth }; })()`);
      comprobar(`${etiqueta}: la etapa lista los ${totalDatos} subtemas del plan (según los datos)`, r.n === totalDatos, `${r.n} de ${totalDatos}`);
      comprobar(`${etiqueta}: el resumen de la etapa coincide con los datos`, r.res.startsWith(`${totalDatos} subtemas: ${escritosDatos} escritos, ${totalDatos - escritosDatos} por escribir`) && r.escritos === escritosDatos, r.res);
      comprobar(`${etiqueta}: dos listas ordenadas (<ol>) con numeración corrida de la etapa (1 a ${totalDatos}), sin números por unidad`, r.listas.length === 2 && r.numeros[0] === planTerminal.map((_, i) => i + 1).join(',') && r.numeros[1] === planGit.map((_, i) => planTerminal.length + i + 1).join(',') && r.sinPorUnidad, JSON.stringify(r.numeros));
      comprobar(`${etiqueta}: el requisito de Git (subtema 6) dice el número de la etapa y nombra su unidad`, /^Requiere: 1\. .*\(otra unidad\)$/.test(r.reqGit ?? ''), r.reqGit);
      comprobar(`${etiqueta}: sin desborde horizontal (etapa)`, !r.desborde);
      await p.captura(`${capturas}/etapa-e0-${w}${js ? '' : '-sinjs'}.png`, true);

      r = await ev(`(() => { const por = [...document.querySelectorAll('li[data-escrito="no"]')]; const es = [...document.querySelectorAll('li[data-escrito="si"]')];
        return { porSinEnlace: por.every((x) => !x.querySelector('a.titulo')), porTexto: por.every((x) => /Por escribir/.test(x.innerText)),
          escritoConEnlace: es.every((x) => /^\\/unidades\\/(e0-terminal\\/e0-terminal|e0-git\\/e0-git)-/.test(x.querySelector('a.titulo')?.getAttribute('href') ?? '')),
          escritoTexto: es.every((x) => /Escrito/.test(x.innerText)), minutos: [...document.querySelectorAll('li[data-indice-subtema] .datos')].every((d) => /\\d+ (min|h)/.test(d.innerText)),
          alcance: [...document.querySelectorAll('li[data-indice-subtema] .alcance')].every((a) => a.innerText.length > 15) }; })()`);
      comprobar(`${etiqueta}: por escribir sin enlace y con el texto «Por escribir» (no solo el símbolo)`, r.porSinEnlace && r.porTexto);
      comprobar(`${etiqueta}: escritos con su enlace y el texto «Escrito»`, r.escritoConEnlace && r.escritoTexto);
      comprobar(`${etiqueta}: cada subtema muestra minutos y alcance`, r.minutos && r.alcance);

      // Unidad
      await ir(`${real.url}/unidades/e0-terminal`, w, js);
      r = await ev(`(() => { const o = document.querySelector('ol[data-indice-de="e0-terminal"]'); const ids = [...o.querySelectorAll(':scope > li')].map((x) => x.dataset.indiceSubtema);
        return { ids, res: document.querySelector('[data-resumen-indice="e0-terminal"]').innerText.replace(/\\s+/g, ' '), ancla: !!document.querySelector('#indice'),
          requiere: [...o.querySelectorAll('.requisitos')].map((x) => x.innerText.replace(/\\s+/g, ' ')), desborde: document.documentElement.scrollWidth > innerWidth }; })()`);
      comprobar(`${etiqueta}: la unidad lista su plan completo en el orden de los datos`, JSON.stringify(r.ids) === JSON.stringify(planTerminal), r.ids.join());
      comprobar(`${etiqueta}: el resumen de la unidad coincide con los datos`, r.res.startsWith(`${planTerminal.length} subtemas: ${escritos('e0-terminal')} escritos, ${planTerminal.length - escritos('e0-terminal')} por escribir`), r.res);
      comprobar(`${etiqueta}: los requisitos aparecen con número y título`, r.requiere.length >= 3 && r.requiere.every((t) => /^Requiere: \d+\. \S/.test(t)), r.requiere[0]);
      comprobar(`${etiqueta}: sin desborde horizontal (unidad)`, !r.desborde);
      await p.captura(`${capturas}/unidad-terminal-${w}${js ? '' : '-sinjs'}.png`, true);

      // Subtema
      await ir(`${real.url}/unidades/e0-terminal/e0-terminal-archivos-comandos`, w, js);
      r = await ev(`(() => { const n = document.querySelector('nav.navegacion'); const migas = document.querySelector('.migas').innerText.replace(/\\s+/g, ' ');
        return { migas, pos: n.querySelector('.posicion').innerText.replace(/\\s+/g, ' '), prev: n.querySelector('[rel=prev]')?.getAttribute('href'), next: n.querySelector('[rel=next]')?.getAttribute('href'),
          lugar: document.querySelector('[data-lugar-en-la-unidad]')?.innerText.replace(/\\s+/g, ' '), alto: n.querySelector('[rel=next]').getBoundingClientRect().height,
          landmarks: [...document.querySelectorAll('nav')].map((x) => x.getAttribute('aria-label')), desborde: document.documentElement.scrollWidth > innerWidth }; })()`);
      comprobar(`${etiqueta}: migas con la etapa y el número del subtema`, /^Unidades › E0 .* › Terminal y Linux › 2. /.test(r.migas), r.migas);
      comprobar(`${etiqueta}: dice «Subtema 2 de la etapa · 2 de ${planTerminal.length} en esta unidad» y enlaza anterior y siguiente`, /Subtema 2 de la etapa · 2 de 5 en esta unidad/.test(r.pos) && r.lugar === 'Subtema 2 de la etapa · 2 de 5 en esta unidad' && r.prev === '/unidades/e0-terminal/e0-terminal-shell-basico' && r.next === '/unidades/e0-terminal/e0-terminal-redireccion-pipes', `${r.pos} ${r.prev} ${r.next}`);
      comprobar(`${etiqueta}: el botón «Siguiente» mide al menos 44 px de alto`, r.alto >= 44, `${r.alto}`);
      comprobar(`${etiqueta}: las navegaciones tienen nombres distintos`, new Set(r.landmarks).size === r.landmarks.length, r.landmarks.join(' | '));
      comprobar(`${etiqueta}: sin desborde horizontal (subtema)`, !r.desborde);
      // El último subtema de la unidad no enlaza a ningún siguiente y lo dice (el caso «por escribir» se prueba con la copia ficticia).
      await ir(`${real.url}/unidades/e0-git/e0-git-remotos`, w, js);
      r = await ev(`(() => { const n = document.querySelector('nav.navegacion'); return { next: n.querySelector('[rel=next]'), texto: n.innerText.replace(/\\s+/g, ' ') }; })()`);
      comprobar(`${etiqueta}: el último subtema de la unidad no tiene siguiente y lo dice`, r.next === null && /Es el último subtema de la unidad/.test(r.texto), r.texto);
      if (w === 1280 && js) await p.captura(`${capturas}/subtema-nav-${w}.png`, true);

      // Roadmap
      await ir(`${real.url}/roadmap`, w, js);
      r = await ev(`(() => ({ e0: document.querySelector('[data-resumen-indice="e0"]').innerText.replace(/\\s+/g, ' '), e1: document.querySelector('[data-resumen-indice="e1"]').innerText, caja: !!document.querySelector('#como-se-organiza'),
        niveles: document.querySelectorAll('#como-se-organiza li.nivel').length, flechas: [...document.querySelectorAll('#como-se-organiza svg')].every((s) => s.getAttribute('aria-hidden') === 'true'),
        cant: document.querySelector('#como-se-organiza [data-nivel=subtema] .cuantas').innerText, desborde: document.documentElement.scrollWidth > innerWidth }))()`);
      comprobar(`${etiqueta}: el roadmap suma los subtemas de E0 desde los datos`, r.e0.startsWith(`${totalDatos} subtemas: ${escritosDatos} escritos`) && r.e1 === 'Subtemas por definir', r.e0);
      comprobar(`${etiqueta}: la caja «Cómo está organizado» tiene sus tres niveles, flechas decorativas y cantidad real`, r.caja && r.niveles === 3 && r.flechas && r.cant.includes(`${totalDatos} planificados, ${escritosDatos} escritos`), r.cant);
      comprobar(`${etiqueta}: sin desborde horizontal (roadmap)`, !r.desborde);
      if (js) await p.captura(`${capturas}/roadmap-${w}.png`, true);

      // /unidades
      await ir(`${real.url}/unidades`, w, js);
      r = await ev(`({ a: document.querySelector('[data-resumen-indice="e0-terminal"]').innerText, b: document.querySelector('[data-resumen-indice="e0-git"]').innerText, c: document.querySelector('[data-resumen-indice="e1-redes"]').innerText })`);
      comprobar(`${etiqueta}: /unidades muestra el resumen de cada unidad`, r.a === `${planTerminal.length} subtemas: ${escritos('e0-terminal')} escritos, ${planTerminal.length - escritos('e0-terminal')} por escribir` && r.b === `${planGit.length} subtemas: ${escritos('e0-git')} escritos, ${planGit.length - escritos('e0-git')} por escribir` && r.c === 'Subtemas por definir', JSON.stringify(r));
    }
  }

  // Barra lateral y menú del celular
  console.log('\n== barra lateral y menú');
  await ir(`${real.url}/unidades/e0-terminal`, 1280, true);
  let r = await ev(`(() => { const d = document.querySelector('details[data-menu-etapas]'); return { abierto: d.open, links: d.querySelectorAll('a').length, actual: d.querySelector('a[aria-current]')?.getAttribute('href'), ayuda: document.querySelector('.ayuda-organizacion a')?.getAttribute('href'), visible: d.getClientRects().length > 0 }; })()`);
  comprobar('1280 px: la barra lateral lista las 11 etapas, abierta y con E0 marcada', r.abierto && r.links === 11 && r.actual === '/etapas/e0' && r.visible, JSON.stringify(r));
  comprobar('1280 px: el enlace «¿Cómo se organiza?» va al roadmap', r.ayuda === '/roadmap#como-se-organiza');
  await ir(`${real.url}/bibliografia`, 1280, true);
  r = await ev(`document.querySelector('details[data-menu-etapas]').open`);
  comprobar('1280 px: fuera de una etapa la lista viene plegada', r === false);

  await ir(`${real.url}/etapas/e0`, 390, true);
  await p.clic('[data-menu-abrir]');
  r = await ev(`(() => { const panel = document.querySelector('[data-menu-panel]'); const d = panel.querySelector('details[data-menu-etapas]'); const a = panel.querySelector('.ayuda-organizacion a'); const r = a.getBoundingClientRect();
    return { panelVisible: panel.getClientRects().length > 0, abierto: d.open, ayuda: r.height >= 44, en: r.left >= 0 && r.right <= innerWidth, expandido: document.querySelector('[data-menu-abrir]').getAttribute('aria-expanded') }; })()`);
  comprobar('390 px: en el menú del celular están el índice de etapas y «¿Cómo se organiza?», con altura táctil', r.panelVisible && r.abierto && r.ayuda && r.en && r.expandido === 'true', JSON.stringify(r));
  await p.captura(`${capturas}/menu-celular-390.png`);
  await p.clic('.ayuda-organizacion a');
  await new Promise((x) => setTimeout(x, 500));
  r = await ev(`({ url: location.pathname + location.hash, caja: document.querySelector('#como-se-organiza').getBoundingClientRect().top < innerHeight })`);
  comprobar('390 px: el enlace lleva a la caja del roadmap', r.url === '/roadmap#como-se-organiza' && r.caja, JSON.stringify(r));

  // Teclado: desde la unidad, Tab llega al primer subtema escrito del índice y Enter lo abre.
  console.log('\n== teclado');
  await ir(`${real.url}/unidades/e0-terminal`, 1280, true);
  let llego = null;
  for (let i = 0; i < 60 && !llego; i++) {
    await p.tecla('Tab');
    llego = await ev(`document.activeElement.matches('.indice a.titulo') ? document.activeElement.getAttribute('href') : null`);
  }
  comprobar('con Tab se llega al primer subtema del índice', llego === '/unidades/e0-terminal/e0-terminal-shell-basico', llego);
  const foco = await ev(`(() => { const s = getComputedStyle(document.activeElement); return s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2; })()`);
  comprobar('el foco del enlace se ve (contorno de 2 px o más)', foco);
  await p.tecla('Enter');
  await new Promise((x) => setTimeout(x, 600));
  comprobar('Enter abre el subtema', (await ev('location.pathname')) === '/unidades/e0-terminal/e0-terminal-shell-basico');
  let tabs = 0; let siguiente = null;
  for (let i = 0; i < 400 && !siguiente; i++) {
    await p.tecla('Tab'); tabs++;
    siguiente = await ev(`document.activeElement.matches('nav.navegacion [rel=next]') ? document.activeElement.getAttribute('href') : null`);
  }
  comprobar('con Tab se llega a «Siguiente» al final del subtema', siguiente === '/unidades/e0-terminal/e0-terminal-archivos-comandos', `${tabs} Tab`);
  await p.tecla('Enter');
  await new Promise((x) => setTimeout(x, 600));
  comprobar('Enter en «Siguiente» abre el subtema siguiente', (await ev('location.pathname')) === '/unidades/e0-terminal/e0-terminal-archivos-comandos');

  // Movimiento reducido
  console.log('\n== movimiento reducido');
  await p.enviar('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await ir(`${real.url}/unidades/e0-terminal`, 390, true);
  r = await ev(`[...document.querySelectorAll('.indice, .indice *, .navegacion, .navegacion *, #como-se-organiza')].every((e) => { const s = getComputedStyle(e); return s.animationName === 'none' && parseFloat(s.transitionDuration) === 0; })`);
  comprobar('con movimiento reducido el índice no anima ni hace transiciones', r === true);
  await p.enviar('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });

  // Copia ficticia: unidad con requisito de otra unidad y por escribir
  console.log('\n== copia ficticia');
  for (const w of [1280, 390]) {
    await ir(`${ficticia.url}/unidades/e0-alfa`, w, false);
    r = await ev(`(() => { const li = document.querySelector('li[data-indice-subtema="e0-alfa-pendiente-dos"]'); return { req: li.querySelector('.requisitos').innerText.replace(/\\s+/g, ' '), n: document.querySelectorAll('ol[data-indice-de] > li').length,
      opc: !!document.querySelector('li[data-indice-subtema="e0-alfa-segundo"] .marca-opcional'), desborde: document.documentElement.scrollWidth > innerWidth }; })()`);
    comprobar(`${w} px (ficticia): el requisito de otra unidad dice su número, su título y «otra unidad»`, /Requiere: 7\. Beta dos \(otra unidad\)/.test(r.req), r.req);
    comprobar(`${w} px (ficticia): 5 subtemas, el opcional marcado y sin desborde`, r.n === 5 && r.opc && !r.desborde);
    await p.captura(`${capturas}/ficticia-alfa-${w}.png`, true);
  }
} finally {
  navegador.cerrar();
  real.cerrar();
  ficticia.cerrar();
}
process.exitCode = resumen() > 0 ? 1 : 0;
