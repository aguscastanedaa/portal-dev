// Historial, exportar e importar en Edge sin ventana, sobre la copia ficticia ya compilada.
// Uso: node probar-m4b.mjs <copia> <carpeta de trabajo> <carpeta de capturas>
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { abrirNavegador, esperar, informe, PERFILES, REPO, servir } from './cdp.mjs';

const [copia, trabajo, capturas] = process.argv.slice(2);
const { mezclarOpciones } = await import(pathToFileURL(`${REPO}/src/lib/cuestionario/logica.ts`).href);
const descargas = path.join(trabajo, 'descargas');
const archivos = path.join(trabajo, 'archivos');
rmSync(descargas, { recursive: true, force: true });
mkdirSync(descargas, { recursive: true });
mkdirSync(archivos, { recursive: true });

const sitio = await servir(copia, 4334);
const navegador = await abrirNavegador(path.join(PERFILES, 'perfil-m4b'), 9340);
const { comprobar, resumen } = informe();
const CLAVE = 'formacion.progreso.v1';
const UNIDAD = `${sitio.url}/unidades/e0-beta`;
const QUIZ = `${UNIDAD}/cuestionario`;
const errores = [];
const pedidos = [];
const titulo = (t) => console.log(`\n== ${t}`);
const hoy = (() => { const d = new Date(); const dos = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`; })();
const legible = hoy.split('-').reverse().join('/');

async function pestana({ antes, sinScript = false } = {}) {
  const p = await navegador.pestana();
  if (antes) await p.enviar('Page.addScriptToEvaluateOnNewDocument', { source: antes });
  if (sinScript) await p.enviar('Emulation.setScriptExecutionDisabled', { value: true });
  await p.enviar('Page.setDownloadBehavior', { behavior: 'allow', downloadPath: descargas });
  await p.enviar('DOM.enable');
  await p.enviar('Page.setInterceptFileChooserDialog', { enabled: true });
  return p;
}
const juntar = (p) => { errores.push(...p.errores); pedidos.push(...p.pedidos); };
const crudo = (p) => p.evaluar(`localStorage.getItem('${CLAVE}')`);
const guardado = async (p) => JSON.parse(await crudo(p));
const poner = (p, valor) => p.evaluar(`localStorage.setItem('${CLAVE}', ${JSON.stringify(typeof valor === 'string' ? valor : JSON.stringify(valor))})`);

/** Responde el cuestionario entero; `bien(n)` dice si la pregunta n se acierta. */
async function responder(p, bien, hasta = Infinity) {
  const { preguntas } = await p.evaluar(`JSON.parse(document.querySelector('[data-datos]').textContent)`);
  const ordenes = [];
  for (let n = 1; n <= Math.min(preguntas.length, hasta); n++) {
    const q = preguntas[n - 1];
    ordenes.push(await p.evaluar(`[...document.querySelectorAll('[data-opciones] input')].map((i) => i.value).join('')`));
    const elegida = bien(n) ? q.correcta : q.opciones.find((o) => o.id !== q.correcta).id;
    await p.evaluar(`document.querySelector('[data-opciones] input[value="${elegida}"]').click(); document.querySelector('[data-confirmar]').click(); document.querySelector('[data-continuar]').click()`);
  }
  return { preguntas, ordenes, mensaje: await p.evaluar(`document.querySelector('[data-guardado]').textContent`) };
}

const historial = (p) => p.evaluar(`(() => { const c = document.querySelector('[data-historial]'); const v = (s) => { const e = c.querySelector(s); return e && e.getClientRects().length ? e.textContent : null; };
  return { vacio: v('[data-sin-intentos]'), mejor: v('[data-mejores] li'), mejores: [...c.querySelectorAll('[data-mejores] li')].map((l) => l.textContent), ultimo: v('[data-ultimo]'), cantidad: c.querySelector('[data-cantidad]').textContent,
    lista: [...c.querySelectorAll('[data-intentos] li')].map((l) => l.textContent), desplegado: c.querySelector('details').open }; })()`);

const dialogo = (p) => p.evaluar(`(() => { const d = document.querySelector('[data-portatil-dialogo]'); const t = (s) => d.querySelector(s).textContent.trim();
  const r = d.getBoundingClientRect();
  return { abierto: d.open, modal: d.matches(':modal'), titulo: t('[data-portatil-titulo]'), mensaje: t('[data-portatil-mensaje]'), notas: [...d.querySelectorAll('[data-portatil-notas] li')].map((l) => l.textContent),
    tabla: d.querySelector('table').getClientRects().length ? [...d.querySelectorAll('[data-fila]')].map((f) => f.dataset.fila + ':' + f.querySelector('[data-columna=ahora]').textContent + '>' + f.querySelector('[data-columna=archivo]').textContent).join(' ') : null,
    confirmar: !d.querySelector('[data-portatil-confirmar]').hidden, cerrar: t('[data-portatil-cerrar]'),
    foco: document.activeElement.matches('[data-portatil-cerrar]') ? 'cerrar' : document.activeElement.matches('[data-portatil-confirmar]') ? 'confirmar' : document.activeElement.dataset.portatilAccion ?? document.activeElement.tagName,
    entra: r.left >= -0.5 && r.right <= innerWidth + 0.5 && r.top >= -0.5 && r.bottom <= innerHeight + 0.5,
    chicos: [...d.querySelectorAll('button')].filter((b) => b.getClientRects().length && b.getBoundingClientRect().height < 43.5).length }; })()`);

/** Clic en "Importar", se atiende el selector de archivos y se espera el diálogo. */
async function importar(p, nombre, contenido) {
  const ruta = path.join(archivos, nombre);
  if (contenido !== undefined) writeFileSync(ruta, contenido);
  const selector = p.evento('Page.fileChooserOpened');
  await p.clic('[data-portatil-accion="importar"]');
  const { backendNodeId } = await selector;
  await p.enviar('DOM.setFileInputFiles', { files: [ruta], backendNodeId });
  for (let i = 0; i < 50; i++) {
    await esperar(100);
    if (await p.evaluar(`document.querySelector('[data-portatil-dialogo]').open`)) break;
  }
  return dialogo(p);
}
const cerrar = async (p) => { await p.clic('[data-portatil-cerrar]'); };

async function exportar(p) {
  rmSync(descargas, { recursive: true, force: true });
  mkdirSync(descargas, { recursive: true });
  await p.clic('[data-portatil-accion="exportar"]');
  const nombre = `progreso-formacion-${hoy}.json`;
  for (let i = 0; i < 50 && !existsSync(path.join(descargas, nombre)); i++) await esperar(100);
  return { nombres: readdirSync(descargas), texto: existsSync(path.join(descargas, nombre)) ? readFileSync(path.join(descargas, nombre), 'utf8') : null,
    estado: await p.evaluar(`document.querySelector('[data-portatil-estado]').textContent`) };
}

const BASE = {
  version: 1,
  subtemas: { 'e0-beta-uno': { estado: 'completado', fecha: '2026-12-01' } },
  cuestionarios: { 'e0-beta': [{ fecha: '2026-11-20', aciertos: 5, total: 10, semilla: 3 }] },
  etapas: {},
  diapositivas: {},
};
const OTRO = {
  version: 1,
  subtemas: { 'e0-beta-uno': { estado: 'completado', fecha: '2026-11-25' }, 'e0-beta-dos': { estado: 'completado', fecha: '2026-11-26' }, 'ya-no-existe': { estado: 'completado', fecha: '2026-11-26' } },
  cuestionarios: { 'e0-beta': [{ fecha: '2026-11-21', aciertos: 10, total: 11, semilla: 4, falladas: ['q3'] }, { fecha: '2026-11-22', aciertos: 6, total: 11, semilla: 5, falladas: ['q1', 'q2', 'q3', 'q4', 'q5'] }], 'unidad-borrada': [{ fecha: '2026-11-21', aciertos: 1, total: 1, semilla: 4 }] },
  etapas: { e0: { pruebaDeEtapa: 'aprobada', fecha: '2026-11-27' } },
  diapositivas: { 'e0-beta-uno': 3 },
};

try {
  console.log(`Navegador: ${navegador.version}`);

  titulo('Guardar intentos');
  const p = await pestana();
  await p.ir(UNIDAD);
  await p.evaluar('localStorage.clear()');
  await p.ir(UNIDAD);
  let h = await historial(p);
  comprobar('sin intentos', h.vacio === 'Todavía sin intentos.' && h.mejor === null && h.ultimo === null);

  await p.ir(QUIZ);
  await p.empezar();
  await responder(p, () => true, 5);
  comprobar('a mitad de camino no se guarda nada', (await crudo(p)) === null);
  await p.ir(UNIDAD);
  comprobar('al salir sin terminar sigue sin intentos', (await historial(p)).vacio !== null);

  await p.ir(QUIZ);
  await p.empezar();
  const uno = await responder(p, (n) => n > 2);
  comprobar('al terminar avisa que se guardó', uno.mensaje === 'Intento guardado en tu historial.', uno.mensaje);
  let doc = await guardado(p);
  let intentos = doc.cuestionarios['e0-beta'];
  comprobar('un intento con fecha, aciertos, total, semilla y falladas', intentos?.length === 1 && intentos[0].fecha === hoy && intentos[0].aciertos === 9 && intentos[0].total === 11 && intentos[0].falladas.join() === 'q1,q2' && Number.isInteger(intentos[0].semilla), JSON.stringify(intentos));
  const reproducidos = uno.preguntas.map((q) => mezclarOpciones(q.opciones, intentos[0].semilla, q.id).map((o) => o.id).join(''));
  comprobar('la semilla guardada reproduce el orden de las 11 preguntas', reproducidos.join() === uno.ordenes.join(), `${uno.ordenes[0]} ${uno.ordenes[1]}`);
  comprobar('no cambia el estado de ningún subtema ni de etapa', Object.keys(doc.subtemas).length === 0 && Object.keys(doc.etapas).length === 0);

  await p.clic('[data-repetir]');
  await responder(p, (n) => n > 6);
  intentos = (await guardado(p)).cuestionarios['e0-beta'];
  comprobar('"Repetir" guarda un segundo intento con otra semilla', intentos.length === 2 && intentos[1].aciertos === 5 && intentos[1].semilla !== intentos[0].semilla, intentos.map((i) => i.aciertos).join());

  await p.ir(UNIDAD);
  h = await historial(p);
  comprobar('mejor y último', h.vacio === null && h.mejor === `Toda la unidad — 9 de 11 aciertos (81 %) · ${legible}` && h.mejores.length === 1 && h.ultimo === `5 de 11 aciertos (45 %) · ${legible} · Toda la unidad`, `${h.mejor} / ${h.ultimo}`);
  comprobar('historial cerrado, con los dos, del más nuevo al más viejo', !h.desplegado && h.cantidad === '2' && h.lista.length === 2 && h.lista[0].startsWith('5 de') && h.lista[1].startsWith('9 de'), h.lista.join(' | '));
  await p.clic('[data-historial] summary');
  comprobar('se despliega', (await historial(p)).desplegado);
  await p.recargar();
  comprobar('sobrevive a recargar', (await historial(p)).mejor === `Toda la unidad — 9 de 11 aciertos (81 %) · ${legible}`);
  comprobar('los subtemas siguen "No iniciado"', await p.evaluar(`[...document.querySelectorAll('[data-estado-subtema]')].every((e) => e.textContent.trim() === 'No iniciado')`));
  await p.ir(`${sitio.url}/unidades/e0-alfa`);
  comprobar('el historial es de cada unidad', (await historial(p)).vacio !== null);

  titulo('Exportar');
  await p.ir(UNIDAD);
  let e = await exportar(p);
  comprobar('descarga un solo archivo con la fecha en el nombre', e.nombres.join() === `progreso-formacion-${hoy}.json`, e.nombres.join());
  comprobar('el archivo es el progreso completo', e.texto !== null && JSON.stringify(JSON.parse(e.texto)) === (await crudo(p)));
  comprobar('avisa lo que descargó', e.estado === `Se descargó progreso-formacion-${hoy}.json (registros: 2).`, e.estado);
  const exportado = e.texto;

  titulo('Importar: archivos que se rechazan');
  await poner(p, BASE);
  await p.ir(UNIDAD);
  const antes = await crudo(p);
  const rechazos = [
    ['vacio.json', '', 'El archivo está vacío.'],
    ['cortado.json', exportado.slice(0, 50), 'dañado o incompleto'],
    ['binario.json', Buffer.from([0x89, 0x50, 0x4e, 0x47, 0, 1, 2, 3]), 'dañado o incompleto'],
    ['otra-version.json', JSON.stringify({ ...BASE, version: 2 }), 'otra versión del formato ("version": 2)'],
    ['ajeno.json', '{"hola":1}', 'le falta el campo "version"'],
    ['solo-version.json', '{"version":1}', 'le falta "subtemas"'],
    ['tipo-malo.json', JSON.stringify({ ...BASE, cuestionarios: { 'e0-beta': [{ fecha: '2026-11-20', aciertos: '5', total: 10, semilla: 3 }] } }), 'cuestionarios → e0-beta, intento 1'],
    ['enorme.json', `{"version":1,"x":"${'a'.repeat(5 * 1024 * 1024)}"}`, 'demasiado grande'],
  ];
  for (const [nombre, contenido, motivo] of rechazos) {
    const d = await importar(p, nombre, contenido);
    comprobar(`${nombre}: "No se importó nada" con el motivo, sin opción de reemplazar`, d.abierto && d.modal && d.titulo === 'No se importó nada' && d.mensaje.includes(motivo) && d.mensaje.endsWith('Tu progreso no cambió.') && !d.confirmar && d.cerrar === 'Cerrar' && d.tabla === null && d.foco === 'cerrar', d.mensaje);
    await cerrar(p);
    comprobar(`${nombre}: lo guardado quedó idéntico y el foco vuelve a "Importar"`, (await crudo(p)) === antes && (await dialogo(p)).foco === 'importar');
  }
  comprobar('no se creó ninguna copia', await p.evaluar(`Object.keys(localStorage).join()`) === CLAVE);

  titulo('Importar: archivo válido, con ids que no existen y campos de más');
  const conExtras = { ...OTRO, comentario: 'x', subtemas: { ...OTRO.subtemas, 'e0-beta-uno': { ...OTRO.subtemas['e0-beta-uno'], nota: 'x' } } };
  let d = await importar(p, 'campos-de-mas.json', JSON.stringify(conExtras));
  comprobar('pide confirmación, con el foco en "Cancelar"', d.titulo === '¿Reemplazar tu progreso?' && d.confirmar && d.cerrar === 'Cancelar' && d.foco === 'cerrar' && d.mensaje.includes('campos-de-mas.json'), d.mensaje);
  comprobar('muestra lo que se reemplaza', d.tabla === 'subtemas:1>2 intentos:1>2 etapas:0>1 diapositivas:0>1', d.tabla);
  comprobar('informa registros, descartados y campos ignorados', d.notas[0] === 'Registros a importar: 6. Descartados por id inexistente: 2.' && d.notas.some((n) => n === 'Se ignoran campos que este portal no usa: comentario, subtemas → nota.'), d.notas.join(' / '));
  comprobar('antes de confirmar no cambió nada', (await crudo(p)) === antes);
  await p.captura(`${capturas}/1280-confirmar.png`);
  await cerrar(p);
  comprobar('"Cancelar" no cambia nada', (await crudo(p)) === antes && !(await dialogo(p)).abierto);
  await importar(p, 'campos-de-mas.json');
  comprobar('el mismo archivo se puede volver a elegir', (await dialogo(p)).abierto);
  await p.tecla('Escape');
  await esperar(200);
  comprobar('Esc cancela sin cambiar nada y devuelve el foco', (await crudo(p)) === antes && !(await dialogo(p)).abierto && (await dialogo(p)).foco === 'importar');

  await importar(p, 'campos-de-mas.json');
  const global = await p.evaluar(`document.querySelector('[data-global="porcentaje"]').textContent`);
  await p.clic('[data-portatil-confirmar]');
  d = await dialogo(p);
  comprobar('confirma e informa cuántos entraron y cuántos se descartaron', d.titulo === 'Progreso importado' && d.mensaje === 'Registros importados: 6. Descartados por id inexistente: 2.' && !d.confirmar, d.mensaje);
  doc = await guardado(p);
  comprobar('lo guardado es el archivo, sin lo descartado ni lo ignorado', Object.keys(doc.subtemas).join() === 'e0-beta-uno,e0-beta-dos' && !('nota' in doc.subtemas['e0-beta-uno']) && !('comentario' in doc) && Object.keys(doc.cuestionarios).join() === 'e0-beta' && doc.etapas.e0.pruebaDeEtapa === 'aprobada', JSON.stringify(doc).slice(0, 120));
  await cerrar(p);
  h = await historial(p);
  comprobar('la página se actualiza sin recargar', h.cantidad === '2' && h.mejor === 'Toda la unidad — 10 de 11 aciertos (90 %) · 21/11/2026' && h.ultimo === '6 de 11 aciertos (54 %) · 22/11/2026', `${h.mejor} / ${h.ultimo}`);
  comprobar('el avance global cambió', (await p.evaluar(`document.querySelector('[data-global="porcentaje"]').textContent`)) !== global);
  await p.recargar();
  comprobar('lo importado sobrevive a recargar', (await historial(p)).cantidad === '2');

  titulo('Ida y vuelta, y otra pestaña');
  e = await exportar(p);
  const vuelta = e.texto;
  const q = await pestana();
  await q.ir(UNIDAD);
  await p.evaluar('localStorage.clear()');
  await p.ir(UNIDAD);
  await importar(p, 'vuelta.json', vuelta);
  await p.clic('[data-portatil-confirmar]');
  comprobar('exportar, borrar e importar deja lo mismo', (await crudo(p)) === JSON.stringify(JSON.parse(vuelta)));
  await cerrar(p);
  await q.enviar('Page.bringToFront');
  await esperar(500);
  comprobar('otra pestaña abierta se actualiza sola', (await historial(q)).cantidad === '2');
  await p.enviar('Page.bringToFront');
  await importar(p, 'bom.json', `﻿${vuelta}`);
  comprobar('un archivo con marca de orden de bytes se acepta', (await dialogo(p)).confirmar);
  await cerrar(p);
  juntar(q);

  titulo('Teclado');
  await p.ir(UNIDAD);
  let llego = false;
  for (let i = 0; i < 12 && !llego; i++) { await p.tecla('Tab'); llego = await p.evaluar(`document.activeElement.dataset.portatilAccion === 'exportar'`); }
  comprobar('con Tab se llega a "Exportar progreso"', llego);
  await p.tecla('Tab');
  comprobar('y después a "Importar progreso"', await p.evaluar(`document.activeElement.dataset.portatilAccion === 'importar'`));
  const selector = p.evento('Page.fileChooserOpened');
  await p.tecla('Enter');
  const { backendNodeId } = await selector;
  comprobar('Enter abre el selector de archivos', !!backendNodeId);
  await p.enviar('DOM.setFileInputFiles', { files: [path.join(archivos, 'campos-de-mas.json')], backendNodeId });
  await esperar(500);
  const focos = [];
  for (let i = 0; i < 4; i++) { focos.push((await dialogo(p)).foco); await p.tecla('Tab'); }
  comprobar('el foco recorre solo los botones del diálogo', focos.includes('cerrar') && focos.includes('confirmar') && focos.every((f) => ['cerrar', 'confirmar', 'BODY'].includes(f)), focos.join());
  await p.tecla('Escape');

  titulo('Anchos 390, 768 y 1280');
  for (const ancho of [390, 768, 1280]) {
    await p.tamano(ancho, 844);
    await poner(p, OTRO);
    for (const ruta of [UNIDAD, QUIZ, `${sitio.url}/roadmap`]) {
      await p.ir(ruta);
      // Hasta 768 px los botones de progreso están dentro del menú (M5).
      if (ancho <= 768) await p.clic('[data-menu-abrir]');
      const m = await p.evaluar(`({ d: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        chicos: [...document.querySelectorAll('[data-portatil] > button, [data-historial] summary')].filter((b) => b.getClientRects().length && b.getBoundingClientRect().height < 43.5).length,
        botones: [...document.querySelectorAll('[data-portatil] > button')].filter((b) => b.getClientRects().length).length })`);
      comprobar(`${ancho} ${ruta.slice(sitio.url.length)}: botones a la vista, 44 px y sin desplazamiento`, m.d <= 0 && m.chicos === 0 && m.botones >= 2, JSON.stringify(m));
    }
    await p.ir(UNIDAD);
    await p.clic('[data-historial] summary');
    await p.captura(`${capturas}/${ancho}-unidad.png`, true);
    if (ancho <= 768) await p.clic('[data-menu-abrir]');
    d = await importar(p, 'ancho.json', JSON.stringify({ ...conExtras, ['campo-larguisimo-' + 'x'.repeat(80)]: 1 }));
    comprobar(`${ancho}: el diálogo entra en la pantalla, con botones de 44 px`, d.entra && d.chicos === 0 && await p.evaluar(`(() => { const x = document.querySelector('[data-portatil-dialogo]'); return x.scrollWidth <= x.clientWidth; })()`));
    const alturas = await p.evaluar(`[...document.querySelectorAll('[data-portatil-dialogo] thead th + th')].map((t) => { const r = document.createRange(); r.selectNodeContents(t); return r.getClientRects().length; })`);
    comprobar(`${ancho}: los encabezados de la tabla no se parten`, alturas.length === 2 && alturas.every((n) => n === 1), alturas.join());
    await p.captura(`${capturas}/${ancho}-dialogo.png`);
    await cerrar(p);
  }
  await p.tamano(1280, 800);
  juntar(p);

  titulo('Almacenamiento bloqueado');
  const b = await pestana({ antes: "Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('no', 'SecurityError'); } });" });
  await b.ir(QUIZ);
  await b.empezar();
  const bloqueado = await responder(b, () => true);
  comprobar('el cuestionario funciona y dice que no se guardó', bloqueado.mensaje === 'Este intento no se pudo guardar.' && await b.evaluar(`document.querySelector('[data-puntaje]').textContent === 'Resultado: 11 de 11 aciertos'`));
  comprobar('aviso general de almacenamiento', await b.evaluar(`document.querySelector('[data-aviso-progreso]').innerText.includes('no deja guardar')`));
  e = await exportar(b);
  comprobar('se puede exportar lo hecho en la página, y lo dice', e.texto !== null && JSON.parse(e.texto).cuestionarios['e0-beta'].length === 1 && e.estado.includes('no deja guardar'), e.estado);
  d = await importar(b, 'vuelta.json');
  await b.clic('[data-portatil-confirmar]');
  d = await dialogo(b);
  comprobar('importar avisa que no se pudo y no cambia nada', d.titulo === 'No se importó nada' && d.mensaje.includes('bloqueado o lleno'), d.mensaje);
  await cerrar(b);
  juntar(b);

  titulo('Almacenamiento lleno');
  await p.enviar('Page.bringToFront');
  await poner(p, BASE);
  const previo = await crudo(p);
  const l = await pestana({ antes: "Storage.prototype.setItem = function () { throw new DOMException('lleno', 'QuotaExceededError'); };" });
  await l.ir(QUIZ);
  await l.empezar();
  const lleno = await responder(l, () => true);
  comprobar('dice que no se guardó y avisa', lleno.mensaje === 'Este intento no se pudo guardar.' && await l.evaluar(`document.querySelector('[data-aviso-progreso]').innerText.includes('No se pudo guardar el progreso')`));
  comprobar('lo guardado antes sigue intacto', (await crudo(l)) === previo);
  await l.ir(UNIDAD);
  comprobar('al volver a la unidad se ve el historial anterior', (await historial(l)).cantidad === '1');
  await importar(l, 'vuelta.json');
  await l.clic('[data-portatil-confirmar]');
  d = await dialogo(l);
  // Desde M5 (parte C) lo primero que falla con el almacenamiento lleno es la copia: se avisa y se pide confirmar.
  comprobar('lleno: se avisa que no hay lugar para la copia y no cambia nada', d.titulo === 'No hay lugar para la copia' && (await crudo(l)) === previo);
  await l.clic('[data-portatil-confirmar]');
  d = await dialogo(l);
  comprobar('importar falla sin tocar nada, ni guardado ni a la vista', d.titulo === 'No se importó nada' && (await crudo(l)) === previo && (await historial(l)).cantidad === '1', d.mensaje);
  await cerrar(l);
  juntar(l);

  titulo('Progreso guardado dañado');
  await p.enviar('Page.bringToFront');
  await p.evaluar('localStorage.clear()');
  await poner(p, '{roto');
  await p.ir(UNIDAD);
  rmSync(descargas, { recursive: true, force: true }); mkdirSync(descargas);
  await p.clic('[data-portatil-accion="exportar"]');
  d = await dialogo(p);
  comprobar('exportar no descarga nada y lo explica', d.titulo === 'No se exportó nada' && readdirSync(descargas).length === 0, d.mensaje);
  await cerrar(p);
  comprobar('el foco vuelve a "Exportar"', (await dialogo(p)).foco === 'exportar');
  d = await importar(p, 'vuelta.json');
  comprobar('al importar avisa que se hará una copia', d.notas.some((n) => n.includes('se copia antes de reemplazarlo')), d.notas.join(' / '));
  await p.clic('[data-portatil-confirmar]');
  comprobar('importa y deja la copia de lo dañado', await p.evaluar(`Object.keys(localStorage).filter((k) => k.includes('respaldo')).map((k) => localStorage.getItem(k)).join()`) === '{roto' && (await guardado(p)).cuestionarios['e0-beta'].length === 2);
  await cerrar(p);
  await p.evaluar('localStorage.clear()');
  await poner(p, '{roto');
  await p.ir(QUIZ);
  await p.empezar();
  await responder(p, () => true);
  comprobar('terminar un cuestionario copia lo dañado y guarda el intento', await p.evaluar(`Object.keys(localStorage).filter((k) => k.includes('respaldo')).length`) === 1 && (await guardado(p)).cuestionarios['e0-beta'].length === 1);
  await poner(p, { version: 1, cuestionarios: { 'e0-beta': [{ fecha: '2026-11-20', aciertos: 5, total: 10, semilla: 3 }, { roto: true }] } });
  await p.ir(UNIDAD);
  e = await exportar(p);
  comprobar('con una parte dañada exporta lo legible y lo dice', e.texto !== null && JSON.parse(e.texto).cuestionarios['e0-beta'].length === 1 && e.estado.includes('No incluye lo que no se pudo leer (1).'), e.estado);

  titulo('Sin JavaScript');
  const s = await pestana({ sinScript: true });
  await s.ir(UNIDAD);
  comprobar('sin botones de exportar e importar; el historial dice "Todavía sin intentos."', await s.evaluar(`document.querySelector('[data-portatil]').getClientRects().length === 0 && document.querySelector('[data-sin-intentos]').getClientRects().length > 0 && [...document.querySelectorAll('[data-con-intentos]')].every((x) => !x.getClientRects().length)`));
  juntar(s);

  titulo('Errores y pedidos');
  juntar(p);
  comprobar('sin errores en la consola', errores.length === 0, errores.slice(0, 3).join(' | '));
  const externos = [...new Set(pedidos.filter((u) => !u.startsWith(sitio.url) && !u.startsWith('data:') && !u.startsWith('blob:') && u !== 'about:blank'))];
  comprobar('sin cargas desde internet', externos.length === 0, externos.join(' '));
} finally {
  navegador.cerrar();
  sitio.cerrar();
}
process.exit(resumen() ? 1 : 0);
