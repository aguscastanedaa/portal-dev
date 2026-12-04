// Cuestionario real de e0-terminal sobre el sitio compilado del repositorio.
import { existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { abrirNavegador, esperar, informe, PERFILES, REPO, servir } from './cdp.mjs';

const repo = REPO;
const [trabajo, capturas] = process.argv.slice(2);
const { parse } = await import(pathToFileURL(`${repo}/node_modules/yaml/dist/index.js`).href);
const real = parse(readFileSync(`${repo}/content/unidades/e0-terminal/cuestionario.yaml`, 'utf8'));
const descargas = path.join(trabajo, 'descargas-real');
rmSync(descargas, { recursive: true, force: true });
mkdirSync(descargas, { recursive: true });

const sitio = await servir(repo, 4335);
const navegador = await abrirNavegador(path.join(PERFILES, 'perfil-m4c'), 9341);
const { comprobar, resumen } = informe();
const SUBTEMA = `${sitio.url}/unidades/e0-terminal/e0-terminal-shell-basico`;
const UNIDAD = `${sitio.url}/unidades/e0-terminal`;
const CLAVE = 'formacion.progreso.v1';

try {
  console.log(`Navegador: ${navegador.version}`);
  const p = await navegador.pestana();
  await p.enviar('Page.setDownloadBehavior', { behavior: 'allow', downloadPath: descargas });
  await p.enviar('DOM.enable');
  await p.enviar('Page.setInterceptFileChooserDialog', { enabled: true });
  await p.ir(SUBTEMA);
  await p.evaluar('localStorage.clear()');
  await p.ir(SUBTEMA);
  const tarjeta = await p.evaluar(`document.querySelector('[aria-labelledby="titulo-cuestionario"]').innerText.replace(/\\s+/g, ' ')`);
  comprobar('el subtema enlaza el cuestionario de la unidad', tarjeta.includes(`Es de toda la unidad: ${real.preguntas.length} preguntas, ${real.preguntas.filter((q) => q.subtema === 'e0-terminal-shell-basico').length} de este subtema. Solo repaso.`), tarjeta);
  await p.clic('[aria-labelledby="titulo-cuestionario"] a');
  await p.empezar();
  await esperar(600);
  comprobar('se abre el cuestionario', await p.evaluar(`location.pathname + location.search`) === '/unidades/e0-terminal/cuestionario?desde=e0-terminal-shell-basico');
  const { preguntas } = await p.evaluar(`JSON.parse(document.querySelector('[data-datos]').textContent)`);
  // El orden de las claves puede cambiar al cargar: se comparan los valores.
  const canonico = (v) => JSON.stringify(v, (_, x) => (x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.entries(x).sort(([a], [b]) => a.localeCompare(b))) : x));
  comprobar(`carga las ${real.preguntas.length} preguntas del archivo, con los mismos valores`, preguntas.length === real.preguntas.length && canonico(preguntas) === canonico(real.preguntas), canonico(preguntas) === canonico(real.preguntas) ? preguntas.length : canonico(preguntas).slice(0, 200) + ' / ' + canonico(real.preguntas).slice(0, 200));

  for (const ancho of [390, 768, 1280]) {
    await p.tamano(ancho, 844);
    await p.ir(`${sitio.url}/unidades/e0-terminal/cuestionario?desde=e0-terminal-shell-basico`);
    await p.empezar();
    // La primera bien, las otras dos mal.
    for (const [i, q] of preguntas.entries()) {
      const elegida = i === 0 ? q.correcta : q.opciones.find((o) => o.id !== q.correcta).id;
      const antes = await p.evaluar(`({ enunciado: document.querySelector('[data-vista=pregunta] [data-enunciado]').textContent, textos: [...document.querySelectorAll('[data-opciones] [data-texto]')].map((e) => e.textContent).sort(),
        d: document.documentElement.scrollWidth - document.documentElement.clientWidth })`);
      comprobar(`${ancho}, pregunta ${i + 1}: enunciado y opciones como en el archivo, sin desplazamiento`, antes.enunciado === q.enunciado && antes.textos.join('|') === q.opciones.map((o) => o.texto).sort().join('|') && antes.d <= 0, antes.d);
      await p.clic(`[data-opciones] label:has(input[value="${elegida}"])`);
      await p.clic('[data-confirmar]');
      const c = await p.evaluar(`({ veredicto: document.querySelector('[data-veredicto]').textContent, error: document.querySelector('[data-bloque-error]').hidden ? null : document.querySelector('[data-error]').textContent,
        explicacion: document.querySelector('[data-explicacion]').textContent, vista: document.querySelector('[data-cuestionario-app]').innerText,
        d: document.documentElement.scrollWidth - document.documentElement.clientWidth })`);
      const esperado = i === 0 ? null : q.opciones.find((o) => o.id === elegida).error;
      comprobar(`${ancho}, pregunta ${i + 1}: corrección, explicación y solo el error elegido`, c.veredicto.includes(i === 0 ? 'correcta' : 'incorrecta') && c.error === esperado && c.explicacion === q.explicacion && q.opciones.filter((o) => o.error && o.id !== elegida).every((o) => !c.vista.includes(o.error)) && c.d <= 0, c.veredicto);
      if (i === 1) await p.captura(`${capturas}/${ancho}-real-correccion.png`, true);
      await p.clic('[data-continuar]');
    }
    const r = await p.evaluar(`({ puntaje: document.querySelector('[data-puntaje]').textContent, fallas: document.querySelectorAll('[data-fallas] > li').length, guardado: document.querySelector('[data-guardado]').textContent,
      volver: [...document.querySelectorAll('.acciones a')].filter((x) => x.getClientRects().length).map((x) => x.getAttribute('href')), d: document.documentElement.scrollWidth - document.documentElement.clientWidth })`);
    comprobar(`${ancho}: resultado 1 de ${preguntas.length}, ${preguntas.length - 1} fallas, guardado y vuelta al subtema o la unidad`, r.puntaje === `Resultado: 1 de ${preguntas.length} aciertos` && r.fallas === preguntas.length - 1 && r.guardado === 'Intento guardado en tu historial.' && r.volver.join(' ') === '/unidades/e0-terminal/e0-terminal-shell-basico /unidades/e0-terminal' && r.d <= 0, r.puntaje);
    await p.captura(`${capturas}/${ancho}-real-resultado.png`, true);
  }

  const doc = await p.evaluar(`JSON.parse(localStorage.getItem('${CLAVE}'))`);
  comprobar('quedaron 3 intentos en e0-terminal, con las falladas', doc.cuestionarios['e0-terminal'].length === 3 && doc.cuestionarios['e0-terminal'].every((i) => i.falladas.join() === preguntas.slice(1).map((q) => q.id).join()), JSON.stringify(doc.cuestionarios['e0-terminal'][0]));
  comprobar('el subtema sigue sin estado', Object.keys(doc.subtemas).length === 0);
  await p.ir(UNIDAD);
  const h = await p.evaluar(`document.querySelector('[data-historial]').innerText.replace(/\\s+/g, ' ')`);
  comprobar('la unidad muestra mejor, último y 3 intentos', new RegExp(`Mejor resultado, por alcance: Toda la unidad — 1 de ${preguntas.length} aciertos \\(${Math.floor(100 / preguntas.length)} %\\).*Último: 1 de ${preguntas.length} aciertos.*historial \\(3\\)`).test(h), h);

  // Exportar e importar con los ids reales.
  await p.clic('[data-portatil-accion="exportar"]');
  let nombre;
  for (let i = 0; i < 50 && !nombre; i++) { await esperar(100); nombre = (await import('node:fs')).readdirSync(descargas).find((n) => n.endsWith('.json')); }
  comprobar('exporta el progreso real', !!nombre && existsSync(path.join(descargas, nombre)), nombre);
  const antes = await p.evaluar(`localStorage.getItem('${CLAVE}')`);
  await p.evaluar('localStorage.clear()');
  await p.ir(UNIDAD);
  const selector = p.evento('Page.fileChooserOpened');
  await p.clic('[data-portatil-accion="importar"]');
  await p.enviar('DOM.setFileInputFiles', { files: [path.join(descargas, nombre)], backendNodeId: (await selector).backendNodeId });
  await esperar(500);
  await p.clic('[data-portatil-confirmar]');
  const mensaje = await p.evaluar(`document.querySelector('[data-portatil-mensaje]').textContent`);
  comprobar('lo importa sin descartar nada', mensaje === 'Registros importados: 3. Descartados por id inexistente: 0.' && (await p.evaluar(`localStorage.getItem('${CLAVE}')`)) === antes, mensaje);

  comprobar('sin errores en la consola', p.errores.length === 0, p.errores.slice(0, 3).join(' | '));
  const externos = [...new Set(p.pedidos.filter((u) => !u.startsWith(sitio.url) && !u.startsWith('data:') && !u.startsWith('blob:') && u !== 'about:blank'))];
  comprobar('sin cargas desde internet', externos.length === 0, externos.join(' '));
} finally {
  navegador.cerrar();
  sitio.cerrar();
}
process.exit(resumen() ? 1 : 0);
