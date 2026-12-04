// Paso 3 sobre el subtema real: 25 diapositivas, cuadros, nota de la 19, fuentes, desborde y pantalla maximizada.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { abrirNavegador, esperar, informe, PERFILES, REPO, servir } from './cdp.mjs';

const repo = REPO;
const capturas = `${repo}/capturas/paso3`;
const sitio = await servir(repo, 4370);
const nav = await abrirNavegador(path.join(PERFILES, 'perfil-p3'), 9370);
const { comprobar, resumen } = informe();
const URL_SUBTEMA = `${sitio.url}/unidades/e0-terminal/e0-terminal-shell-basico`;
const md = readFileSync(`${repo}/content/unidades/e0-terminal/subtemas/e0-terminal-shell-basico/presentacion.md`, 'utf8');
const partes = md.split(/\n---\n/);
const esperadas = partes.map((p) => {
  const visible = p.split(/^Note:/m)[0];
  return { cuadros: [...visible.matchAll(/^> \[!([A-Z]+)\]$/gm)].map((m) => m[1]), enNota: [...(p.split(/^Note:/m)[1] ?? '').matchAll(/^> \[!([A-Z]+)\]$/gm)].map((m) => m[1]) };
});
const ROTULO = { MODELO: 'Modelo mental', ERROR: 'Error típico', EJEMPLO: 'Ejemplo', OJO: 'Ojo' };
const totalCuadros = esperadas.reduce((n, e) => n + e.cuadros.length + e.enNota.length, 0);

try {
  console.log(`Navegador: ${nav.version} · ${partes.length} diapositivas · ${totalCuadros} cuadros en el texto`);
  const p = await nav.pestana();
  const { evaluar, ir: irBase, clic, tecla, captura, tamano } = p;
  const ir = async (u) => { await irBase('about:blank'); await irBase(u); };

  const lectura = () => evaluar(`(() => {
    const s = [...document.querySelectorAll('[data-diapositiva]')].find((e) => e.getClientRects().length);
    const c = [...s.querySelectorAll('.cuadro')];
    return {
      n: Number(s.dataset.diapositiva),
      contador: document.querySelector('[data-visor-controles] [data-visor-contador]').textContent.trim(),
      faltan: document.querySelector('[data-visor-controles] [data-visor-faltan]').textContent.trim(),
      cuadros: c.map((x) => ({ clase: x.className.split(' ')[1], rotulo: x.querySelector('.cuadro-nombre').textContent, icono: x.querySelector('svg')?.getAttribute('aria-hidden'), alto: Math.round(x.getBoundingClientRect().height), ancho: Math.round(x.getBoundingClientRect().width), dentro: x.getBoundingClientRect().right <= innerWidth + 1 })),
      marcas: /\\[![A-Z]+\\]|\\{\\{/.test(s.innerText),
      desborde: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      palabras: s.querySelector('.markdown').innerText.trim().split(/\\s+/).length,
    };
  })()`);
  const nota = () => evaluar(`(() => { const e = document.querySelector('[data-visor-explicacion]'); const vis = [...e.querySelectorAll('.visor-nota')].filter((x) => x.getClientRects().length); return { abierta: !e.hidden, cuadros: vis.flatMap((v) => [...v.querySelectorAll('.cuadro-nombre')].map((x) => x.textContent)), salidas: vis.reduce((n, v) => n + v.querySelectorAll('.bloque-salida').length, 0), texto: e.innerText.length, desborde: e.scrollWidth - e.clientWidth }; })()`);

  for (const ancho of [1280, 768, 390]) {
    await tamano(ancho, ancho === 390 ? 844 : 800);
    await ir(URL_SUBTEMA);
    await evaluar(`localStorage.clear()`);
    await ir(URL_SUBTEMA);
    console.log(`\n== ${ancho} px · las ${partes.length} diapositivas`);
    let malCuadros = [], malNotas = [], desbordes = [], marcas = [], sinFaltan = [];
    for (let n = 1; n <= partes.length; n++) {
      const l = await lectura();
      if (l.n !== n || l.contador !== `${n} de ${partes.length}`) malCuadros.push(`${n}: contador ${l.contador}`);
      const quedan = partes.length - n;
      const faltanOk = quedan === 0 ? l.faltan === 'última' : quedan === 1 ? l.faltan === 'falta 1' : l.faltan === `faltan ${quedan}`;
      if (!faltanOk) sinFaltan.push(`${n}: ${l.faltan}`);
      const esp = esperadas[n - 1].cuadros;
      if (JSON.stringify(l.cuadros.map((c) => c.rotulo)) !== JSON.stringify(esp.map((t) => ROTULO[t]))) malCuadros.push(`${n}: ${l.cuadros.map((c) => c.rotulo)} ≠ ${esp.map((t) => ROTULO[t])}`);
      if (l.cuadros.some((c) => c.icono !== 'true' || !c.dentro)) malCuadros.push(`${n}: ícono o cuadro fuera de pantalla`);
      if (l.desborde > 0) desbordes.push(`${n}: ${l.desborde}`);
      if (l.marcas) marcas.push(n);
      await clic('[data-visor-accion="explicacion"]');
      const e = await nota();
      const espNota = esperadas[n - 1].enNota.map((t) => ROTULO[t]);
      if (!e.abierta || e.texto < 40 || JSON.stringify(e.cuadros) !== JSON.stringify(espNota) || e.desborde > 0) malNotas.push(`${n}: ${JSON.stringify(e)}`);
      await clic('[data-visor-accion="explicacion"]');
      if (n < partes.length) await clic('[data-visor-accion="siguiente"]');
    }
    comprobar('contador y cuadros de cada diapositiva coinciden con el texto (rótulo, ícono oculto, dentro de la pantalla)', malCuadros.length === 0, malCuadros.slice(0, 3).join(' | '));
    comprobar('"faltan N" correcto en las 25 (la última dice «última»)', sinFaltan.length === 0, sinFaltan.slice(0, 3).join(' | '));
    comprobar('la explicación ampliada abre en todas, con sus cuadros y sin desborde', malNotas.length === 0, malNotas.slice(0, 2).join(' | '));
    comprobar('la página no se desplaza en horizontal en ninguna', desbordes.length === 0, desbordes.slice(0, 5).join(' | '));
    comprobar('no queda ninguna marca [!…] ni {{…}} a la vista', marcas.length === 0, marcas.join());
  }

  console.log('\n== Diapositiva 19: salidas en la nota, que empieza cerrada');
  await tamano(1280, 800);
  await ir(URL_SUBTEMA);
  await evaluar(`localStorage.clear()`);
  await ir(URL_SUBTEMA);
  for (let n = 1; n < 19; n++) await clic('[data-visor-accion="siguiente"]');
  const v19 = await evaluar(`(() => { const s = [...document.querySelectorAll('[data-diapositiva]')].find((e) => e.getClientRects().length); return { n: Number(s.dataset.diapositiva), titulo: s.querySelector('h3, h4, h2')?.textContent, salidasVisibles: s.querySelectorAll('.bloque-salida').length, comandos: s.querySelectorAll('.bloque-comando').length, cerrada: document.querySelector('[data-visor-explicacion]').hidden, expandido: document.querySelector('[data-visor-accion="explicacion"]').getAttribute('aria-expanded') }; })()`);
  comprobar('la 19 no muestra ninguna salida en la diapositiva (3 bloques de comandos)', v19.n === 19 && v19.salidasVisibles === 0 && v19.comandos === 3, JSON.stringify(v19));
  comprobar('la explicación empieza cerrada', v19.cerrada === true && v19.expandido === 'false');
  await tecla('n');
  const n19 = await evaluar(`(() => { const e = document.querySelector('[data-visor-explicacion]'); return { abierta: !e.hidden, salidas: [...e.querySelectorAll('.visor-nota')].filter((v) => v.getClientRects().length).flatMap((v) => [...v.querySelectorAll('.bloque-salida pre')].map((x) => x.textContent.trim())), texto: e.innerText.slice(0, 60) }; })()`);
  comprobar('con N se abre y trae las 3 salidas reales, en orden', n19.abierta && JSON.stringify(n19.salidas) === JSON.stringify(['/usr/share', '/usr/lib', '/home/estudiante']), JSON.stringify(n19));
  await captura(`${capturas}/diapositiva-19-nota-1280.png`);

  console.log('\n== Cuadros: capturas y diapositivas con cada tipo');
  const primeraDe = (tipo) => esperadas.findIndex((e) => e.cuadros.includes(tipo)) + 1;
  for (const [tipo, n] of Object.keys(ROTULO).map((t) => [t, primeraDe(t)])) {
    comprobar(`hay al menos una diapositiva con [!${tipo}] en el texto real`, n > 0, `la primera es la ${n}`);
  }
  for (const ancho of [1280, 390]) {
    await tamano(ancho, ancho === 390 ? 844 : 800);
    await ir(URL_SUBTEMA);
    await evaluar(`localStorage.clear()`);
    await ir(URL_SUBTEMA);
    for (const n of new Set(Object.keys(ROTULO).map(primeraDe))) {
      for (let k = 1; k < n; k++) await clic('[data-visor-accion="siguiente"]');
      await evaluar(`document.querySelector('.visor').scrollIntoView()`);
      await captura(`${capturas}/cuadro-d${n}-${ancho}.png`);
      for (let k = 1; k < n; k++) await clic('[data-visor-accion="anterior"]');
    }
  }

  console.log('\n== Pantalla maximizada: nada se recorta');
  for (const [ancho, alto] of [[1280, 800], [390, 844]]) {
    await tamano(ancho, alto);
    await ir(URL_SUBTEMA);
    await evaluar(`localStorage.clear()`);
    await ir(URL_SUBTEMA);
    await clic('[data-visor-accion="maximizar"]');
    await esperar(400);
    const malas = [];
    let desplazables = 0;
    for (let n = 1; n <= partes.length; n++) {
      const m = await evaluar(`(() => { const e = document.querySelector('[data-visor-escenario]'); const d = [...document.querySelectorAll('[data-diapositiva]')].find((x) => x.getClientRects().length).querySelector('.visor-diapositiva'); e.scrollTop = e.scrollHeight; const r = d.getBoundingClientRect(); const ult = [...d.querySelectorAll('.markdown > *')].at(-1).getBoundingClientRect(); const er = e.getBoundingClientRect(); return { desplazable: e.scrollHeight > e.clientHeight + 1, ultimoVisible: ult.bottom <= er.bottom + 1 && ult.top >= er.top - 1, anchoOk: r.right <= innerWidth + 1, desborde: document.documentElement.scrollWidth - document.documentElement.clientWidth, enGrande: getComputedStyle(d).fontSize }; })()`);
      if (m.desplazable) desplazables += 1;
      if (!m.ultimoVisible || !m.anchoOk || m.desborde > 0) malas.push(`${n}: ${JSON.stringify(m)}`);
      await tecla('ArrowRight');
    }
    comprobar(`${ancho} px maximizado: en las 25, lo último se alcanza y no hay desborde horizontal (${desplazables} se desplazan por dentro)`, malas.length === 0, malas.slice(0, 2).join(' | '));
    await tecla('Escape');
    await esperar(300);
    comprobar(`${ancho} px: Esc sale de pantalla completa`, !(await evaluar(`document.querySelector('[data-visor]').classList.contains('visor-maximizado')`)));
  }

  console.log('\n== Portada y términos');
  await tamano(1280, 800);
  await ir(URL_SUBTEMA);
  const portada = await evaluar(`(() => { const p = document.querySelector('.portada'); return { titulo: p.querySelector('h1').textContent, unidad: p.querySelector('.portada-unidad a').getAttribute('href'), datos: p.querySelector('.portada-datos').innerText.replace(/\\s+/g, ' '), requiere: p.querySelector('.requiere').innerText.replace(/\\s+/g, ' ') }; })()`);
  comprobar('título nuevo y minutos 100 en la portada', portada.titulo === 'La terminal y el shell: navegar y pedir ayuda' && /100 min estimados/.test(portada.datos) && /25 diapositivas/.test(portada.datos) && /Profundidad funcional/.test(portada.datos), JSON.stringify(portada));
  await captura(`${capturas}/portada-1280.png`);
  await tamano(390, 844);
  await ir(URL_SUBTEMA);
  await captura(`${capturas}/portada-390.png`);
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
