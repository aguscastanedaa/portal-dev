// Prueba del visor en Edge sin ventana, sobre la copia ficticia ya compilada.
// Uso: node probar-m3.mjs <copia> <carpeta de capturas>
import path from 'node:path';
import { abrirNavegador, esperar, informe, PERFILES, REPO, servir } from './cdp.mjs';

const [copia, capturas] = process.argv.slice(2);
const sitio = await servir(copia, 4331);
const navegador = await abrirNavegador(path.join(PERFILES, 'perfil-m3'), 9334);
const { comprobar, resumen } = informe();
const RUTA = `${sitio.url}/unidades/e0-alfa/e0-alfa-visor`;
const OTRA = `${sitio.url}/unidades/e0-alfa/e0-alfa-primero`;
const SUBTEMA = 'e0-alfa-visor';
const N = 14;
const CLAVE = 'formacion.progreso.v1';
const titulo = (t) => console.log(`\n== ${t}`);
const errores = [];
const pedidos = [];

/** Funciones que se evalúan dentro de la página. */
const AYUDAS = `window.__v = (() => {
  const q = (s) => document.querySelector(s);
  const todos = (s) => [...document.querySelectorAll(s)];
  const seVe = (e) => !!e && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden';
  const accion = (a) => q('[data-visor-accion="' + a + '"]');
  const visibles = () => todos('[data-diapositiva]').filter(seVe).map((e) => Number(e.dataset.diapositiva));
  const contador = () => q('[data-visor-controles] [data-visor-contador]').textContent;
  const foco = () => { const e = document.activeElement; if (!e || e === document.body) return 'body';
    return (e.dataset.visorAccion || e.getAttribute('popovertarget') || (e.matches('pre') ? 'pre' : '') || (e.hasAttribute('data-visor-escenario') ? 'escenario' : '') || e.value || e.textContent.trim().slice(0, 30) || e.tagName); };
  const guardado = () => { try { return JSON.parse(localStorage.getItem('${CLAVE}')); } catch { return localStorage.getItem('${CLAVE}'); } };
  const rect = (e) => { const r = e.getBoundingClientRect(); return { top: r.top, bottom: r.bottom, left: r.left, right: r.right, w: r.width, h: r.height }; };
  const abierta = () => q('.definicion:popover-open');
  const notasVisibles = () => todos('[data-nota]').filter(seVe).map((e) => Number(e.dataset.nota));
  return { q, todos, seVe, accion, visibles, contador, foco, guardado, rect, abierta, notasVisibles };
})();`;

async function pestana({ ancho = 1280, alto = 800, antes } = {}) {
  const p = await navegador.pestana();
  await p.tamano(ancho, alto);
  await p.enviar('Page.addScriptToEvaluateOnNewDocument', { source: AYUDAS });
  if (antes) await p.enviar('Page.addScriptToEvaluateOnNewDocument', { source: antes });
  return p;
}
const cerrarDatos = (p) => { errores.push(...p.errores.splice(0)); pedidos.push(...p.pedidos.splice(0)); };
const v = (p, expresion) => p.evaluar(expresion);
const boton = (a) => `[data-visor-accion="${a}"]`;
const limpiar = async (p) => { await v(p, 'localStorage.clear(); sessionStorage.clear()'); await p.recargar(); };

try {
  console.log(navegador.version);
  const p = await pestana();
  await p.ir(RUTA);
  await limpiar(p);

  titulo('Arranque');
  comprobar('se ve una sola diapositiva, la primera', await v(p, "JSON.stringify(__v.visibles())") === '[1]');
  comprobar('contador "1 de 14"', await v(p, '__v.contador()') === `1 de ${N}`);
  comprobar('Anterior marcado como no disponible', await v(p, "__v.accion('anterior').getAttribute('aria-disabled')") === 'true');
  comprobar('explicación cerrada por defecto', await v(p, "__v.accion('explicacion').getAttribute('aria-expanded') === 'false' && !__v.seVe(__v.q('[data-visor-explicacion]'))"));
  comprobar('reveal.js no deja role="application"', await v(p, "!document.querySelector('[role=application]')"));
  comprobar('el anuncio propio de reveal.js está apagado', await v(p, "(() => { const e = __v.q('.reveal .aria-status'); return e.getAttribute('aria-live') === 'off' && e.getAttribute('aria-hidden') === 'true'; })()"));
  comprobar('no se ve nada de reveal.js fuera de las diapositivas', await v(p, "__v.todos('.reveal > :not(.slides)').every((e) => !__v.seVe(e))"), await v(p, "__v.todos('.reveal > :not(.slides)').map((e) => e.className).join(' | ')"));
  comprobar('al cargar, el foco no se mueve y la página queda arriba', await v(p, "document.activeElement === document.body && scrollY === 0"));
  comprobar('las diapositivas ocultas son inertes', await v(p, "__v.todos('[data-diapositiva]').filter((e) => !e.inert).length === 1"));
  comprobar('ya no figura "Vista provisoria"', await v(p, "!document.body.textContent.includes('Vista provisoria')"));
  comprobar('abrir no guarda nada', await v(p, `localStorage.getItem('${CLAVE}') === null`));
  comprobar('la ayuda de atajos se ve', await v(p, "__v.seVe(__v.q('.visor-ayuda')) && __v.q('.visor-ayuda').textContent.includes('Esc')"));
  comprobar('el aviso de falla está oculto', await v(p, "!__v.seVe(__v.q('[data-visor-fallo]'))"));
  await p.captura(`${capturas}/m3-subtema-1280x800.png`);

  titulo('Botones');
  await p.clic(boton('siguiente'));
  comprobar('Siguiente pasa a la 2', await v(p, '__v.contador()') === `2 de ${N}` && await v(p, 'JSON.stringify(__v.visibles())') === '[2]');
  comprobar('anuncio para lector de pantalla', await v(p, "__v.q('[data-visor-anuncio]').textContent") === `Diapositiva 2 de ${N}: Términos en el texto`, await v(p, "__v.q('[data-visor-anuncio]').textContent"));
  comprobar('región de anuncio educada', await v(p, "__v.q('[data-visor-anuncio]').getAttribute('aria-live')") === 'polite');
  const ancho = await v(p, "__v.q('[data-visor-barra]').getBoundingClientRect().width / __v.q('[data-visor-barra]').parentElement.getBoundingClientRect().width");
  comprobar('barra de progreso en 2/14', Math.abs(ancho - 2 / N) < 0.02, ancho.toFixed(3));
  await p.clic(boton('anterior'));
  comprobar('Anterior vuelve a la 1', await v(p, '__v.contador()') === `1 de ${N}`);
  await p.clic(boton('anterior'));
  comprobar('Anterior en la primera no hace nada', await v(p, '__v.contador()') === `1 de ${N}`);
  for (let i = 0; i < N + 2; i++) await v(p, "__v.accion('siguiente').click()");
  await p.clic(boton('siguiente'));
  comprobar('en la última se queda en 14 de 14', await v(p, '__v.contador()') === `${N} de ${N}`);
  comprobar('Siguiente no disponible en la última, y conserva el foco', await v(p, "__v.accion('siguiente').getAttribute('aria-disabled') === 'true' && __v.foco() === 'siguiente'"), await v(p, '__v.foco()'));
  comprobar('la dirección no cambia al navegar', await v(p, 'location.href') === RUTA, await v(p, 'location.href'));

  titulo('Teclado');
  await limpiar(p);
  await p.tecla('ArrowRight');
  await p.tecla('ArrowRight');
  comprobar('→ avanza (foco en la página)', await v(p, '__v.contador()') === `3 de ${N}`);
  await p.tecla('ArrowLeft');
  comprobar('← retrocede', await v(p, '__v.contador()') === `2 de ${N}`);
  await v(p, "__v.accion('siguiente').focus()");
  await p.tecla('ArrowRight');
  comprobar('→ también con el foco en un botón', await v(p, '__v.contador()') === `3 de ${N}`);
  await p.tecla('Enter');
  comprobar('Enter en Siguiente avanza una sola', await v(p, '__v.contador()') === `4 de ${N}`);
  await p.tecla(' ');
  comprobar('Espacio en Siguiente avanza una sola', await v(p, '__v.contador()') === `5 de ${N}`);
  await p.tecla('ArrowRight', 2);
  await p.tecla('ArrowRight', 8);
  comprobar('Ctrl+→ y Shift+→ no cambian de diapositiva', await v(p, '__v.contador()') === `5 de ${N}`);
  await v(p, "__v.q('[data-selector-subtema] input[value=\"en-estudio\"]').focus()");
  await p.tecla('ArrowRight');
  comprobar('con el foco en una opción, → cambia la opción y no la diapositiva', await v(p, '__v.contador()') === `5 de ${N}` && await v(p, "document.activeElement.value") === 'completado');
  await p.tecla('n');
  comprobar('con el foco en una opción, N no actúa', await v(p, "__v.accion('explicacion').getAttribute('aria-expanded')") === 'false');
  await v(p, "(() => { const i = document.createElement('input'); i.type = 'text'; i.id = 'campo-de-prueba'; document.querySelector('main').prepend(i); i.focus(); })()");
  await p.tecla('ArrowRight');
  await p.tecla('n');
  comprobar('en un campo de texto no actúan → ni N, y N se escribe', await v(p, `__v.contador() === '5 de ${N}' && __v.accion('explicacion').getAttribute('aria-expanded') === 'false' && __v.q('#campo-de-prueba').value === 'n'`));
  await p.recargar();

  titulo('Bloque de código y desplazamiento');
  for (let i = 0; i < N; i++) await v(p, "__v.accion('anterior').click()");
  await v(p, "__v.accion('siguiente').click(); __v.accion('siguiente').click()");
  await p.tamano(1280, 800);
  const bloque = "__v.q('[data-diapositiva=\"3\"] pre')";
  comprobar('el bloque largo no corta líneas y se desplaza', await v(p, `(() => { const e = ${bloque}; return e.scrollWidth > e.clientWidth && getComputedStyle(e).whiteSpace === 'pre'; })()`));
  comprobar('letra monoespaciada', /mono|consolas|cascadia/i.test(await v(p, `getComputedStyle(${bloque}).fontFamily`)));
  comprobar('el texto se puede seleccionar', await v(p, `(() => { const s = getSelection(); s.selectAllChildren(${bloque}); const ok = s.toString().includes('comando-ficticio --paso 16') && getComputedStyle(${bloque}).userSelect !== 'none'; s.removeAllRanges(); return ok; })()`));
  await v(p, `${bloque}.focus()`);
  await p.tecla('ArrowRight');
  await esperar(500);
  comprobar('con el foco en el bloque, → lo desplaza y no cambia de diapositiva', await v(p, `__v.contador() === '3 de ${N}' && ${bloque}.scrollLeft > 0`), await v(p, `${bloque}.scrollLeft`));
  await p.tecla('n');
  comprobar('con el foco en el bloque, N sigue funcionando', await v(p, "__v.accion('explicacion').getAttribute('aria-expanded')") === 'true');
  await p.tecla('n');
  await v(p, "__v.accion('siguiente').click()");
  comprobar('rótulos "Comandos", "Salida" y "Terminal"', await v(p, "[...__v.q('[data-diapositiva=\"4\"]').querySelectorAll('figcaption')].map((e) => e.textContent).join('|')") === 'Comandos|Salida|Terminal: comandos y salida');
  comprobar('las líneas con aviso del shell se distinguen', await v(p, "(() => { const l = __v.todos('[data-diapositiva=\"4\"] .linea-comando'); const c = l[0].parentElement; return l.length === 2 && getComputedStyle(l[0]).fontWeight !== getComputedStyle(c).fontWeight; })()"));
  await p.captura(`${capturas}/m3-codigo-1280x800.png`);

  titulo('Explicación ampliada');
  await limpiar(p);
  await v(p, "__v.accion('siguiente').click()");
  await p.clic(boton('explicacion'));
  comprobar('el botón la abre y muestra solo la de la diapositiva actual', await v(p, "__v.seVe(__v.q('[data-visor-explicacion]')) && JSON.stringify(__v.notasVisibles()) === '[2]'"), await v(p, 'JSON.stringify(__v.notasVisibles())'));
  comprobar('el panel está debajo de la diapositiva y de los controles', await v(p, "__v.rect(__v.q('[data-visor-explicacion]')).top >= __v.rect(__v.q('[data-visor-controles]')).bottom"));
  await p.tecla('ArrowRight');
  comprobar('cambia al avanzar', await v(p, "JSON.stringify(__v.notasVisibles())") === '[3]');
  for (let i = 0; i < 3; i++) await p.tecla('ArrowRight');
  comprobar('la 6 muestra la suya', await v(p, "JSON.stringify(__v.notasVisibles())") === '[6]');
  await p.tecla('ArrowRight');
  comprobar('la 7 no tiene explicación: se muestra el aviso', await v(p, "__v.contador().startsWith('7 de') && __v.notasVisibles().length === 0 && __v.seVe(__v.q('[data-visor-sin-nota]'))"));
  await p.tecla('n');
  comprobar('N la cierra', await v(p, "!__v.seVe(__v.q('[data-visor-explicacion]'))"));
  await p.tecla('n');
  comprobar('N la abre', await v(p, "__v.seVe(__v.q('[data-visor-explicacion]'))"));
  await p.captura(`${capturas}/m3-sin-nota-1280x800.png`);
  await p.recargar();
  comprobar('al recargar se recuerda que estaba abierta', await v(p, "__v.accion('explicacion').getAttribute('aria-expanded')") === 'true');
  await p.ir(OTRA);
  comprobar('y vale en otro subtema de la misma sesión', await v(p, "__v.accion('explicacion').getAttribute('aria-expanded')") === 'true');
  await p.ir(RUTA);
  await v(p, "__v.q('[data-visor-explicacion]').focus()");
  await p.tecla('n');
  comprobar('al cerrarla con el foco adentro, el foco va a su botón', await v(p, '__v.foco()') === 'explicacion');
  const nueva = await pestana();
  await nueva.ir(RUTA);
  comprobar('en una pestaña nueva (otra sesión) empieza cerrada', await v(nueva, "__v.accion('explicacion').getAttribute('aria-expanded')") === 'false');
  cerrarDatos(nueva);

  titulo('Persistencia');
  await p.ir(RUTA);
  await limpiar(p);
  for (let i = 0; i < 4; i++) await p.tecla('ArrowRight');
  comprobar('se guarda la diapositiva vista', await v(p, `__v.guardado().diapositivas['${SUBTEMA}']`) === 5);
  comprobar('no cambia el estado del subtema', await v(p, 'Object.keys(__v.guardado().subtemas).length === 0'));
  await p.recargar();
  comprobar('al recargar abre en la 5', await v(p, '__v.contador()') === `5 de ${N}` && await v(p, 'JSON.stringify(__v.visibles())') === '[5]');
  comprobar('al restaurar no anuncia ni mueve el foco', await v(p, "__v.q('[data-visor-anuncio]').textContent === '' && document.activeElement === document.body"));
  await p.ir(OTRA);
  comprobar('cada subtema recuerda la suya', await v(p, '__v.contador()') === '1 de 11', await v(p, '__v.contador()'));
  await p.tecla('ArrowRight');
  await p.ir(RUTA);
  comprobar('la otra no pisa la primera', await v(p, '__v.contador()') === `5 de ${N}` && await v(p, 'Object.keys(__v.guardado().diapositivas).length') === 2);
  for (let i = 0; i < 4; i++) await p.tecla('ArrowLeft');
  comprobar('volver a la 1 borra el registro', await v(p, `!('${SUBTEMA}' in __v.guardado().diapositivas)`));
  await v(p, `localStorage.setItem('${CLAVE}', JSON.stringify({version:1, subtemas:{}, cuestionarios:{}, etapas:{}, diapositivas:{'${SUBTEMA}': 99}}))`);
  await p.recargar();
  comprobar('un número que ya no existe abre en la 1', await v(p, '__v.contador()') === `1 de ${N}`);
  comprobar('sin avisos de progreso', await v(p, "!__v.seVe(__v.q('[data-aviso-progreso]'))"));
  await v(p, `localStorage.setItem('${CLAVE}', JSON.stringify({version:1, subtemas:{'${SUBTEMA}':{estado:'completado',fecha:'2026-12-01'}}, cuestionarios:{}, etapas:{}}))`);
  await p.recargar();
  await p.tecla('ArrowRight');
  comprobar('un progreso anterior a M3 se conserva al agregar la diapositiva', await v(p, `(() => { const d = __v.guardado(); return d.subtemas['${SUBTEMA}'].estado === 'completado' && d.diapositivas['${SUBTEMA}'] === 2 && localStorage.length === 1; })()`));
  await v(p, `localStorage.clear(); localStorage.setItem('${CLAVE}', '{roto')`);
  await p.recargar();
  comprobar('progreso dañado: se avisa y el visor abre', await v(p, `__v.seVe(__v.q('[data-aviso-progreso]')) && __v.contador() === '1 de ${N}'`));
  await p.tecla('ArrowRight');
  await p.tecla('ArrowRight');
  comprobar('navegar no pisa lo dañado', await v(p, `localStorage.getItem('${CLAVE}') === '{roto' && __v.contador() === '3 de ${N}' && localStorage.length === 1`));
  await v(p, "__v.q('[data-selector-subtema] input[value=\"en-estudio\"]').click()");
  await p.tecla('ArrowRight');
  comprobar('un cambio tuyo hace la copia y desde ahí se vuelve a guardar', await v(p, `Object.keys(localStorage).some((k) => k.includes('respaldo')) && __v.guardado().diapositivas['${SUBTEMA}'] === 3 || __v.guardado().diapositivas['${SUBTEMA}'] === 4`), await v(p, 'Object.keys(localStorage).join()'));

  titulo('Almacenamiento lleno o bloqueado');
  const lleno = await pestana({ antes: "Storage.prototype.setItem = function () { if (this === window.localStorage) throw new DOMException('lleno', 'QuotaExceededError'); };" });
  await v(p, 'localStorage.clear()');
  await lleno.ir(RUTA);
  await v(lleno, "__v.q('[data-selector-subtema] input[value=\"en-estudio\"]').click()");
  await v(lleno, "__v.accion('siguiente').click()");
  comprobar('lleno: se avisa y se navega', await v(lleno, `__v.seVe(__v.q('[data-aviso-progreso]')) && __v.contador() === '2 de ${N}'`));
  comprobar('lleno: el estado elegido se sigue viendo después de navegar (una sola fuente)', await v(lleno, "__v.todos('[data-selector-subtema] input:checked').map((e) => e.value).join() === 'en-estudio,en-estudio'"), await v(lleno, "__v.todos('[data-selector-subtema] input:checked').map((e) => e.value).join()"));
  lleno.errores.splice(0);
  cerrarDatos(lleno);
  const bloqueado = await pestana({ antes: "Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('no', 'SecurityError'); } }); Object.defineProperty(window, 'sessionStorage', { get() { throw new DOMException('no', 'SecurityError'); } });" });
  await bloqueado.ir(RUTA);
  await bloqueado.tecla('ArrowRight');
  await bloqueado.tecla('n');
  comprobar('bloqueado: el visor funciona entero y avisa', await v(bloqueado, `__v.contador() === '2 de ${N}' && __v.seVe(__v.q('[data-visor-explicacion]')) && __v.seVe(__v.q('[data-aviso-progreso]'))`));
  cerrarDatos(bloqueado);

  titulo('Pantalla completa del navegador');
  await p.ir(RUTA);
  await limpiar(p);
  await p.clic(boton('explicacion'));
  await p.clic(boton('maximizar'));
  await esperar(500);
  comprobar('usa la Fullscreen API', await v(p, "document.fullscreenElement === __v.q('[data-visor]')"));
  comprobar('cabecera con título, posición y "Salir de pantalla completa"', await v(p, `__v.seVe(__v.q('[data-visor-cabecera]')) && __v.q('[data-visor-cabecera]').textContent.includes('Subtema ficticio para el visor') && __v.q('[data-visor-cabecera]').textContent.includes('1 de ${N}')`));
  comprobar('el foco va al botón de salir; Maximizar se oculta', await v(p, "__v.foco() === 'salir' && !__v.seVe(__v.accion('maximizar'))"), await v(p, '__v.foco()'));
  comprobar('adentro la explicación empieza cerrada', await v(p, "!__v.seVe(__v.q('[data-visor-explicacion]'))"));
  await p.tecla('ArrowRight');
  await p.clic(boton('siguiente'));
  await p.tecla('ArrowLeft');
  comprobar('navegación con teclado y botones adentro', await v(p, '__v.contador()') === `2 de ${N}`);
  await p.tecla('n');
  comprobar('N abre la explicación adentro', await v(p, "__v.seVe(__v.q('[data-visor-explicacion]'))"));
  await p.clic(boton('explicacion'));
  comprobar('y el botón la cierra', await v(p, "!__v.seVe(__v.q('[data-visor-explicacion]'))"));
  await p.captura(`${capturas}/m3-maximizado-1280x800.png`);
  await p.tecla('ArrowRight');
  const medidas = await v(p, "(() => { const r = __v.rect(__v.q('[data-visor]')); return [r.w, r.h, innerWidth, innerHeight].join(); })()");
  comprobar('ocupa toda la pantalla', await v(p, "(() => { const r = __v.rect(__v.q('[data-visor]')); return Math.abs(r.w - innerWidth) < 2 && Math.abs(r.h - innerHeight) < 2; })()"), medidas);
  await p.captura(`${capturas}/m3-maximizado-codigo-1280x800.png`);
  await p.tecla('Escape');
  await esperar(500);
  comprobar('Esc sale', await v(p, "!document.fullscreenElement && !__v.q('.visor-maximizado') && !__v.seVe(__v.q('[data-visor-cabecera]'))"));
  comprobar('el foco vuelve a Maximizar', await v(p, '__v.foco()') === 'maximizar', await v(p, '__v.foco()'));
  comprobar('afuera vuelve la elección de antes (abierta)', await v(p, "__v.seVe(__v.q('[data-visor-explicacion]'))"));
  await p.tecla('Enter');
  await esperar(500);
  comprobar('con teclado (Enter en Maximizar) entra', await v(p, "!!document.fullscreenElement && __v.foco() === 'salir'"));
  await p.tecla('Enter');
  await esperar(500);
  comprobar('con teclado (Enter en Salir) sale y vuelve el foco', await v(p, "!document.fullscreenElement && __v.foco() === 'maximizar'"), await v(p, '__v.foco()'));
  await p.clic(boton('maximizar'));
  await esperar(500);
  await v(p, 'document.exitFullscreen()');
  await esperar(500);
  comprobar('si el navegador sale por su cuenta (su propio Esc), el visor vuelve a la normalidad', await v(p, "!__v.q('.visor-maximizado') && __v.foco() === 'maximizar'"), await v(p, '__v.foco()'));
  await p.clic(boton('maximizar'));
  await esperar(500);
  await p.clic(boton('salir'));
  await esperar(500);
  comprobar('el botón "Salir de pantalla completa" sale', await v(p, "!document.fullscreenElement && __v.foco() === 'maximizar'"));
  await v(p, "for (let i = 0; i < 20; i++) __v.accion('anterior').click(); for (let i = 0; i < 7; i++) __v.accion('siguiente').click()");
  await p.clic(boton('maximizar'));
  await esperar(500);
  await p.tamano(1280, 500);
  await v(p, "__v.q('[data-visor-escenario]').focus()");
  comprobar('diapositiva larga: se desplaza dentro del escenario', await v(p, "(() => { const e = __v.q('[data-visor-escenario]'); return e.scrollHeight > e.clientHeight && e.tabIndex === 0; })()"));
  await p.tecla('ArrowDown');
  await p.tecla('ArrowDown');
  await esperar(1600);
  comprobar('con ↓ se desplaza, y reveal.js no lo devuelve arriba', await v(p, "__v.q('[data-visor-escenario]').scrollTop > 0"), await v(p, "__v.q('[data-visor-escenario]').scrollTop"));
  await p.tecla('ArrowRight');
  comprobar('la diapositiva siguiente empieza arriba', await v(p, "__v.q('[data-visor-escenario]').scrollTop") === 0);
  await p.captura(`${capturas}/m3-maximizado-bajo-1280x500.png`);
  await p.tecla('Escape');
  await esperar(500);
  await p.tamano(1280, 800);

  for (const [caso, preparar] of [
    ['sin Fullscreen API', "Element.prototype.requestFullscreen = undefined;"],
    ['con la Fullscreen API rechazada', "Element.prototype.requestFullscreen = () => Promise.reject(new TypeError('no permitido'));"],
  ]) {
    titulo(`Superposición (${caso})`);
    const s = await pestana({ antes: preparar });
    await s.ir(RUTA);
    await v(s, "__v.accion('maximizar').focus()");
    await s.tecla('Enter');
    await esperar(300);
    comprobar('maximiza con una capa propia', await v(s, "!document.fullscreenElement && !!__v.q('.visor-maximizado') && __v.foco() === 'salir'"), await v(s, '__v.foco()'));
    comprobar('es un diálogo modal con nombre', await v(s, "(() => { const e = __v.q('[data-visor]'); return e.getAttribute('role') === 'dialog' && e.getAttribute('aria-modal') === 'true' && e.getAttribute('aria-label').includes('Subtema ficticio para el visor'); })()"));
    comprobar('tapa toda la pantalla', await v(s, "[[5,5],[innerWidth-25,5],[5,innerHeight-5],[innerWidth-25,innerHeight-5],[innerWidth/2,innerHeight/2]].every(([x,y]) => __v.q('[data-visor]').contains(document.elementFromPoint(x,y)))"));
    comprobar('lo de afuera queda inerte', await v(s, "__v.q('.lateral').closest('[inert]') !== null && __v.q('#consignas').closest('[inert]') !== null && __v.q('[data-visor]').closest('[inert]') === null"));
    let afuera = 0;
    for (let i = 0; i < 24; i++) {
      await s.tecla('Tab');
      if (!await v(s, "document.activeElement === document.body || __v.q('[data-visor]').contains(document.activeElement)")) afuera += 1;
    }
    comprobar('Tab no llega a nada de afuera', afuera === 0, afuera);
    await v(s, "__v.accion('salir').focus()");
    await s.tecla('ArrowRight');
    await s.tecla('n');
    comprobar('→ y N funcionan', await v(s, `__v.contador() === '${await v(s, '__v.contador()')}' && __v.seVe(__v.q('[data-visor-explicacion]'))`));
    await s.tecla('Escape');
    await esperar(300);
    comprobar('Esc sale, el foco vuelve y nada queda inerte', await v(s, "!__v.q('.visor-maximizado') && __v.foco() === 'maximizar' && __v.todos('[inert]').every((e) => e.matches('[data-diapositiva]')) && !__v.q('[data-visor]').hasAttribute('role') && getComputedStyle(document.documentElement).overflow !== 'hidden'"), await v(s, '__v.foco()'));
    cerrarDatos(s);
  }

  titulo('Definición de un término');
  await p.ir(RUTA);
  await limpiar(p);
  await v(p, "__v.accion('siguiente').click()");
  const TERMINO = '[data-diapositiva="2"] button[popovertarget="definicion-termino-ficticio"]';
  await p.clic(TERMINO);
  comprobar('clic: se abre con la definición', await v(p, "__v.abierta()?.id === 'definicion-termino-ficticio' && __v.abierta().textContent.includes('Definición inventada para las pruebas.')"));
  comprobar('tiene enlace a /glosario#id', await v(p, "__v.abierta().querySelector('a').getAttribute('href')") === '/glosario#termino-ficticio');
  comprobar('es un diálogo con nombre y el foco entra', await v(p, "__v.abierta().getAttribute('role') === 'dialog' && document.getElementById(__v.abierta().getAttribute('aria-labelledby')).textContent === 'Término ficticio' && __v.abierta().contains(document.activeElement)"));
  comprobar('junto al término y sin tapar los controles', await v(p, "(() => { const a = __v.rect(__v.abierta()), c = __v.rect(__v.q('[data-visor-controles]')); return a.bottom <= c.top || a.top >= c.bottom; })()"));
  await p.captura(`${capturas}/m3-definicion-1280x800.png`);
  await p.tecla('ArrowRight');
  await p.tecla('n');
  comprobar('abierta, → y N no actúan', await v(p, `__v.contador() === '2 de ${N}' && !__v.seVe(__v.q('[data-visor-explicacion]'))`));
  await p.tecla('Escape');
  comprobar('Esc la cierra y el foco vuelve al término', await v(p, "!__v.abierta() && document.activeElement.matches('[data-diapositiva=\"2\"] .termino')"), await v(p, '__v.foco()'));
  await p.tecla('Enter');
  comprobar('Enter la abre', await v(p, '!!__v.abierta()'));
  await p.tecla('Escape');
  await p.tecla(' ');
  comprobar('Espacio la abre', await v(p, '!!__v.abierta()'));
  await p.tecla('Enter');
  comprobar('"Cerrar" la cierra y devuelve el foco', await v(p, "!__v.abierta() && document.activeElement.classList.contains('termino')"), await v(p, '__v.foco()'));
  await p.tecla('ArrowRight');
  comprobar('→ con el foco en un término cambia y el foco pasa al escenario', await v(p, `__v.contador() === '3 de ${N}' && __v.foco() === 'escenario'`), await v(p, '__v.foco()'));
  await v(p, "__v.accion('anterior').click()");
  await p.clic(TERMINO);
  await p.clic(boton('siguiente'));
  comprobar('con la definición abierta, Siguiente se puede usar (la cierra y avanza)', await v(p, `!__v.abierta() && __v.contador() === '3 de ${N}'`), await v(p, '__v.contador()'));
  await v(p, "__v.q('#consignas').scrollIntoView()");
  await p.clic('#consignas .termino');
  comprobar('los términos de las consignas también abren', await v(p, '!!__v.abierta()'));
  await p.tecla('Escape');
  await v(p, "__v.accion('anterior').click(); window.scrollTo(0, 0)");
  const hit = await v(p, `(() => { const b = __v.q('${TERMINO}'); b.scrollIntoView({block:'center'}); const r = b.getBoundingClientRect(); const x = r.x + r.width / 2, y = r.y + r.height / 2; return [document.elementFromPoint(x, y - 20) === b, document.elementFromPoint(x, y + 20) === b, Math.round(r.height)].join(); })()`);
  comprobar('el término responde al toque en 44 px de alto', hit.startsWith('true,true'), `arriba, abajo, alto del texto: ${hit}`);
  await p.clic(TERMINO);
  await p.clic('.definicion:popover-open a');
  await esperar(500);
  comprobar('el enlace lleva al término en el glosario', await v(p, "location.pathname + location.hash") === '/glosario#termino-ficticio' && await v(p, "!!document.getElementById('termino-ficticio')"));
  await p.cargada(() => p.evaluar('history.back()')).catch(() => {});
  await esperar(500);
  comprobar('al volver, el visor sigue en la diapositiva', await v(p, '__v.contador()') === `2 de ${N}`, await v(p, '__v.contador()'));

  titulo('Definición dentro de pantalla completa');
  for (const [caso, preparar] of [['nativa', ''], ['superposición', 'Element.prototype.requestFullscreen = undefined;']]) {
    const s = await pestana({ antes: preparar, ancho: 390, alto: 700 });
    await s.ir(RUTA);
    await v(s, "for (let i = 0; i < 20; i++) __v.accion('anterior').click(); __v.accion('siguiente').click()");
    await s.clic(boton('maximizar'));
    await esperar(500);
    await s.clic(TERMINO);
    comprobar(`${caso}: la definición se ve encima`, await v(s, "(() => { const a = __v.abierta(); if (!a) return false; const r = a.getBoundingClientRect(); return a.contains(document.elementFromPoint(r.x + r.width/2, r.y + r.height/2)); })()"));
    comprobar(`${caso}: no tapa los controles a 390`, await v(s, "(() => { const a = __v.rect(__v.abierta()), c = __v.rect(__v.q('[data-visor-controles]')); return a.bottom <= c.top || a.top >= c.bottom; })()"));
    await s.captura(`${capturas}/m3-definicion-${caso === 'nativa' ? 'maximizado' : 'superpuesto'}-390.png`);
    await s.tecla('Escape');
    await esperar(300);
    comprobar(`${caso}: Esc cierra solo la definición`, await v(s, "!__v.abierta() && !!__v.q('.visor-maximizado') && document.activeElement.classList.contains('termino')"), await v(s, '__v.foco()'));
    await s.tecla('Escape');
    await esperar(500);
    comprobar(`${caso}: el segundo Esc sale`, await v(s, "!__v.q('.visor-maximizado') && !document.fullscreenElement"));
    cerrarDatos(s);
  }

  titulo('Anchos 390, 768 y 1280');
  for (const [w, h] of [[390, 780], [768, 900], [1280, 800]]) {
    const s = await pestana({ ancho: w, alto: h });
    await s.ir(RUTA);
    await v(s, 'localStorage.clear(); sessionStorage.clear()');
    await s.recargar();
    for (const modo of ['normal', 'maximizado']) {
      if (modo === 'maximizado') { await s.clic(boton('maximizar')); await esperar(500); }
      await v(s, "for (let i = 0; i < 20; i++) __v.accion('anterior').click()");
      if (await v(s, "__v.accion('explicacion').getAttribute('aria-expanded')") === 'false') await v(s, "__v.accion('explicacion').click()");
      const anchas = [];
      const tapadas = [];
      for (let i = 1; i <= N; i++) {
        const sobra = await v(s, "Math.max(document.documentElement.scrollWidth - document.documentElement.clientWidth, __v.q('[data-visor]').scrollWidth - __v.q('[data-visor]').clientWidth)");
        if (sobra > 0) anchas.push(`${i}:+${sobra}`);
        const botones = await v(s, "__v.todos('[data-diapositiva]:not([inert]) .termino').length");
        for (let b = 0; b < botones; b++) {
          const mal = await v(s, `(async () => { const e = __v.todos('[data-diapositiva]:not([inert]) .termino')[${b}]; const salida = [];
            for (const donde of ['start', 'center', 'end']) { e.scrollIntoView({ block: donde }); e.click(); await new Promise((r) => setTimeout(r, 80));
              const a = __v.abierta(); if (!a) { salida.push(donde + ' no abre'); continue; }
              const r = __v.rect(a), c = __v.rect(__v.q('[data-visor-controles]'));
              if (!(r.bottom <= c.top + 0.5 || r.top >= c.bottom - 0.5)) salida.push(donde + ' tapa controles');
              if (r.left < 0 || r.right > innerWidth || r.top < 0 || r.bottom > innerHeight + 0.5) salida.push(donde + ' fuera de pantalla');
              if (r.h < 100) salida.push(donde + ' alto ' + Math.round(r.h));
              a.hidePopover(); }
            return salida.join(', '); })()`);
          if (mal) tapadas.push(`${i}: ${mal}`);
        }
        await v(s, "__v.accion('siguiente').click()");
      }
      comprobar(`${w} ${modo}: sin desplazamiento horizontal en las ${N} diapositivas`, anchas.length === 0, anchas.join(' '));
      comprobar(`${w} ${modo}: las definiciones entran y no tapan los controles`, tapadas.length === 0, tapadas.join(' | '));
      const chicos = await v(s, "__v.todos('[data-visor] button:not(.termino), .definicion-acciones a').filter(__v.seVe).map((e) => [e.textContent.trim(), Math.round(__v.rect(e).w), Math.round(__v.rect(e).h)]).filter(([, w, h]) => w < 44 || h < 44)");
      comprobar(`${w} ${modo}: todos los controles miden 44 px o más`, chicos.length === 0, JSON.stringify(chicos));
      const fuera = await v(s, "__v.todos('[data-visor-controles] button').map(__v.rect).filter((r) => r.left < 0 || r.right > document.documentElement.clientWidth).length");
      comprobar(`${w} ${modo}: los botones entran en el ancho`, fuera === 0, fuera);
      for (const n of [1, 3, 5]) {
        await v(s, `for (let i = 0; i < 20; i++) __v.accion('anterior').click(); for (let i = 1; i < ${n}; i++) __v.accion('siguiente').click(); window.scrollTo(0, 0); if (${modo === 'normal'}) __v.q('[data-visor]').scrollIntoView()`);
        await s.captura(`${capturas}/m3-${modo}-${w}-d${n}.png`);
      }
      if (modo === 'maximizado') {
        const llenado = [];
        await v(s, "for (let i = 0; i < 20; i++) __v.accion('anterior').click()");
        for (let i = 1; i <= N; i++) {
          const m = await v(s, "(() => { const e = __v.q('[data-visor-escenario]'), d = __v.q('[data-diapositiva]:not([inert]) .visor-diapositiva'); return { escenario: e.clientHeight, ancho: e.clientWidth, alto: d.getBoundingClientRect().height, anchoD: d.getBoundingClientRect().width, contenido: d.scrollHeight, desborde: e.scrollHeight }; })()");
          if (m.alto < m.escenario - 1 || m.alto < m.contenido - 1 || m.anchoD > m.ancho + 0.5 || m.desborde > Math.ceil(m.alto) + 1) llenado.push(i + ':' + JSON.stringify(m));
          await v(s, "__v.accion('siguiente').click()");
        }
        comprobar(`${w} maximizado: cada diapositiva llena el escenario y crece si no entra`, llenado.length === 0, llenado.slice(0, 3).join(' '));
        await s.tecla('Escape'); await esperar(500);
      }
    }
    cerrarDatos(s);
  }

  titulo('Foco, orden de tabulación y movimiento reducido');
  await p.tamano(1280, 800);
  await p.ir(RUTA);
  await limpiar(p);
  await v(p, "__v.accion('siguiente').click(); __v.q('[data-visor-escenario]').focus()");
  const orden = [];
  for (let i = 0; i < 9; i++) {
    await p.tecla('Tab');
    orden.push(await v(p, '__v.foco()'));
    if (orden.at(-1) === 'explicacion') break;
  }
  comprobar('orden: términos de la diapositiva, Anterior, Maximizar, Siguiente, explicación', orden.join() === 'definicion-termino-ficticio,definicion-termino-con-definicion-larga,anterior,maximizar,siguiente,explicacion', orden.join());
  comprobar('el foco se ve', await v(p, "(() => { const s = getComputedStyle(document.activeElement); return s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2; })()"));
  await p.captura(`${capturas}/m3-foco-1280x800.png`);
  await p.enviar('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await p.recargar();
  await p.tecla('ArrowRight');
  comprobar('con movimiento reducido: sin animaciones ni transiciones', await v(p, "matchMedia('(prefers-reduced-motion: reduce)').matches && document.getAnimations().length === 0 && __v.todos('[data-visor] *').every((e) => parseFloat(getComputedStyle(e).transitionDuration) === 0 && getComputedStyle(e).animationName === 'none')"));
  await p.enviar('Emulation.setEmulatedMedia', { features: [] });
  await p.recargar();
  await p.tecla('ArrowRight');
  comprobar('sin esa preferencia tampoco hay animaciones', await v(p, 'document.getAnimations().length') === 0);

  titulo('Árbol de accesibilidad');
  await p.enviar('Accessibility.enable');
  const { nodes } = await p.enviar('Accessibility.getFullAXTree');
  const nombres = nodes.filter((n) => !n.ignored).map((n) => `${n.role?.value}:${n.name?.value ?? ''}`);
  const dias = nombres.filter((n) => /:Diapositiva \d+ de \d+$/.test(n));
  comprobar('hay una región "Presentación"', nombres.includes('region:Presentación'));
  comprobar('solo la diapositiva actual está en el árbol', dias.length === 1, dias.join(' | '));
  comprobar('sin rol "application"', !nombres.some((n) => n.startsWith('application:')));

  titulo('Enlaces a una parte de la página y notas al pie');
  await p.ir('about:blank');
  await p.ir(`${RUTA}#consignas`);
  await esperar(500);
  comprobar('#consignas queda a la vista después de armar el visor', await v(p, "(() => { const r = __v.rect(__v.q('#consignas')); return r.top >= -2 && r.top < innerHeight - 100; })()"), await v(p, "Math.round(__v.rect(__v.q('#consignas')).top)"));
  await p.ir('about:blank');
  await p.ir(RUTA);
  await v(p, "for (let i = 0; i < 20; i++) __v.accion('anterior').click(); for (let i = 0; i < 8; i++) __v.accion('siguiente').click()");
  await p.clic('[data-diapositiva="9"] a[data-footnote-ref]');
  comprobar('la nota al pie no cambia de diapositiva', await v(p, `__v.contador() === '9 de ${N}' && __v.seVe(__v.q('[data-diapositiva="9"] .footnotes'))`), await v(p, '__v.contador()'));
  await p.ir('about:blank');
  await p.ir(`${RUTA}#/3`);
  await esperar(500);
  comprobar('una dirección con "#/3" no manda sobre lo recordado', await v(p, '__v.contador()') === `9 de ${N}`, await v(p, '__v.contador()'));

  titulo('Si el visor falla al arrancar');
  const falla = await pestana({ antes: "const original = Element.prototype.append; Element.prototype.append = function (...n) { if (this.id === 'visor-explicacion') throw new Error('falla provocada'); return original.apply(this, n); };" });
  await falla.ir(RUTA);
  await esperar(500);
  comprobar('se ve la lista completa con las explicaciones y un aviso', await v(falla, `__v.visibles().length === ${N} && __v.notasVisibles().length === ${N - 3} && __v.seVe(__v.q('[data-visor-fallo]')) && !__v.seVe(__v.q('[data-visor-controles]'))`), await v(falla, '[__v.visibles().length, __v.notasVisibles().length].join()'));
  comprobar('el único error de consola es el provocado', falla.errores.length === 1 && falla.errores[0].includes('falla provocada'), falla.errores.join(' | '));
  falla.errores.splice(0);
  cerrarDatos(falla);

  titulo('Sin JavaScript');
  for (const [w, h] of [[1280, 800], [390, 780]]) {
    const s = await pestana({ ancho: w, alto: h });
    await s.enviar('Emulation.setScriptExecutionDisabled', { value: true });
    await s.ir(RUTA);
    // Evaluar desde el protocolo sigue funcionando; los scripts de la página, no.
    await v(s, AYUDAS);
    comprobar(`${w}: las ${N} diapositivas, una debajo de otra`, await v(s, `__v.visibles().length === ${N} && __v.todos('[data-diapositiva]').every((e, i, l) => i === 0 || __v.rect(e).top >= __v.rect(l[i-1]).bottom)`));
    comprobar(`${w}: las ${N - 3} explicaciones visibles, cada una con su diapositiva`, await v(s, `__v.notasVisibles().length === ${N - 3} && __v.todos('[data-nota]').every((e) => e.closest('[data-diapositiva]').dataset.diapositiva === e.dataset.nota)`));
    comprobar(`${w}: aviso, sin controles ni ayuda`, await v(s, "document.body.innerText.includes('Sin JavaScript no hay visor') && !__v.seVe(__v.q('[data-visor-controles]')) && !__v.seVe(__v.q('.visor-ayuda')) && !__v.seVe(__v.q('[data-visor-fallo]'))"));
    comprobar(`${w}: sin desplazamiento horizontal`, await v(s, 'document.documentElement.scrollWidth <= document.documentElement.clientWidth'));
    await s.clic('[data-diapositiva="2"] .termino');
    comprobar(`${w}: la definición se abre igual`, await v(s, '!!__v.abierta()'));
    await s.tecla('Escape');
    comprobar(`${w}: y Esc la cierra`, await v(s, '!__v.abierta()'));
    await s.captura(`${capturas}/m3-sin-script-${w}.png`, true);
    cerrarDatos(s);
  }

  titulo('Consola y red');
  cerrarDatos(p);
  comprobar('sin errores en la consola', errores.length === 0, errores.slice(0, 5).join(' | '));
  const externos = [...new Set(pedidos.filter((u) => !u.startsWith(sitio.url) && !u.startsWith('data:') && u !== 'about:blank'))];
  comprobar('sin pedidos fuera del sitio', externos.length === 0, externos.slice(0, 5).join(' '));
} catch (error) {
  comprobar('la prueba llegó al final', false, error.stack ?? error.message);
} finally {
  process.exitCode = resumen() ? 1 : 0;
  navegador.cerrar();
  sitio.cerrar();
}
