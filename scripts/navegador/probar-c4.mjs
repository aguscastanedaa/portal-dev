// C4: elección «Toda la unidad / Solo un subtema» del cuestionario, sobre el sitio real compilado.
// Cubre teclado, anuncio para lectores de pantalla, 390/768/1280 px, historial con alcance y la página sin JavaScript.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { abrirNavegador, esperar, informe, PERFILES, REPO, servir } from './cdp.mjs';

const repo = REPO;
const capturas = `${repo}/capturas/c4`;
const sitio = await servir(repo, 4391);
const nav = await abrirNavegador(path.join(PERFILES, 'perfil-c4'), 9391);
const { comprobar, resumen } = informe();

const UNIDAD = 'e0-terminal';
const QUIZ = `${sitio.url}/unidades/${UNIDAD}/cuestionario`;
const CLAVE = 'formacion.progreso.v1';
const preguntasReales = parse(readFileSync(`${repo}/content/unidades/${UNIDAD}/cuestionario.yaml`, 'utf8')).preguntas;
const porSubtema = new Map();
for (const q of preguntasReales) porSubtema.set(q.subtema, (porSubtema.get(q.subtema) ?? 0) + 1);
const IDS = [...porSubtema.keys()];
const TOTAL = preguntasReales.length;
const plural = (n) => `${n} ${n === 1 ? 'pregunta' : 'preguntas'}`;

try {
  console.log(`Navegador: ${nav.version}`);
  console.log(`Unidad ${UNIDAD}: ${TOTAL} preguntas en ${IDS.length} subtemas (${IDS.map((i) => `${i}=${porSubtema.get(i)}`).join(', ')})`);
  const p = await nav.pestana();
  const { evaluar, ir: irBase, clic, tecla, captura, tamano, enviar } = p;
  const ir = async (u) => { await irBase('about:blank'); await irBase(u); };

  /** Estado visible de la página del cuestionario. */
  const ver = () => evaluar(`(() => {
    const a = document.querySelector('[data-cuestionario-app]');
    const visible = (e) => !!e && e.getClientRects().length > 0;
    const q = (s) => a.querySelector(s);
    const act = document.activeElement;
    return {
      alcance: visible(q('[data-vista="alcance"]')), pregunta: visible(q('[data-vista="pregunta"]')), resultado: visible(q('[data-vista="resultado"]')),
      lista: visible(q('[data-lista]')), subtemas: visible(q('[data-subtemas-del-alcance]')),
      posicion: q('[data-posicion]').textContent, puntaje: q('[data-puntaje]').textContent, alcanceElegido: q('[data-alcance-elegido]').textContent,
      guardado: q('[data-guardado]').textContent, anuncio: q('[data-anuncio]').textContent,
      foco: act.matches('[data-posicion]') ? 'posicion' : act.matches('[data-puntaje]') ? 'puntaje' : act.id === 'titulo-alcance' ? 'titulo-alcance'
        : act.matches('input[type=radio]') ? 'radio:' + act.name + '=' + act.value : act.matches('[data-empezar]') ? 'empezar' : act.tagName,
      desborde: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    };
  })()`);
  const opcionesDeAlcance = () => evaluar(`[...document.querySelectorAll('[data-vista="alcance"] label')].map((l) => ({
    texto: l.innerText.replace(/\\s+/g, ' ').trim(), marcada: l.querySelector('input').checked, deshabilitada: l.querySelector('input').disabled,
    visible: l.getClientRects().length > 0, alto: Math.round(l.getBoundingClientRect().height) }))`);
  const guardado = async () => JSON.parse((await evaluar(`localStorage.getItem(${JSON.stringify(CLAVE)})`)) ?? 'null');
  /** Responde lo que queda del intento: la correcta si `bien(n)`. */
  async function responder(bien) {
    const { preguntas } = await evaluar(`JSON.parse(document.querySelector('[data-datos]').textContent)`);
    const n = Number((await ver()).posicion.match(/de (\d+)/)[1]);
    for (let i = 1; i <= n; i++) {
      const id = await evaluar(`document.querySelector('[data-vista="pregunta"] [data-enunciado]').textContent`);
      const q = preguntas.find((x) => x.enunciado === id);
      const elegida = bien(i) ? q.correcta : q.opciones.find((o) => o.id !== q.correcta).id;
      await evaluar(`document.querySelector('[data-opciones] input[value="${elegida}"]').click(); document.querySelector('[data-confirmar]').click()`);
      await evaluar(`document.querySelector('[data-continuar]').click()`);
    }
  }

  for (const ancho of [1280, 768, 390]) {
    console.log(`\n######## ${ancho} px`);
    await tamano(ancho, ancho === 390 ? 844 : 800);
    await ir(QUIZ);
    await evaluar(`localStorage.clear()`);
    await ir(QUIZ);

    let v = await ver();
    comprobar(`${ancho} px: al cargar se ve la elección y no la lista ni las preguntas`, v.alcance && !v.lista && !v.pregunta && !v.resultado);
    comprobar(`${ancho} px: la página no se mueve el foco al cargar`, v.foco === 'BODY', v.foco);
    let o = await opcionesDeAlcance();
    comprobar(`${ancho} px: «Toda la unidad (${plural(TOTAL)})» viene marcada`, o[0].marcada && o[0].texto === `Toda la unidad (${plural(TOTAL)})`, o[0].texto);
    comprobar(`${ancho} px: «Solo un subtema» está habilitada y sin marcar`, !o[1].marcada && !o[1].deshabilitada && o[1].texto === 'Solo un subtema', JSON.stringify(o[1]));
    comprobar(`${ancho} px: la lista de subtemas está oculta hasta elegir «Solo un subtema»`, !v.subtemas);
    comprobar(`${ancho} px: cada opción mide al menos 44 px de alto`, o.filter((x) => x.visible).every((x) => x.alto >= 44), o.map((x) => x.alto).join());
    comprobar(`${ancho} px: sin desplazamiento horizontal`, v.desborde <= 0, v.desborde);
    if (ancho === 1280) await captura(`${capturas}/alcance-unidad-1280.png`);

    // Con el teclado: Tab hasta el grupo, flecha abajo marca «Solo un subtema» y aparece la lista.
    for (let i = 0; i < 80 && !(await ver()).foco.startsWith('radio:alcance'); i++) await tecla('Tab');
    v = await ver();
    comprobar(`${ancho} px: con Tab se llega al grupo de alcance (en la opción marcada)`, v.foco === 'radio:alcance=unidad', v.foco);
    await tecla('ArrowDown');
    v = await ver();
    comprobar(`${ancho} px: la flecha abajo marca «Solo un subtema» y muestra los subtemas`, v.foco === 'radio:alcance=subtema' && v.subtemas, `${v.foco} ${v.subtemas}`);
    o = await opcionesDeAlcance();
    const delSubtema = o.filter((x) => x.visible).slice(2);
    comprobar(`${ancho} px: lista cada subtema con su cantidad de preguntas, en orden`, delSubtema.length === IDS.length && delSubtema.every((x, i) => x.texto.endsWith(`(${plural(porSubtema.get(IDS[i]))})`)), delSubtema.map((x) => x.texto).join(' | ').slice(0, 300));
    comprobar(`${ancho} px: el primer subtema viene marcado`, delSubtema[0].marcada && delSubtema.slice(1).every((x) => !x.marcada));
    comprobar(`${ancho} px: las opciones de subtema miden al menos 44 px`, delSubtema.every((x) => x.alto >= 44), delSubtema.map((x) => x.alto).join());
    if (ancho === 1280) await captura(`${capturas}/alcance-subtema-1280.png`);
    if (ancho === 390) await captura(`${capturas}/alcance-subtema-390.png`, true);
    comprobar(`${ancho} px: sin desplazamiento horizontal con la lista de subtemas`, (await ver()).desborde <= 0);

    // Se elige el tercer subtema con el teclado y se empieza con Enter en el botón.
    for (let i = 0; i < 4 && !(await ver()).foco.startsWith('radio:subtema'); i++) await tecla('Tab');
    await tecla('ArrowDown');
    await tecla('ArrowDown');
    v = await ver();
    const elegido = IDS[2];
    comprobar(`${ancho} px: las flechas mueven entre los subtemas`, v.foco === `radio:subtema=${elegido}`, v.foco);
    for (let i = 0; i < 4 && (await ver()).foco !== 'empezar'; i++) await tecla('Tab');
    comprobar(`${ancho} px: con Tab se llega a «Empezar»`, (await ver()).foco === 'empezar');
    await tecla('Enter');
    await esperar(300);
    v = await ver();
    const n3 = porSubtema.get(elegido);
    comprobar(`${ancho} px: empieza solo con las preguntas del subtema (${n3})`, v.pregunta && !v.alcance && v.posicion.startsWith(`Pregunta 1 de ${n3} `), v.posicion);
    comprobar(`${ancho} px: el foco pasa a la posición de la pregunta`, v.foco === 'posicion', v.foco);
    comprobar(`${ancho} px: se anuncia el alcance y la cantidad (aria-live)`, v.anuncio.startsWith('Cuestionario de solo ') && v.anuncio.endsWith(`${plural(n3)}.`) && (await evaluar(`document.querySelector('[data-anuncio]').getAttribute('aria-live')`)) === 'polite', v.anuncio);
    const pregs = await evaluar(`(() => { const d = JSON.parse(document.querySelector('[data-datos]').textContent); return d.preguntas.filter((q) => q.subtema === ${JSON.stringify(elegido)}).map((q) => q.enunciado); })()`);
    comprobar(`${ancho} px: la primera pregunta es del subtema elegido`, pregs.includes(await evaluar(`document.querySelector('[data-vista="pregunta"] [data-enunciado]').textContent`)));

    await responder((i) => i !== 1);
    await esperar(200);
    v = await ver();
    comprobar(`${ancho} px: el resultado cuenta solo ese subtema (${n3 - 1} de ${n3})`, v.resultado && v.puntaje.includes(`${n3 - 1} de ${n3}`), v.puntaje);
    comprobar(`${ancho} px: el resultado dice el alcance`, /^Alcance: solo .+\.$/.test(v.alcanceElegido), v.alcanceElegido);
    comprobar(`${ancho} px: el intento se guardó`, v.guardado === 'Intento guardado en tu historial.');
    let doc = await guardado();
    let intentos = doc?.cuestionarios?.[UNIDAD] ?? [];
    comprobar(`${ancho} px: el historial guarda alcance «subtema:${elegido}» y su total`, intentos.length === 1 && intentos[0].alcance === `subtema:${elegido}` && intentos[0].total === n3 && intentos[0].aciertos === n3 - 1, JSON.stringify(intentos));
    comprobar(`${ancho} px: las preguntas falladas quedan del subtema`, intentos[0].falladas.length === 1 && pregs.length === n3);
    if (ancho === 1280) await captura(`${capturas}/resultado-subtema-1280.png`, true);

    // «Repetir» repite el mismo alcance; «Cambiar el alcance» vuelve a la elección.
    await clic('[data-repetir]');
    v = await ver();
    comprobar(`${ancho} px: «Repetir» repite el mismo alcance`, v.pregunta && v.posicion.startsWith(`Pregunta 1 de ${n3} `), v.posicion);
    await responder(() => true);
    comprobar(`${ancho} px: el segundo intento también queda guardado con su alcance`, ((await guardado()).cuestionarios[UNIDAD] ?? []).length === 2);
    await clic('[data-cambiar-alcance]');
    v = await ver();
    comprobar(`${ancho} px: «Cambiar el alcance» vuelve a la elección, con el foco en su título`, v.alcance && !v.resultado && !v.pregunta && v.foco === 'titulo-alcance', v.foco);
    await clic('input[name="alcance"][value="unidad"]');
    v = await ver();
    comprobar(`${ancho} px: al volver a «Toda la unidad» se oculta la lista de subtemas`, !v.subtemas);
    await clic('[data-empezar]');
    v = await ver();
    comprobar(`${ancho} px: toda la unidad empieza con ${TOTAL} preguntas`, v.pregunta && v.posicion.startsWith(`Pregunta 1 de ${TOTAL} `), v.posicion);
    await responder((i) => i % 2 === 1);
    v = await ver();
    comprobar(`${ancho} px: el resultado dice «toda la unidad»`, v.resultado && v.alcanceElegido === 'Alcance: toda la unidad.', v.alcanceElegido);
    intentos = ((await guardado()).cuestionarios[UNIDAD]);
    comprobar(`${ancho} px: ese intento guarda alcance «unidad» y total ${TOTAL}`, intentos.length === 3 && intentos[2].alcance === 'unidad' && intentos[2].total === TOTAL, JSON.stringify(intentos[2]));
    comprobar(`${ancho} px: sin desplazamiento horizontal en el resultado`, v.desborde <= 0);

    // El historial de la página de la unidad muestra el alcance de cada intento.
    await ir(`${sitio.url}/unidades/${UNIDAD}`);
    await esperar(300);
    const h = await evaluar(`(() => { const c = document.querySelector('[data-historial]'); return { ultimo: c.querySelector('[data-ultimo]').textContent, mejores: [...c.querySelectorAll('[data-mejores] li')].map((x) => x.textContent), lista: [...c.querySelectorAll('[data-intentos] li')].map((x) => x.textContent) }; })()`);
    comprobar(`${ancho} px: el historial de la unidad dice el alcance de cada intento`, h.lista.length === 3 && h.lista[0].endsWith('· Toda la unidad') && h.lista.slice(1).every((x) => x.includes('· Solo: ')), h.lista.join(' | '));
    comprobar(`${ancho} px: «Último» dice el alcance`, h.ultimo.endsWith('· Toda la unidad'), h.ultimo);
    comprobar(`${ancho} px: «Mejor resultado» separa los alcances: toda la unidad primero y un renglón por subtema`, h.mejores.length === 2 && h.mejores[0].startsWith('Toda la unidad — ') && h.mejores[1].startsWith('Solo: ') && h.mejores[1].includes(' — '), h.mejores.join(' | '));

    // Un 3 de 3 de un subtema no tapa el mejor de la unidad: cada alcance tiene el suyo, y lo guardado sin alcance cuenta como toda la unidad.
    await evaluar(`(() => { const d = JSON.parse(localStorage.getItem('formacion.progreso.v1')); d.cuestionarios['${UNIDAD}'] = [
      { fecha: '2026-12-01', aciertos: 9, total: ${TOTAL}, semilla: 1 },
      { fecha: '2026-12-02', aciertos: 3, total: 3, semilla: 2, alcance: 'subtema:${IDS[0]}' },
      { fecha: '2026-12-03', aciertos: 12, total: ${TOTAL}, semilla: 3, alcance: 'unidad' },
      { fecha: '2026-12-04', aciertos: 2, total: 3, semilla: 4, alcance: 'subtema:${IDS[1]}' },
      { fecha: '2026-12-05', aciertos: 1, total: 3, semilla: 5, alcance: 'subtema:${IDS[0]}' }];
      localStorage.setItem('formacion.progreso.v1', JSON.stringify(d)); })()`);
    await ir(`${sitio.url}/unidades/${UNIDAD}`);
    await esperar(300);
    const mj = await evaluar(`[...document.querySelectorAll('[data-historial] [data-mejores] li')].map((x) => x.textContent)`);
    comprobar(`${ancho} px: el mejor de cada alcance (unidad 12, primer subtema 3 de 3, segundo 2 de 3) y el intento viejo sin alcance cuenta como unidad`,
      mj.length === 3 && mj[0] === `Toda la unidad — 12 de ${TOTAL} aciertos (${Math.floor((12 / TOTAL) * 100 + 1e-9)} %) · 03/12/2026` && mj[1].startsWith('Solo: ') && mj[1].endsWith(' — 3 de 3 aciertos (100 %) · 02/12/2026') && mj[2].endsWith(' — 2 de 3 aciertos (66 %) · 04/12/2026'), mj.join(' | '));
  }

  console.log('\n######## Sin JavaScript');
  await tamano(1280, 800);
  await enviar('Emulation.setScriptExecutionDisabled', { value: true });
  await ir(QUIZ);
  const s = await evaluar(`(() => ({ lista: document.querySelector('[data-lista]').getClientRects().length > 0, tarjetas: document.querySelectorAll('[data-lista] > li').length, alcance: document.querySelector('[data-vista="alcance"]').getClientRects().length > 0, detalles: document.querySelectorAll('[data-lista] details').length }))()`);
  comprobar('sin script se ve la lista completa de preguntas', s.lista && s.tarjetas === TOTAL && s.detalles === TOTAL, JSON.stringify(s));
  comprobar('sin script no se ve la elección de alcance (no hace falta)', !s.alcance);
  await enviar('Emulation.setScriptExecutionDisabled', { value: false });

  console.log('\n######## Errores de consola');
  comprobar('sin errores en la consola', p.errores.length === 0, p.errores.slice(0, 3).join(' | '));
} finally {
  sitio.cerrar();
  nav.cerrar();
}
process.exit(resumen() === 0 ? 0 : 1);
