// Menú del celular (M5 parte B). Sitio real compilado.
import path from 'node:path';
import { abrirNavegador, esperar, informe, PERFILES, REPO, servir } from './cdp.mjs';

const repo = REPO;
const capturas = `${repo}/capturas/m5`;
const sitio = await servir(repo, 4343);
const navegador = await abrirNavegador(path.join(PERFILES, 'perfil-m5b'), 9343);
const { comprobar, resumen } = informe();

try {
  console.log(`Navegador: ${navegador.version}`);
  const p = await navegador.pestana();
  const { evaluar, ir: irBase, tecla, clic, captura, tamano, enviar, errores } = p;
  const ir = async (u) => { await irBase('about:blank'); await irBase(u); };
  const PAGINAS = ['/roadmap', '/unidades/e0-terminal/e0-terminal-shell-basico', '/glosario'];

  const estado = () => evaluar(`(() => {
    const q = (s) => document.querySelector(s);
    const vis = (e) => !!e && e.getClientRects().length > 0;
    const a = document.activeElement;
    const b = q('[data-menu-abrir]').getBoundingClientRect();
    return {
      abierto: q('[data-menu]').hasAttribute('data-abierto'),
      expandido: q('[data-menu-abrir]').getAttribute('aria-expanded'),
      boton: vis(q('[data-menu-abrir]')), botonAlto: b.height, botonAncho: b.width,
      panel: vis(q('[data-menu-panel]')), inert: q('#contenido').inert,
      rol: q('[data-menu-panel]').getAttribute('role'),
      foco: a?.dataset?.menuAbrir !== undefined ? 'boton-menu' : a?.dataset?.menuCerrar !== undefined ? 'cerrar' : a?.id || a?.textContent?.trim().slice(0, 20) || a?.tagName,
      focoEnPanel: q('[data-menu-panel]').contains(a),
      barra: q('.lateral').getBoundingClientRect().height,
      desborde: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      scrollBloqueado: getComputedStyle(document.body).overflow,
    };
  })()`);
  const tabs = async (n, atras = false) => { for (let i = 0; i < n; i++) await tecla('Tab', atras ? 8 : 0); };

  for (const [ancho, alto] of [[390, 844], [768, 1024]]) {
    await tamano(ancho, alto);
    for (const pagina of PAGINAS) {
      console.log(`\n== ${ancho} px · ${pagina}`);
      await ir(sitio.url + pagina);
      let e = await estado();
      comprobar('botón "Menú" visible, de al menos 44 px', e.boton && e.botonAlto >= 44 && e.botonAncho >= 44, `${e.botonAncho}x${e.botonAlto}`);
      comprobar('cerrado: aria-expanded=false y el panel no se ve', e.expandido === 'false' && !e.panel && !e.abierto);
      comprobar('la barra de arriba es angosta (≤ 80 px)', e.barra <= 80, `${e.barra}px`);
      comprobar('sin desplazamiento horizontal', e.desborde <= 0, e.desborde);
      if (pagina === '/roadmap') await captura(`${capturas}/menu-cerrado-${ancho}.png`);

      // Abrir con teclado: Tab hasta el botón y Enter.
      let llego = false;
      for (let i = 0; i < 6 && !llego; i++) { await tecla('Tab'); llego = (await estado()).foco === 'boton-menu'; }
      comprobar('se llega al botón "Menú" con Tab (tras "Saltar al contenido")', llego);
      await tecla('Enter');
      e = await estado();
      comprobar('Enter abre el menú: expandido, panel visible, rol de diálogo modal', e.abierto && e.expandido === 'true' && e.panel && e.rol === 'dialog');
      comprobar('el foco pasa a "Cerrar menú"', e.foco === 'cerrar', e.foco);
      comprobar('el contenido queda inerte y no se desplaza', e.inert && e.scrollBloqueado === 'hidden');
      const contenido = await evaluar(`(() => { const p = document.querySelector('[data-menu-panel]'); return {
        enlaces: [...p.querySelectorAll('nav a')].map((a) => a.textContent.trim()),
        avance: !!p.querySelector('.avance-global') && p.querySelector('.avance-global').getClientRects().length > 0,
        exportar: !!p.querySelector('[data-portatil-accion="exportar"]')?.getClientRects().length,
        importar: !!p.querySelector('[data-portatil-accion="importar"]')?.getClientRects().length,
        altos: [...p.querySelectorAll('a, button')].filter((x) => x.getClientRects().length).map((x) => [x.textContent.trim(), Math.round(x.getBoundingClientRect().height)]).filter(([, h]) => h < 44),
        ancho: p.getBoundingClientRect().width,
      }; })()`);
      comprobar('contiene los 4 enlaces principales y, después, los de las etapas (M6)', JSON.stringify(contenido.enlaces.slice(0, 4)) === JSON.stringify(['Roadmap', 'Bibliografía', 'Unidades', 'Glosario']) && contenido.enlaces.slice(4).length === 11 && contenido.enlaces.slice(4).every((x) => /^E[0-9]/.test(x)), contenido.enlaces.join(','));
      comprobar('contiene el avance global y exportar / importar', contenido.avance && contenido.exportar && contenido.importar);
      comprobar('todos los controles del menú miden ≥ 44 px de alto', contenido.altos.length === 0, JSON.stringify(contenido.altos));
      comprobar('el cajón no ocupa toda la pantalla (queda fondo para tocar)', contenido.ancho < ancho, `${contenido.ancho}`);
      if (pagina === '/roadmap') await captura(`${capturas}/menu-abierto-${ancho}.png`);

      // Foco atrapado: 12 Tab hacia adelante y 12 hacia atrás.
      let siempreDentro = true;
      const vistos = new Set();
      for (let i = 0; i < 14; i++) { await tecla('Tab'); const x = await estado(); siempreDentro &&= x.focoEnPanel; vistos.add(x.foco); }
      comprobar('Tab 14 veces: el foco nunca sale del panel', siempreDentro, [...vistos].join(' | '));
      siempreDentro = true;
      for (let i = 0; i < 14; i++) { await tecla('Tab', 8); const x = await estado(); siempreDentro &&= x.focoEnPanel; }
      comprobar('Mayús+Tab 14 veces: el foco nunca sale del panel', siempreDentro);

      // Esc cierra y devuelve el foco.
      await tecla('Escape');
      e = await estado();
      comprobar('Esc cierra el menú y devuelve el foco al botón "Menú"', !e.abierto && e.expandido === 'false' && e.foco === 'boton-menu' && !e.inert && e.scrollBloqueado !== 'hidden', JSON.stringify(e));

      // Botón "Cerrar menú" con clic.
      await clic('[data-menu-abrir]');
      comprobar('clic en "Menú" abre', (await estado()).abierto);
      await clic('[data-menu-cerrar]');
      e = await estado();
      comprobar('"Cerrar menú" cierra y devuelve el foco', !e.abierto && e.foco === 'boton-menu');

      // Clic en el fondo.
      await clic('[data-menu-abrir]');
      for (const t of ['mousePressed', 'mouseReleased']) await enviar('Input.dispatchMouseEvent', { type: t, x: ancho - 8, y: alto / 2, button: 'left', clickCount: 1 });
      await esperar(300);
      e = await estado();
      comprobar('tocar el fondo cierra el menú', !e.abierto && e.foco === 'boton-menu', JSON.stringify(e));

      // Esc con el diálogo de importar abierto: cierra solo el diálogo.
      await clic('[data-menu-abrir]');
      await evaluar(`document.querySelector('[data-portatil-dialogo]').showModal()`);
      await tecla('Escape');
      const d = await evaluar(`({ dialogo: document.querySelector('[data-portatil-dialogo]').open, menu: document.querySelector('[data-menu]').hasAttribute('data-abierto') })`);
      comprobar('Esc con el diálogo de importar abierto lo cierra y deja el menú abierto', !d.dialogo && d.menu, JSON.stringify(d));
      await tecla('Escape');
      comprobar('otro Esc cierra el menú', !(await estado()).abierto);
    }

    console.log(`\n== ${ancho} px · elegir un enlace`);
    await ir(`${sitio.url}/roadmap`);
    await clic('[data-menu-abrir]');
    await evaluar(`document.querySelector('[data-menu-panel] a[href="/glosario"]').scrollIntoView()`);
    const cargada = p.evento ? p.evento('Page.loadEventFired') : null;
    await clic('[data-menu-panel] a[href="/glosario"]');
    await esperar(1000);
    const url = await evaluar('location.pathname');
    const e2 = await estado();
    comprobar('elegir "Glosario" navega y la página nueva arranca con el menú cerrado', url === '/glosario' && !e2.abierto && !e2.inert, `${url}`);
    comprobar('en la página nueva "Glosario" figura como actual', await evaluar(`document.querySelector('[data-menu-panel] a[aria-current="page"]')?.textContent.trim() === 'Glosario'`));
  }

  console.log('\n== Se ensancha la ventana con el menú abierto');
  await tamano(390, 844);
  await ir(`${sitio.url}/roadmap`);
  await clic('[data-menu-abrir]');
  await tamano(1280, 800);
  await esperar(300);
  let e = await estado();
  comprobar('vuelve la barra fija: sin botón, panel visible, contenido no inerte', !e.abierto && !e.boton && e.panel && !e.inert && e.scrollBloqueado !== 'hidden', JSON.stringify(e));

  console.log('\n== 1280 px: sin cambios');
  await ir(`${sitio.url}/roadmap`);
  e = await estado();
  const lat = await evaluar(`(() => { const l = document.querySelector('.lateral'); const r = l.getBoundingClientRect(); return { ancho: r.width, alto: r.height, sticky: getComputedStyle(l).position, vis: [...l.querySelectorAll('.avance-global, [data-portatil-accion]:not([hidden])')].every((x) => x.getClientRects().length), cerrar: document.querySelector('[data-menu-cerrar]').getClientRects().length }; })()`);
  comprobar('barra lateral de 208 px, pegajosa, con avance y botones; sin "Menú" ni "Cerrar menú"', lat.ancho === 208 && lat.sticky === 'sticky' && lat.vis && !e.boton && lat.cerrar === 0, JSON.stringify(lat));
  await captura(`${capturas}/menu-1280.png`);
  let tabsVistos = [];
  for (let i = 0; i < 9; i++) { await tecla('Tab'); tabsVistos.push((await estado()).foco); }
  comprobar('orden de Tab en escritorio: saltar, 4 enlaces, índice de etapas, cómo se organiza, exportar, importar (M6)', tabsVistos.slice(0, 9).join('|') === 'Saltar al contenido|Roadmap|Bibliografía|Unidades|Glosario|Índice de etapas|¿Cómo se organiza?|Exportar progreso|Importar progreso', tabsVistos.join('|'));

  console.log('\n== Sin JavaScript a 390 px');
  await tamano(390, 844);
  await enviar('Emulation.setScriptExecutionDisabled', { value: true });
  await ir(`${sitio.url}/roadmap`);
  await enviar('Emulation.setScriptExecutionDisabled', { value: false });
  // La página se leyó sin scripts; se inspecciona con JS reactivado sin recargar.
  const sj = await evaluar(`(() => { const l = document.querySelector('.lateral'); return {
    js: document.documentElement.classList.contains('js'),
    enlaces: [...l.querySelectorAll('nav a')].filter((a) => a.getClientRects().length).map((a) => a.textContent.trim()),
    boton: document.querySelector('[data-menu-abrir]').getClientRects().length,
    cerrar: document.querySelector('[data-menu-cerrar]').getClientRects().length,
    portatil: document.querySelector('[data-portatil]').getClientRects().length,
    panel: document.querySelector('[data-menu-panel]').getClientRects().length > 0,
    primero: l.compareDocumentPosition(document.querySelector('#contenido')) & Node.DOCUMENT_POSITION_FOLLOWING ? 'antes del contenido' : 'después',
    alto: l.getBoundingClientRect().height,
    desborde: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  }; })()`);
  comprobar('sin JS: los 4 enlaces principales (y los de las etapas, M6) se ven como lista al principio, antes del contenido', sj.enlaces.length === 15 && sj.enlaces.slice(0, 4).join() === 'Roadmap,Bibliografía,Unidades,Glosario' && sj.primero === 'antes del contenido' && sj.panel, JSON.stringify(sj));
  comprobar('sin JS: no hay botón "Menú", ni "Cerrar menú", ni exportar/importar', sj.boton === 0 && sj.cerrar === 0 && sj.portatil === 0 && !sj.js);
  comprobar('sin JS: sin desplazamiento horizontal', sj.desborde <= 0, sj.desborde);
  await captura(`${capturas}/menu-sin-js-390.png`);

  console.log('\n== prefers-reduced-motion');
  await enviar('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await ir(`${sitio.url}/roadmap`);
  await clic('[data-menu-abrir]');
  const anim = await evaluar(`getComputedStyle(document.querySelector('[data-menu-panel]')).animationName`);
  comprobar('con movimiento reducido el cajón aparece sin animación', anim === 'none', anim);
  await enviar('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });
  await ir(`${sitio.url}/roadmap`);
  await clic('[data-menu-abrir]');
  const anim2 = await evaluar(`getComputedStyle(document.querySelector('[data-menu-panel]')).animationName`);
  comprobar('sin la preferencia, sí anima (control)', anim2 === 'entra-el-menu', anim2);

  comprobar('sin errores de consola ni de red', errores.length === 0, errores.join(' | '));
} catch (e) {
  console.log('EXCEPCIÓN', e.stack);
  process.exitCode = 1;
} finally {
  const fallas = resumen();
  navegador.cerrar();
  sitio.cerrar();
  process.exit(fallas || process.exitCode ? 1 : 0);
}
