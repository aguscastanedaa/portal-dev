// C6: recorrido completo de E0 con los datos reales (sitio compilado del repositorio), de punta a punta:
// 9 subtemas completados -> «Lista para la prueba» -> aprobar -> deshacer -> aviso en E1 -> exportar, vaciar e importar.
import { mkdirSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { abrirNavegador, esperar, informe, PERFILES, REPO, servir } from './cdp.mjs';

const { parse } = await import(pathToFileURL(`${REPO}/node_modules/yaml/dist/index.js`).href);
const CLAVE = 'formacion.progreso.v1';

// Los 9 subtemas reales de E0, leídos de los datos (no de una lista escrita acá).
const subtemas = [];
for (const unidad of readdirSync(`${REPO}/content/unidades`).filter((n) => n.startsWith('e0-'))) {
  const carpeta = `${REPO}/content/unidades/${unidad}/subtemas`;
  let ids = [];
  try { ids = readdirSync(carpeta); } catch { continue; }
  for (const id of ids) {
    const m = /^---\n([\s\S]*?)\n---/.exec(readFileSync(`${carpeta}/${id}/subtema.md`, 'utf8'));
    const datos = parse(m[1]);
    subtemas.push({ unidad, id, opcional: datos.opcional === true });
  }
}
const obligatorios = subtemas.filter((s) => !s.opcional);

const descargas = path.join(tmpdir(), `portal-navegador-c6-${process.pid}`);
rmSync(descargas, { recursive: true, force: true });
mkdirSync(descargas, { recursive: true });

const sitio = await servir(REPO);
const navegador = await abrirNavegador(path.join(PERFILES, 'perfil-c6'));
const { comprobar, resumen } = informe();
const hoy = (() => { const d = new Date(); const dos = (n) => String(n).padStart(2, '0'); return `${dos(d.getDate())}/${dos(d.getMonth() + 1)}/${d.getFullYear()}`; })();

try {
  console.log(`Navegador: ${navegador.version}`);
  const p = await navegador.pestana();
  const { evaluar, ir, clic } = p;
  await p.enviar('Page.setDownloadBehavior', { behavior: 'allow', downloadPath: descargas });
  await p.enviar('DOM.enable');
  await p.enviar('Page.setInterceptFileChooserDialog', { enabled: true });

  // Lectura de lo que se ve en la página de una etapa.
  const visible = (sel) => `[...document.querySelectorAll(${JSON.stringify(sel)})].some((e) => e.getClientRects().length > 0)`;
  const etapa = () => evaluar(`(() => {
    const v = (sel) => [...document.querySelectorAll(sel)].some((e) => e.getClientRects().length > 0);
    const t = (sel) => document.querySelector(sel)?.textContent.replace(/\\s+/g, ' ').trim();
    return { estado: t('[data-estado-etapa="e0"]'), prueba: t('[data-prueba="e0"] [data-campo="estado"]'), avance: t('[data-avance="e0"]'),
      lista: v('[data-prueba="e0"] [data-campo="lista"]'), aprobar: v('[data-prueba="e0"] [data-accion="aprobar"]'), deshacer: v('[data-prueba="e0"] [data-accion="deshacer"]'),
      global: t('[data-global="porcentaje"]'), unidades: [...document.querySelectorAll('[data-estado-unidad]')].map((e) => e.textContent.trim()) };
  })()`);
  const aviso = async (urlEtapa) => {
    await ir(`${sitio.url}/etapas/${urlEtapa}`);
    return evaluar(`(() => {
      const li = document.querySelector('[data-requisito="e0"]');
      const v = (e) => !!e && e.getClientRects().length > 0;
      return { pendiente: v(li.querySelector('[data-si="pendiente"]')), textoPendiente: li.querySelector('[data-si="pendiente"]').textContent.replace(/\\s+/g, ' ').trim(),
        aprobada: v(li.querySelector('[data-si="aprobada"]')), alguno: v(document.querySelector('[data-si="alguno-pendiente"]')) };
    })()`);
  };
  const guardado = () => evaluar(`JSON.parse(localStorage.getItem('${CLAVE}') ?? 'null')`);

  console.log(`\n== Datos reales: ${subtemas.length} subtemas de E0 (${obligatorios.length} obligatorios)`);
  comprobar('E0 tiene 9 subtemas escritos, todos obligatorios', subtemas.length === 9 && obligatorios.length === 9, `${subtemas.length} / ${obligatorios.length}`);

  console.log('\n== Progreso vacío');
  await ir(`${sitio.url}/etapas/e0`);
  await evaluar('localStorage.clear()');
  await ir(`${sitio.url}/etapas/e0`);
  let e = await etapa();
  comprobar('E0 vacía: estado «No iniciada», prueba «Pendiente», sin «Lista para la prueba» y sin botones de deshacer', e.estado === 'No iniciada' && e.prueba === 'Pendiente' && !e.lista && !e.deshacer && e.aprobar, JSON.stringify(e));
  comprobar('E0 vacía: el avance dice 0 de 9', /\b0 de 9\b/.test(e.avance), e.avance);
  let a = await aviso('e1');
  comprobar('E1 con E0 sin aprobar: aviso «Requiere E0 aprobada» y «Podés leer igual esta etapa»', a.pendiente && /Requiere E0 aprobada/.test(a.textoPendiente) && !a.aprobada && a.alguno, JSON.stringify(a));
  comprobar('sin progreso guardado todavía', (await guardado()) === null);

  console.log('\n== Marcar los 9 subtemas como completados (uno por uno, desde su página)');
  for (const [i, s] of subtemas.entries()) {
    await ir(`${sitio.url}/unidades/${s.unidad}/${s.id}`);
    const opcion = `[data-selector-subtema="${s.id}"] input[type="radio"][value="completado"]`;
    await clic(opcion);
    const estado = await evaluar(`document.querySelector('[data-estado-subtema="${s.id}"]').textContent.trim()`);
    comprobar(`${i + 1} de 9: ${s.id} queda «Completado»`, estado === 'Completado', estado);
    if (i === subtemas.length - 2) {
      await ir(`${sitio.url}/etapas/e0`);
      e = await etapa();
      comprobar('con 8 de 9 todavía no aparece «Lista para la prueba»', !e.lista && e.estado === 'En práctica' && /\b8 de 9\b/.test(e.avance), JSON.stringify(e));
    }
  }
  const doc = await guardado();
  comprobar('el progreso guardado tiene los 9 subtemas completados, con fecha', Object.keys(doc.subtemas).length === 9 && Object.values(doc.subtemas).every((x) => x.estado === 'completado' && /^\d{4}-\d{2}-\d{2}$/.test(x.fecha)) && subtemas.every((s) => doc.subtemas[s.id]), Object.keys(doc.subtemas).length);

  console.log('\n== «Lista para la prueba»');
  await ir(`${sitio.url}/etapas/e0`);
  e = await etapa();
  comprobar('aparece «Lista para la prueba», con el botón de aprobar y sin el de deshacer', e.lista && e.aprobar && !e.deshacer && e.prueba === 'Pendiente', JSON.stringify(e));
  comprobar('el avance dice 9 de 9 y la etapa está «En práctica», no aprobada', /\b9 de 9\b/.test(e.avance) && e.estado === 'En práctica', `${e.avance} | ${e.estado}`);
  comprobar('las dos unidades de E0 figuran como completadas', e.unidades.filter((u) => /Completada/.test(u)).length === 2, e.unidades.join(' | '));
  a = await aviso('e1');
  comprobar('sin aprobar la prueba, E1 sigue avisando «Requiere E0 aprobada»', a.pendiente && !a.aprobada, JSON.stringify(a));

  console.log('\n== Aprobar la prueba');
  await ir(`${sitio.url}/etapas/e0`);
  await clic('[data-prueba="e0"] [data-accion="aprobar"]');
  e = await etapa();
  comprobar(`la etapa pasa a «Aprobada» y la prueba dice «Aprobada el ${hoy}»`, e.estado === 'Aprobada' && e.prueba === `Aprobada el ${hoy}`, `${e.estado} | ${e.prueba}`);
  comprobar('desaparece «Lista para la prueba» y el botón de aprobar; aparece el de deshacer', !e.lista && !e.aprobar && e.deshacer, JSON.stringify(e));
  const foco = await evaluar(`document.activeElement?.dataset?.accion`);
  comprobar('el foco pasa al botón «Deshacer la aprobación»', foco === 'deshacer', String(foco));
  await ir(`${sitio.url}/etapas/e0`);
  e = await etapa();
  comprobar('al recargar la página sigue aprobada, con la fecha', e.estado === 'Aprobada' && e.prueba === `Aprobada el ${hoy}`, e.prueba);
  await ir(`${sitio.url}/roadmap`);
  const fila = await evaluar(`document.querySelector('[data-estado-etapa="e0"]').textContent.trim()`);
  comprobar('el roadmap muestra E0 como «Aprobada»', fila === 'Aprobada', fila);
  a = await aviso('e1');
  comprobar('con E0 aprobada, E1 ya no avisa: muestra «aprobada» y no el aviso', !a.pendiente && a.aprobada && !a.alguno, JSON.stringify(a));

  console.log('\n== Deshacer');
  await ir(`${sitio.url}/etapas/e0`);
  await clic('[data-prueba="e0"] [data-accion="deshacer"]');
  e = await etapa();
  comprobar('vuelve el estado anterior: «En práctica», prueba «Pendiente», «Lista para la prueba» y botón de aprobar', e.estado === 'En práctica' && e.prueba === 'Pendiente' && e.lista && e.aprobar && !e.deshacer, JSON.stringify(e));
  comprobar('el foco vuelve al botón de aprobar', (await evaluar(`document.activeElement?.dataset?.accion`)) === 'aprobar');
  const despues = await guardado();
  comprobar('lo guardado conserva los 9 subtemas y ya no tiene la aprobación', Object.keys(despues.subtemas).length === 9 && !despues.etapas?.e0, JSON.stringify(despues.etapas));
  a = await aviso('e1');
  comprobar('E1 vuelve a avisar «Requiere E0 aprobada»', a.pendiente && !a.aprobada && a.alguno, JSON.stringify(a));

  console.log('\n== Exportar, vaciar e importar');
  await ir(`${sitio.url}/etapas/e0`);
  await clic('[data-prueba="e0"] [data-accion="aprobar"]');
  const antes = await guardado();
  comprobar('antes de exportar: 9 subtemas completados y E0 aprobada', Object.keys(antes.subtemas).length === 9 && antes.etapas.e0?.pruebaDeEtapa === 'aprobada', JSON.stringify(antes.etapas));
  await clic('[data-portatil-accion="exportar"]');
  let nombre;
  for (let i = 0; i < 50 && !nombre; i++) { await esperar(100); nombre = readdirSync(descargas).find((n) => n.endsWith('.json')); }
  comprobar('se descargó un archivo .json', !!nombre, nombre);
  const archivo = JSON.parse(readFileSync(path.join(descargas, nombre), 'utf8'));
  const dentro = archivo.progreso ?? archivo;
  comprobar('el archivo exportado trae los 9 subtemas y la aprobación de E0', Object.keys(dentro.subtemas ?? {}).length === 9 && dentro.etapas?.e0?.pruebaDeEtapa === 'aprobada', Object.keys(archivo).join(','));

  await evaluar('localStorage.clear()');
  await ir(`${sitio.url}/etapas/e0`);
  e = await etapa();
  comprobar('vaciado el progreso, E0 vuelve a «No iniciada», «Pendiente», 0 de 9', e.estado === 'No iniciada' && e.prueba === 'Pendiente' && /\b0 de 9\b/.test(e.avance) && !e.lista, JSON.stringify(e));
  a = await aviso('e1');
  comprobar('vacío, E1 avisa «Requiere E0 aprobada»', a.pendiente && !a.aprobada, JSON.stringify(a));

  await ir(`${sitio.url}/etapas/e0`);
  const selector = p.evento('Page.fileChooserOpened');
  await clic('[data-portatil-accion="importar"]');
  await p.enviar('DOM.setFileInputFiles', { files: [path.join(descargas, nombre)], backendNodeId: (await selector).backendNodeId });
  await esperar(500);
  await clic('[data-portatil-confirmar]');
  const mensaje = await evaluar(`document.querySelector('[data-portatil-mensaje]').textContent`);
  comprobar('importa los registros sin descartar nada', /Descartados por id inexistente: 0\./.test(mensaje) && /Registros importados: 10\./.test(mensaje), mensaje);
  await ir(`${sitio.url}/etapas/e0`);
  e = await etapa();
  comprobar(`todo vuelve: E0 «Aprobada», «Aprobada el ${hoy}», 9 de 9`, e.estado === 'Aprobada' && e.prueba === `Aprobada el ${hoy}` && /\b9 de 9\b/.test(e.avance), JSON.stringify(e));
  const vuelto = await guardado();
  comprobar('lo guardado es igual a lo que había antes de exportar', JSON.stringify(vuelto) === JSON.stringify(antes), '');
  a = await aviso('e1');
  comprobar('E1 ya no avisa después de importar', !a.pendiente && a.aprobada, JSON.stringify(a));
  await ir(`${sitio.url}/unidades/${subtemas[0].unidad}/${subtemas[0].id}`);
  const uno = await evaluar(`document.querySelector('[data-estado-subtema="${subtemas[0].id}"]').textContent.trim()`);
  comprobar('un subtema importado figura «Completado» en su página', uno === 'Completado', uno);

  console.log('\n== Errores y pedidos');
  comprobar('sin errores en la consola', p.errores.length === 0, p.errores.slice(0, 3).join(' | '));
  const externos = [...new Set(p.pedidos.filter((u) => !u.startsWith(sitio.url) && !u.startsWith('data:') && !u.startsWith('blob:') && u !== 'about:blank'))];
  comprobar('sin cargas desde internet', externos.length === 0, externos.join(' '));
} finally {
  navegador.cerrar();
  sitio.cerrar();
  rmSync(descargas, { recursive: true, force: true });
}
process.exit(resumen() ? 1 : 0);
