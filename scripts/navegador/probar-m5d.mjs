// M5 parte D: Esc en el visor, cuestionario con teclado, encabezados dinámicos, zoom 200 % y movimiento reducido.
import path from 'node:path';
import { abrirNavegador, esperar, informe, PERFILES, REPO, servir } from './cdp.mjs';

const sitio = await servir(REPO, 4348);
const nav = await abrirNavegador(path.join(PERFILES, 'perfil-d4'), 9348);
const { comprobar, resumen } = informe();
const capturas = `${REPO}/capturas/m5`;
const SUBTEMA = `${sitio.url}/unidades/e0-terminal/e0-terminal-shell-basico`;
const QUIZ = `${sitio.url}/unidades/e0-terminal/cuestionario`;
const titulo = (t) => console.log(`\n== ${t}`);

const SONDA = `window.__reg = []; addEventListener('keydown', (e) => window.__reg.push('keydown ' + e.key), true);
  document.addEventListener('fullscreenchange', () => window.__reg.push('fullscreenchange'));`;

try {
  console.log(`Navegador: ${nav.version}`);

  /* ---------- D2 ---------- */
  async function visor(nombre, { forzarCapa, salidaExterna = false }) {
    titulo(`D2 · ${nombre}`);
    const p = await nav.pestana();
    await p.enviar('Page.addScriptToEvaluateOnNewDocument', { source: (forzarCapa ? `Object.defineProperty(document, 'fullscreenEnabled', { value: false });` : '') + SONDA });
    await p.ir(SUBTEMA);
    const e = () => p.evaluar(`(() => ({ fs: document.fullscreenElement !== null, max: document.querySelector('[data-visor]').classList.contains('visor-maximizado'), def: document.querySelector('.definicion:popover-open')?.id ?? null, foco: document.activeElement?.className?.split(' ')[0] || document.activeElement?.tagName }))()`);
    await p.clic('[data-visor-accion="maximizar"]');
    await esperar(400);
    for (let i = 0; i < 30 && !(await p.evaluar(`[...document.querySelectorAll('[data-diapositiva]')].some((s) => s.getClientRects().length && s.querySelector('button.termino'))`)); i++) await p.tecla('ArrowRight');
    await p.clic('[data-diapositiva]:not([hidden]) button.termino, .present button.termino');
    await esperar(300);
    let s = await e();
    comprobar('maximizado y con una definición abierta', s.max && s.def !== null && s.fs === !forzarCapa, JSON.stringify(s));
    if (salidaExterna) {
      await p.evaluar(`document.exitFullscreen()`);
      await esperar(600);
      s = await e();
      comprobar('el navegador sale por su cuenta: queda todo cerrado (visor normal, sin definición abierta)', !s.max && !s.fs && s.def === null, JSON.stringify(s));
      comprobar('el foco vuelve a "Maximizar"', s.foco === 'secundario' || (await p.evaluar(`document.activeElement.dataset.visorAccion`)) === 'maximizar');
      return;
    }
    await p.tecla('Escape');
    await esperar(400);
    s = await e();
    comprobar('1.er Esc: cierra solo la definición; sigue maximizado', s.def === null && s.max && s.fs === !forzarCapa, JSON.stringify(s));
    comprobar('el foco vuelve al término', s.foco === 'termino', s.foco);
    await p.tecla('Escape');
    await esperar(600);
    s = await e();
    comprobar('2.º Esc: sale de pantalla completa', !s.max && !s.fs, JSON.stringify(s));
    comprobar('el foco vuelve a "Maximizar"', (await p.evaluar(`document.activeElement.dataset.visorAccion`)) === 'maximizar');
    // Una sola definición abierta y el botón "Salir": también deja todo cerrado.
    await p.clic('[data-visor-accion="maximizar"]');
    await esperar(400);
    await p.clic('[data-diapositiva]:not([hidden]) button.termino, .present button.termino').catch(() => {});
    await p.clic('[data-visor-accion="salir"]');
    await esperar(600);
    s = await e();
    comprobar('con una definición abierta, el botón "Salir de pantalla completa" deja todo cerrado', !s.max && !s.fs && s.def === null, JSON.stringify(s));
  }
  await visor('capa propia (sin Fullscreen API)', { forzarCapa: true });
  await visor('Fullscreen API del navegador', { forzarCapa: false });
  await visor('salida del navegador por su cuenta con la definición abierta', { forzarCapa: false, salidaExterna: true });

  /* ---------- D3: cuestionario solo con teclado ---------- */
  titulo('D3 · cuestionario real solo con teclado');
  {
    const p = await nav.pestana();
    await p.tamano(1280, 900);
    await p.ir(QUIZ);
    await p.empezar();
    const foco = () => p.evaluar(`(() => { const a = document.activeElement; return { tag: a.tagName.toLowerCase(), tipo: a.type || '', texto: (a.textContent || '').trim().slice(0, 30), data: Object.keys(a.dataset).join(','), enHeading: /^H[1-6]$/.test(a.tagName) }; })()`);
    const hacerTab = async (hasta) => { for (let i = 0; i < 40; i++) { await p.tecla('Tab'); if (await p.evaluar(`document.activeElement.matches(${JSON.stringify(hasta)})`)) return true; } return false; };
    await p.evaluar(`document.activeElement.blur()`);
    const { n } = await p.evaluar(`({ n: JSON.parse(document.querySelector('[data-datos]').textContent).preguntas.length })`);
    for (let q = 1; q <= n; q++) {
      comprobar(`pregunta ${q}: Tab llega a las opciones`, await hacerTab('[data-opciones] input'));
      await p.tecla('ArrowDown');
      comprobar(`pregunta ${q}: las flechas eligen una opción`, await p.evaluar(`document.querySelector('[data-opciones] input:checked') !== null`));
      comprobar(`pregunta ${q}: Tab llega a "Confirmar respuesta"`, await hacerTab('[data-confirmar]'));
      await p.tecla('Enter');
      await esperar(200);
      const f = await foco();
      comprobar(`pregunta ${q}: tras confirmar el foco está en el botón para seguir`, f.data.includes('continuar'), JSON.stringify(f));
      comprobar(`pregunta ${q}: se anunció la corrección`, await p.evaluar(`document.querySelector('[data-anuncio]').textContent.trim().length > 10`));
      await p.tecla('Enter');
      await esperar(200);
    }
    const r = await foco();
    comprobar('al terminar el foco está en el título del resultado', r.enHeading || r.data.includes('resultado'), JSON.stringify(r));
    comprobar('el resultado dice cuántos aciertos', await p.evaluar(`/de \\d+ aciertos|\\d+ de \\d+/.test(document.querySelector('[data-puntaje]').textContent)`));
    comprobar('Tab llega a "Repetir"', await hacerTab('[data-repetir]'));
    const heads = await p.evaluar(`[...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter((h) => h.getClientRects().length && !h.closest('dialog')).map((h) => Number(h.tagName[1]))`);
    comprobar('encabezados visibles en el resultado: un h1 y sin saltos', heads.filter((x) => x === 1).length === 1 && heads.every((x, i) => i === 0 || x - heads[i - 1] <= 1), heads.join(','));
    await p.tecla('Enter');
    await esperar(300);
    comprobar('Enter en "Repetir" vuelve a la primera pregunta', await p.evaluar(`!document.querySelector('[data-vista="pregunta"]').hidden`));
  }

  /* ---------- D4: encabezados y regiones en estados dinámicos ---------- */
  titulo('D4 · encabezados visibles en estados dinámicos');
  {
    const p = await nav.pestana();
    await p.tamano(1280, 900);
    const estructura = (p) => p.evaluar(`(() => {
      const hs = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter((h) => h.getClientRects().length && !h.closest('dialog'));
      const niveles = hs.map((h) => Number(h.tagName[1]));
      return { h1: niveles.filter((n) => n === 1).length, saltos: niveles.filter((n, i) => i > 0 && n - niveles[i - 1] > 1).length, lista: niveles.join('') };
    })()`);
    for (const [nombre, url, preparar] of [
      ['subtema con la explicación ampliada abierta', SUBTEMA, `document.querySelector('[data-visor-accion="explicacion"]').click()`],
      ['glosario filtrado', `${sitio.url}/glosario`, `(() => { const i = document.getElementById('buscar-termino'); i.value = 'comando'; i.dispatchEvent(new Event('input')); })()`],
      ['unidad con el historial desplegado', `${sitio.url}/unidades/e0-terminal`, `document.querySelectorAll('details').forEach((d) => (d.open = true))`],
      ['bibliografía con una ficha abierta', `${sitio.url}/bibliografia?recurso=the-missing-semester`, `null`],
    ]) {
      await p.ir(url);
      await p.evaluar(preparar);
      await esperar(200);
      const s = await estructura(p);
      comprobar(`${nombre}: un h1 y sin saltos`, s.h1 === 1 && s.saltos === 0, s.lista);
    }
    // Dialogo de importar abierto: tiene nombre y descripción.
    await p.ir(`${sitio.url}/roadmap`);
    await p.evaluar(`document.querySelector('[data-portatil-dialogo]').showModal()`);
    const d = await p.evaluar(`(() => { const x = document.querySelector('[data-portatil-dialogo]'); const nombre = document.getElementById(x.getAttribute('aria-labelledby')); return { modal: x.matches(':modal'), nombre: nombre?.tagName, desc: !!document.getElementById(x.getAttribute('aria-describedby')) }; })()`);
    comprobar('el diálogo de progreso es modal, con título y descripción', d.modal && d.nombre === 'H2' && d.desc, JSON.stringify(d));
    // Regiones del roadmap y del subtema (nombre accesible de cada punto de referencia).
    for (const [nombre, url] of [['roadmap', `${sitio.url}/roadmap`], ['subtema', SUBTEMA], ['glosario', `${sitio.url}/glosario`], ['cuestionario', QUIZ]]) {
      await p.ir(url);
      const r = await p.evaluar(`(() => {
        const nombreDe = (e) => e.getAttribute('aria-label') || (e.getAttribute('aria-labelledby') ? document.getElementById(e.getAttribute('aria-labelledby').split(' ')[0])?.textContent.trim() : '') || '';
        const puntos = [...document.querySelectorAll('header, nav, main, aside, [role=search], section[aria-labelledby], section[aria-label], [role=region]')].filter((e) => e.getClientRects().length);
        return puntos.map((e) => e.tagName.toLowerCase() + (e.getAttribute('role') ? '[' + e.getAttribute('role') + ']' : '') + ':' + nombreDe(e));
      })()`);
      const sinNombreObligatorio = r.filter((x) => /^(nav|aside|section|\[role|form)/.test(x) && x.endsWith(':'));
      comprobar(`${nombre}: regiones con nombre`, sinNombreObligatorio.length === 0, r.join(' | '));
    }
  }

  /* ---------- D5: zoom 200 % ---------- */
  titulo('D5 · zoom del navegador al 200 % (ventana de 1280 × 800 → 640 × 400 CSS px) y texto al 200 %');
  async function d5(navX, filtro) {
    const p = await navX.pestana();
    const desborde = () => p.evaluar(`document.documentElement.scrollWidth - document.documentElement.clientWidth`);
    const recortes = () => p.evaluar(`(() => [...document.querySelectorAll('a, button, label, h1, h2, h3, p, li, summary, th, td')].filter((e) => e.getClientRects().length && !e.closest('[hidden], template, .solo-lectores')).filter((e) => { const c = getComputedStyle(e); return (c.overflowX === 'hidden' || c.textOverflow === 'ellipsis') && e.scrollWidth > e.clientWidth + 1; }).map((e) => e.tagName + ':' + e.textContent.trim().slice(0, 25)))()`);
    const PAGINAS = [['roadmap', '/roadmap'], ['etapa e0', '/etapas/e0'], ['unidades', '/unidades'], ['unidad', '/unidades/e0-terminal'], ['subtema', '/unidades/e0-terminal/e0-terminal-shell-basico'], ['cuestionario', '/unidades/e0-terminal/cuestionario'], ['glosario', '/glosario'], ['bibliografía', '/bibliografia']];
    for (const [modo, aplicar] of [
      ['zoom 200 %', async () => { await p.enviar('Emulation.setDeviceMetricsOverride', { width: 640, height: 400, deviceScaleFactor: 2, mobile: false }); }],
      ['texto 200 % (1280 px)', async () => { await p.enviar('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false }); }],
      ['zoom 400 % (320 px, reflujo)', async () => { await p.enviar('Emulation.setDeviceMetricsOverride', { width: 320, height: 256, deviceScaleFactor: 4, mobile: false }); }],
    ].filter(([m]) => filtro(m))) {
      await aplicar();
      for (const [nombre, ruta] of PAGINAS) {
        await p.ir(sitio.url + ruta);
          await esperar(150);
        const d = await desborde();
        const rec = await recortes();
        comprobar(`${modo} · ${nombre}: sin desplazamiento horizontal ni texto recortado`, d <= 0 && rec.length === 0, `desborde ${d} ${rec.join('; ')}`);
      }
      // Funciones a este tamaño.
      await p.ir(`${sitio.url}/roadmap`);
      const menuVisible = await p.evaluar(`document.querySelector('[data-menu-abrir]').getClientRects().length > 0`);
      if (menuVisible) {
        await p.clic('[data-menu-abrir]');
        const alcanza = await p.evaluar(`(() => { const pan = document.querySelector('[data-menu-panel]'); const b = pan.querySelector('[data-portatil-accion="importar"]'); b.scrollIntoView(); const r = b.getBoundingClientRect(); return { importar: r.bottom <= innerHeight + 1 && r.top >= 0, scroll: pan.scrollHeight > pan.clientHeight, cierra: !!pan.querySelector('[data-menu-cerrar]') }; })()`);
        comprobar(`${modo}: el menú se abre y se alcanza "Importar progreso" (el panel se desplaza si no entra)`, alcanza.importar, JSON.stringify(alcanza));
        await p.tecla('Escape');
      } else comprobar(`${modo}: a este ancho la barra lateral sigue fija y se ve completa`, await p.evaluar(`(() => { const l = document.querySelector('.lateral'); return l.scrollHeight <= l.clientHeight + 1 || getComputedStyle(l).overflowY === 'auto'; })()`));
      await p.ir(`${sitio.url}/glosario`);
      await p.evaluar(`(() => { const i = document.getElementById('buscar-termino'); i.focus(); })()`);
      await p.enviar('Input.insertText', { text: 'comando' });
      await esperar(200);
      comprobar(`${modo}: el buscador del glosario filtra`, await p.evaluar(`document.querySelector('[data-cantidad]').textContent.includes('coincid')`));
      await p.ir(SUBTEMA);
      const antes = await p.evaluar(`Number(document.querySelector('[data-visor-controles] [data-visor-contador]').textContent.trim().split(' ')[0])`);
      await p.clic('[data-visor-accion="siguiente"]');
      const despues = await p.evaluar(`Number(document.querySelector('[data-visor-controles] [data-visor-contador]').textContent.trim().split(' ')[0])`);
      comprobar(`${modo}: el visor avanza de diapositiva`, despues === antes + 1, `${antes} -> ${despues}`);
      await p.clic('[data-visor-accion="maximizar"]');
      await esperar(300);
      const max = await p.evaluar(`(() => { const s = document.querySelector('[data-visor-accion="salir"]'); const r = s.getBoundingClientRect(); return { salir: r.top >= 0 && r.bottom <= innerHeight && r.right <= innerWidth + 1, desborde: document.documentElement.scrollWidth - document.documentElement.clientWidth }; })()`);
      comprobar(`${modo}: maximizado se ve y se alcanza "Salir de pantalla completa"`, max.salir && max.desborde <= 0, JSON.stringify(max));
      if (modo === 'zoom 200 %') await p.captura(`${capturas}/visor-zoom200.png`);
      await p.tecla('Escape');
      await esperar(300);
    }
    await p.enviar('Emulation.setDeviceMetricsOverride', { width: 640, height: 400, deviceScaleFactor: 2, mobile: false });
    await p.ir(`${sitio.url}/roadmap`);
    await p.captura(`${capturas}/zoom200-roadmap.png`);
    await p.ir(`${sitio.url}/glosario`);
    await p.captura(`${capturas}/zoom200-glosario.png`);
  }

  await d5(nav, (m) => !m.startsWith('texto'));
  {
    // Tamaño de letra del navegador al 200 % (32 px en vez de 16 px): cambia también las medidas en rem de las consultas de ancho.
    const grande = await abrirNavegador(path.join(PERFILES, 'perfil-d4-fuente'), 9350, { webkit: { webprefs: { default_font_size: 32, default_fixed_font_size: 26 } } });
    try {
      const q = await grande.pestana();
      await q.ir(sitio.url + '/roadmap');
      comprobar('el navegador de prueba usa letra de 32 px (200 %)', (await q.evaluar('getComputedStyle(document.documentElement).fontSize')) === '32px');
      await d5(grande, (m) => m.startsWith('texto'));
    } finally {
      grande.cerrar();
    }
  }

  /* ---------- D5: movimiento reducido ---------- */
  titulo('D5 · prefers-reduced-motion: reduce');
  {
    const p = await nav.pestana();
    await p.tamano(390, 844);
    await p.enviar('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    let sinMovimiento = true;
    const detalles = [];
    for (const ruta of ['/roadmap', '/glosario', '/unidades/e0-terminal/e0-terminal-shell-basico', '/unidades/e0-terminal/cuestionario', '/bibliografia']) {
      await p.ir(sitio.url + ruta);
      await p.evaluar(`document.querySelector('[data-menu-abrir]')?.click()`);
      const r = await p.evaluar(`(() => { const mal = []; for (const e of document.querySelectorAll('*')) { const c = getComputedStyle(e); const dur = (v) => v.split(',').some((x) => parseFloat(x) > 0.001 * (x.includes('ms') ? 1 : 1000) ); if (c.animationName !== 'none' && parseFloat(c.animationDuration) > 0.001 * (c.animationDuration.includes('ms') ? 1 : 1)) mal.push('animación ' + e.tagName + '.' + e.className); if (c.scrollBehavior === 'smooth') mal.push('scroll suave ' + e.tagName); if (c.transitionDuration.split(',').some((x) => (x.includes('ms') ? parseFloat(x) : parseFloat(x) * 1000) > 1)) mal.push('transición ' + e.tagName + '.' + e.className); } return mal; })()`);
      if (r.length) { sinMovimiento = false; detalles.push(`${ruta}: ${[...new Set(r)].join(', ')}`); }
    }
    comprobar('con la preferencia, ningún elemento anima, hace transición ni desplaza suave (menú abierto incluido)', sinMovimiento, detalles.join(' | '));
    await p.enviar('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });
    await p.ir(`${sitio.url}/roadmap`);
    await p.clic('[data-menu-abrir]');
    comprobar('sin la preferencia el cajón sí anima (control de que la prueba detecta movimiento)', await p.evaluar(`getComputedStyle(document.querySelector('[data-menu-panel]')).animationName === 'entra-el-menu'`));
  }
} catch (e) {
  console.log('EXCEPCIÓN', e.stack);
  process.exitCode = 1;
} finally {
  const fallas = resumen();
  nav.cerrar();
  sitio.cerrar();
  process.exit(fallas || process.exitCode ? 1 : 0);
}
