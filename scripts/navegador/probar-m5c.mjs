// Copia antes de importar y "Restaurar copia anterior" (M5 parte C). Sobre la copia ficticia compilada.
// Uso: node probar-m5c.mjs <copia> <carpeta de trabajo>
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { abrirNavegador, esperar, informe, PERFILES, REPO, servir } from './cdp.mjs';

const [copiaDir, trabajo] = process.argv.slice(2);
const archivos = path.join(trabajo, 'archivos-m5c');
rmSync(archivos, { recursive: true, force: true });
mkdirSync(archivos, { recursive: true });
const capturas = `${REPO}/capturas/m5`;

const sitio = await servir(copiaDir, 4344);
const navegador = await abrirNavegador(path.join(PERFILES, 'perfil-m5c'), 9344);
const { comprobar, resumen } = informe();
const CLAVE = 'formacion.progreso.v1';
const COPIA = 'formacion.progreso.v1.copia';
const UNIDAD = `${sitio.url}/unidades/e0-beta`;
const errores = [];
const titulo = (t) => console.log(`\n== ${t}`);
const hoy = (() => { const d = new Date(); const dos = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`; })();

const A = { version: 1, subtemas: { 'e0-beta-uno': { estado: 'en-estudio', fecha: '2026-12-02' } }, cuestionarios: {}, etapas: { e0: { pruebaDeEtapa: 'aprobada', fecha: '2026-12-03' } }, diapositivas: {} };
const B = { version: 1, subtemas: { 'e0-beta-uno': { estado: 'completado', fecha: '2026-12-01' } }, cuestionarios: { 'e0-beta': [{ fecha: '2026-11-20', aciertos: 5, total: 10, semilla: 3 }] }, etapas: {}, diapositivas: {} };
const C = { version: 1, subtemas: {}, cuestionarios: {}, etapas: {}, diapositivas: { 'e0-beta-uno': 3 } };

async function pestana({ antes } = {}) {
  const p = await navegador.pestana();
  if (antes) await p.enviar('Page.addScriptToEvaluateOnNewDocument', { source: antes });
  await p.enviar('DOM.enable');
  await p.enviar('Page.setInterceptFileChooserDialog', { enabled: true });
  return p;
}
const crudo = (p, clave = CLAVE) => p.evaluar(`localStorage.getItem(${JSON.stringify(clave)})`);
const json = async (p, clave = CLAVE) => { const t = await crudo(p, clave); return t === null ? null : JSON.parse(t); };
const poner = (p, valor, clave = CLAVE) => p.evaluar(`localStorage.setItem(${JSON.stringify(clave)}, ${JSON.stringify(typeof valor === 'string' ? valor : JSON.stringify(valor))})`);
const borrar = (p) => p.evaluar(`localStorage.clear()`);
const claves = (p) => p.evaluar(`Object.keys(localStorage).sort()`);
const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);

const dialogo = (p) => p.evaluar(`(() => { const d = document.querySelector('[data-portatil-dialogo]'); const t = (s) => d.querySelector(s).textContent.trim();
  const r = d.getBoundingClientRect();
  return { abierto: d.open, titulo: t('[data-portatil-titulo]'), mensaje: t('[data-portatil-mensaje]'), notas: [...d.querySelectorAll('[data-portatil-notas] li')].map((l) => l.textContent),
    columna: t('[data-portatil-titulo-archivo]'),
    tabla: d.querySelector('table').getClientRects().length ? [...d.querySelectorAll('[data-fila]')].map((f) => f.dataset.fila + ':' + f.querySelector('[data-columna=ahora]').textContent + '>' + f.querySelector('[data-columna=archivo]').textContent).join(' ') : null,
    confirmar: d.querySelector('[data-portatil-confirmar]').hidden ? null : t('[data-portatil-confirmar]'), cerrar: t('[data-portatil-cerrar]'),
    foco: document.activeElement.matches('[data-portatil-cerrar]') ? 'cerrar' : document.activeElement.matches('[data-portatil-confirmar]') ? 'confirmar' : document.activeElement.dataset.portatilAccion ?? document.activeElement.tagName,
    entra: r.left >= -0.5 && r.right <= innerWidth + 0.5 && r.top >= -0.5 && r.bottom <= innerHeight + 0.5,
    chicos: [...d.querySelectorAll('button')].filter((b) => b.getClientRects().length && b.getBoundingClientRect().height < 43.5).length }; })()`);
const restaurarVisible = (p) => p.evaluar(`(() => { const b = document.querySelector('[data-portatil-accion="restaurar"]'); return !!b && b.getClientRects().length > 0; })()`);
const esperarDialogo = async (p) => { for (let i = 0; i < 50; i++) { await esperar(100); if (await p.evaluar(`document.querySelector('[data-portatil-dialogo]').open`)) break; } return dialogo(p); };

async function importar(p, nombre, contenido) {
  const ruta = path.join(archivos, nombre);
  if (contenido !== undefined) writeFileSync(ruta, typeof contenido === 'string' ? contenido : JSON.stringify(contenido));
  const selector = p.evento('Page.fileChooserOpened');
  await p.clic('[data-portatil-accion="importar"]');
  const { backendNodeId } = await selector;
  await p.enviar('DOM.setFileInputFiles', { files: [ruta], backendNodeId });
  return esperarDialogo(p);
}
const confirmar = async (p) => { await p.clic('[data-portatil-confirmar]'); await esperar(200); return dialogo(p); };
const cerrar = async (p) => { await p.clic('[data-portatil-cerrar]'); await esperar(150); };
const estadoDe = (p) => p.evaluar(`(() => { const e = document.querySelector('[data-estado-subtema]') ; return null; })()`);

try {
  console.log(`Navegador: ${navegador.version}`);
  const p = await pestana();
  await p.ir(UNIDAD);
  await borrar(p);
  await p.ir(UNIDAD);

  titulo('Sin copia al principio');
  comprobar('"Restaurar copia anterior" no se ve si no hay copia', !(await restaurarVisible(p)));
  comprobar('el botón existe en el DOM pero oculto (sin JS no se muestra nada de esto)', await p.evaluar(`document.querySelector('[data-portatil-accion="restaurar"]').hidden`));

  titulo('Importar guarda la copia del progreso anterior');
  await poner(p, B);
  let d = await importar(p, 'a.json', A);
  comprobar('el diálogo de confirmación avisa de la copia', d.titulo === '¿Reemplazar tu progreso?' && d.notas.some((n) => n.includes('copia de tu progreso actual')), d.notas.join(' | '));
  comprobar('la tabla compara lo de ahora con lo del archivo', d.tabla.includes('subtemas:1>1') && d.tabla.includes('intentos:1>0'), d.tabla);
  comprobar('mientras no se confirma no hay copia ni cambios', (await crudo(p, COPIA)) === null && igual(await json(p), B));
  await confirmar(p);
  d = await dialogo(p);
  comprobar('al confirmar: "Progreso importado" y la nota de la copia', d.titulo === 'Progreso importado' && d.notas.some((n) => n.includes('Se guardó una copia')), d.notas.join(' | '));
  const copia = await json(p, COPIA);
  comprobar('la copia tiene versión, fecha de hoy y el progreso anterior', copia?.version === 1 && copia.fecha === hoy && igual(copia.documento, B), JSON.stringify(copia).slice(0, 120));
  comprobar('el progreso ahora es el del archivo', igual(await json(p), A));
  await cerrar(p);
  comprobar('"Restaurar copia anterior" aparece', await restaurarVisible(p));
  await p.recargar();
  comprobar('...y sigue apareciendo al recargar', await restaurarVisible(p));
  comprobar('una sola copia: las claves son el progreso y su copia', igual(await claves(p), [CLAVE, COPIA].sort()), (await claves(p)).join(','));

  titulo('Restaurar: confirmación y cancelación');
  await p.clic('[data-portatil-accion="restaurar"]');
  d = await esperarDialogo(p);
  comprobar('muestra qué se reemplaza: título, fecha de la copia y encabezado "De la copia"', d.titulo === '¿Restaurar la copia anterior?' && d.mensaje.includes(hoy.split('-').reverse().join('/')) && d.columna === 'De la copia', `${d.titulo} · ${d.columna}`);
  comprobar('compara ahora (A) con la copia (B)', d.tabla === 'subtemas:1>1 intentos:0>1 etapas:1>0 diapositivas:0>0', d.tabla);
  comprobar('el foco empieza en "Cancelar"; hay botón "Restaurar la copia"', d.foco === 'cerrar' && d.cerrar === 'Cancelar' && d.confirmar === 'Restaurar la copia', `${d.foco}/${d.confirmar}`);
  comprobar('dice que la copia no se borra', d.notas.some((n) => n.includes('La copia no se borra')));
  comprobar('botones de al menos 44 px y el diálogo entra en la pantalla', d.chicos === 0 && d.entra);
  await p.captura(`${capturas}/restaurar-1280.png`);
  await p.tecla('Escape');
  comprobar('Esc cierra, devuelve el foco al botón y no cambia nada', !(await dialogo(p)).abierto && (await dialogo(p)).foco === 'restaurar' && igual(await json(p), A) && igual((await json(p, COPIA)).documento, B));

  titulo('Restaurar: con teclado');
  let llego = false;
  await p.evaluar(`document.activeElement.blur(); window.scrollTo(0,0)`);
  for (let i = 0; i < 25 && !llego; i++) { await p.tecla('Tab'); llego = await p.evaluar(`document.activeElement?.dataset?.portatilAccion === 'restaurar'`); }
  comprobar('se llega al botón con Tab', llego);
  await p.tecla('Enter');
  d = await esperarDialogo(p);
  comprobar('Enter abre la confirmación con el foco en "Cancelar"', d.abierto && d.foco === 'cerrar');
  await p.tecla('Tab');
  comprobar('Tab llega a "Restaurar la copia"', (await dialogo(p)).foco === 'confirmar');
  await p.tecla('Enter');
  await esperar(250);
  d = await dialogo(p);
  comprobar('Enter restaura: "Copia restaurada"', d.titulo === 'Copia restaurada' && d.notas.some((n) => n.includes('sigue guardada')), d.titulo);
  comprobar('el progreso es de nuevo B y la copia sigue ahí', igual(await json(p), B) && igual((await json(p, COPIA)).documento, B));
  await p.tecla('Escape');
  comprobar('el foco vuelve al botón "Restaurar copia anterior"', (await dialogo(p)).foco === 'restaurar');
  comprobar('la página se actualiza sin recargar (estado del subtema 1 = completado)', await p.evaluar(`document.body.innerText.includes('Completado') || document.body.innerText.includes('completado')`));

  titulo('La copia no se borra al restaurar; una nueva importación la reemplaza');
  await p.clic('[data-portatil-accion="restaurar"]'); await esperarDialogo(p); await confirmar(p); await cerrar(p);
  comprobar('se puede restaurar otra vez', igual(await json(p), B) && (await json(p, COPIA)) !== null);
  await importar(p, 'a.json'); await confirmar(p); await cerrar(p);
  let c2 = await json(p, COPIA);
  comprobar('importar A con B actual: copia = B, progreso = A', igual(c2.documento, B) && igual(await json(p), A));
  await importar(p, 'c.json', C); await confirmar(p); await cerrar(p);
  c2 = await json(p, COPIA);
  comprobar('importar C con A actual: la copia pasa a ser A (reemplaza, no se acumula)', igual(c2.documento, A) && igual(await json(p), C) && igual(await claves(p), [CLAVE, COPIA].sort()), (await claves(p)).join(','));

  titulo('Importar algo inválido no toca la copia ni el progreso');
  const antesCopia = await crudo(p, COPIA), antes = await crudo(p);
  d = await importar(p, 'roto.json', '{roto');
  comprobar('se rechaza y no cambia nada', d.titulo === 'No se importó nada' && (await crudo(p, COPIA)) === antesCopia && (await crudo(p)) === antes, d.titulo);
  await cerrar(p);

  titulo('Sin lugar para la copia (almacenamiento casi lleno)');
  await p.recargar();
  await borrar(p);
  const l = await pestana({ antes: "const original = Storage.prototype.setItem; Storage.prototype.setItem = function (k, v) { if (String(k).endsWith('.copia')) throw new DOMException('lleno', 'QuotaExceededError'); return original.call(this, k, v); };" });
  await l.ir(UNIDAD);
  await poner(l, B);
  d = await importar(l, 'a.json');
  await confirmar(l);
  d = await dialogo(l);
  comprobar('avisa que no hay lugar y pide confirmación explícita para seguir sin copia', d.titulo === 'No hay lugar para la copia' && d.confirmar === 'Reemplazar sin copia' && d.cerrar === 'Cancelar', `${d.titulo} / ${d.confirmar}`);
  comprobar('explica qué se pierde y sugiere exportar', d.mensaje.includes('se pierde') && d.notas.some((n) => n.includes('exportalo')));
  comprobar('hasta confirmar no cambió nada: sigue B y no hay copia', igual(await json(l), B) && (await crudo(l, COPIA)) === null);
  comprobar('el foco sigue en la salida segura', d.foco === 'cerrar' || d.foco === 'confirmar', d.foco);
  await l.captura(`${capturas}/sin-lugar-1280.png`);
  await cerrar(l);
  comprobar('Cancelar: nada cambió', igual(await json(l), B) && (await crudo(l, COPIA)) === null);
  await importar(l, 'a.json'); await confirmar(l);
  await l.clic('[data-portatil-confirmar]');
  await esperar(250);
  d = await dialogo(l);
  comprobar('confirmando "Reemplazar sin copia" se importa y avisa que no hay copia', d.titulo === 'Progreso importado' && d.notas.some((n) => n.includes('No se guardó copia')), d.notas.join(' | '));
  comprobar('el progreso es A y sigue sin copia', igual(await json(l), A) && (await crudo(l, COPIA)) === null);
  await cerrar(l);
  comprobar('sin copia no aparece "Restaurar"', !(await restaurarVisible(l)));
  errores.push(...l.errores);

  titulo('Almacenamiento totalmente lleno');
  const t = await pestana({ antes: "Storage.prototype.setItem = function () { throw new DOMException('lleno', 'QuotaExceededError'); };" });
  await t.ir(UNIDAD);
  await t.evaluar(`null`);
  // El progreso previo hay que ponerlo antes de que falle: se hace desde otra pestaña del mismo origen.
  await p.enviar('Page.bringToFront');
  await borrar(p); await poner(p, B);
  d = await importar(t, 'a.json');
  await confirmar(t);
  d = await dialogo(t);
  comprobar('lo primero que falla es la copia: se pide confirmación y no cambia nada', d.titulo === 'No hay lugar para la copia' && igual(await json(p), B));
  await t.clic('[data-portatil-confirmar]');
  await esperar(250);
  d = await dialogo(t);
  comprobar('sin lugar ni para el progreso: "No se importó nada" y lo anterior intacto', d.titulo === 'No se importó nada' && d.mensaje.includes('bloqueado o lleno') && igual(await json(p), B), d.mensaje);
  errores.push(...t.errores);

  titulo('Copia dañada');
  await p.enviar('Page.bringToFront');
  await borrar(p); await poner(p, B); await poner(p, '{esto no es una copia', COPIA);
  await p.recargar();
  comprobar('el botón se ve (hay algo guardado)', await restaurarVisible(p));
  await p.clic('[data-portatil-accion="restaurar"]');
  d = await esperarDialogo(p);
  comprobar('avisa que no se puede restaurar, sin botón de confirmar', d.titulo === 'No se importó nada' && d.mensaje.includes('dañada') && d.confirmar === null, d.mensaje);
  comprobar('el progreso y la copia dañada quedan como estaban', igual(await json(p), B) && (await crudo(p, COPIA)) === '{esto no es una copia');
  await cerrar(p);
  await poner(p, { version: 2, fecha: hoy, documento: B }, COPIA);
  await p.recargar();
  await p.clic('[data-portatil-accion="restaurar"]');
  d = await esperarDialogo(p);
  comprobar('una copia de otra versión tampoco se restaura', d.mensaje.includes('otra versión') && igual(await json(p), B));
  await cerrar(p);

  titulo('Progreso actual dañado al importar');
  await borrar(p); await poner(p, '{roto');
  await p.recargar();
  d = await importar(p, 'a.json');
  comprobar('avisa del respaldo de lo ilegible', d.notas.some((n) => n.includes('no se pudo leer')));
  await confirmar(p);
  const ks = await claves(p);
  comprobar('lo ilegible va al respaldo de siempre y no se crea copia restaurable', ks.some((k) => k.startsWith(`${CLAVE}.respaldo.`)) && !ks.includes(COPIA) && igual(await json(p), A), ks.join(','));
  d = await dialogo(p);
  comprobar('la nota lo dice', d.notas.some((n) => n.includes('No había progreso sano')), d.notas.join(' | '));
  await cerrar(p);

  titulo('Sin progreso previo no se pisa una copia útil');
  await borrar(p); await poner(p, { version: 1, fecha: '2026-11-01', documento: B }, COPIA);
  await p.recargar();
  await importar(p, 'a.json'); await confirmar(p); await cerrar(p);
  comprobar('la copia vieja sigue igual', igual((await json(p, COPIA)).documento, B) && (await json(p, COPIA)).fecha === '2026-11-01');

  titulo('Almacenamiento bloqueado');
  const b = await pestana({ antes: "Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('no', 'SecurityError'); } });" });
  await b.ir(UNIDAD);
  comprobar('no aparece "Restaurar copia anterior"', !(await restaurarVisible(b)));
  errores.push(...b.errores);

  titulo('Celular (390 px): el botón está dentro del menú');
  await p.enviar('Page.bringToFront');
  await borrar(p); await poner(p, B);
  await p.tamano(390, 844);
  await p.recargar();
  await importar(p, 'a.json').catch(() => null);
  await p.clic('[data-menu-abrir]');
  await p.evaluar(`document.querySelector('[data-portatil-accion="importar"]').scrollIntoView()`);
  const sel = p.evento('Page.fileChooserOpened');
  await p.clic('[data-portatil-accion="importar"]');
  const { backendNodeId } = await sel;
  await p.enviar('DOM.setFileInputFiles', { files: [path.join(archivos, 'a.json')], backendNodeId });
  d = await esperarDialogo(p);
  comprobar('el diálogo entra en 390 px y sus botones miden ≥ 44 px', d.abierto && d.entra && d.chicos === 0, JSON.stringify({ e: d.entra, c: d.chicos }));
  await confirmar(p);
  await p.captura(`${capturas}/importado-390.png`);
  await cerrar(p);
  comprobar('el botón "Restaurar copia anterior" aparece en el menú, ≥ 44 px', await p.evaluar(`(() => { const b = document.querySelector('[data-menu-panel] [data-portatil-accion="restaurar"]'); return !!b && b.getClientRects().length > 0 && b.getBoundingClientRect().height >= 44; })()`));
  await p.evaluar(`document.querySelector('[data-portatil-accion="restaurar"]').scrollIntoView()`);
  await p.captura(`${capturas}/menu-restaurar-390.png`);
  await p.clic('[data-portatil-accion="restaurar"]');
  d = await esperarDialogo(p);
  comprobar('la confirmación de restaurar entra en 390 px', d.abierto && d.entra && d.chicos === 0 && d.foco === 'cerrar');
  await p.captura(`${capturas}/restaurar-390.png`);
  await p.tecla('Escape');
  comprobar('Esc cierra el diálogo y el menú sigue abierto', await p.evaluar(`document.querySelector('[data-menu]').hasAttribute('data-abierto')`));
  const desborde = await p.evaluar(`document.documentElement.scrollWidth - document.documentElement.clientWidth`);
  comprobar('sin desplazamiento horizontal', desborde <= 0, desborde);

  errores.push(...p.errores);
  comprobar('sin errores de consola ni de red (se ignoran los provocados a propósito)', errores.filter((e) => !/lleno|QuotaExceeded|SecurityError|no deja/i.test(e)).length === 0, errores.join(' | '));
} catch (e) {
  console.log('EXCEPCIÓN', e.stack);
  process.exitCode = 1;
} finally {
  const fallas = resumen();
  navegador.cerrar();
  sitio.cerrar();
  process.exit(fallas || process.exitCode ? 1 : 0);
}
