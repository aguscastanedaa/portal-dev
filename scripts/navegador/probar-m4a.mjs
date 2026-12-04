// Flujo del cuestionario en Edge sin ventana, sobre la copia ficticia ya compilada.
// Uso: node probar-m4a.mjs <copia> <carpeta de capturas>
import path from 'node:path';
import { abrirNavegador, esperar, informe, PERFILES, REPO, servir } from './cdp.mjs';

const [copia, capturas] = process.argv.slice(2);
const sitio = await servir(copia, 4333);
const navegador = await abrirNavegador(path.join(PERFILES, 'perfil-m4a'), 9338);
const { comprobar, resumen } = informe();
const RUTA = `${sitio.url}/unidades/e0-beta/cuestionario`;
const N = 11;
const errores = [];
const pedidos = [];
const titulo = (t) => console.log(`\n== ${t}`);

async function pestana({ antes, sinScript = false } = {}) {
  const p = await navegador.pestana();
  if (antes) await p.enviar('Page.addScriptToEvaluateOnNewDocument', { source: antes });
  if (sinScript) await p.enviar('Emulation.setScriptExecutionDisabled', { value: true });
  return p;
}
const juntar = (p) => { errores.push(...p.errores); pedidos.push(...p.pedidos); };

/** Estado visible del cuestionario. */
const ver = (p) => p.evaluar(`(() => {
  const a = document.querySelector('[data-cuestionario-app]');
  const visible = (e) => !!e && e.getClientRects().length > 0;
  const q = (s) => a.querySelector(s);
  return {
    lista: visible(q('[data-lista]')), alcance: visible(q('[data-vista="alcance"]')), pregunta: visible(q('[data-vista="pregunta"]')), resultado: visible(q('[data-vista="resultado"]')),
    posicion: q('[data-posicion]').textContent, barra: q('[data-barra]').style.width, enunciado: q('[data-vista="pregunta"] [data-enunciado]').textContent,
    opciones: [...q('[data-opciones]').querySelectorAll('input')].map((i) => ({ id: i.value, texto: i.closest('label').querySelector('[data-texto]').textContent,
      marcada: i.checked, bloqueada: i.disabled, estado: i.closest('label').dataset.estado ?? '', marca: i.closest('label').querySelector('[data-marca]').textContent,
      alto: Math.round(i.closest('label').getBoundingClientRect().height) })),
    correccion: visible(q('[data-correccion]')), confirmar: visible(q('[data-confirmar]')), falta: visible(q('[data-falta]')),
    veredicto: q('[data-veredicto]').textContent, error: visible(q('[data-bloque-error]')) ? q('[data-error]').textContent : null,
    explicacion: q('[data-explicacion]').textContent, continuar: q('[data-continuar]').textContent, anuncio: q('[data-anuncio]').textContent,
    texto: a.innerText,
    foco: document.activeElement.matches('[data-continuar]') ? 'continuar' : document.activeElement.matches('[data-posicion]') ? 'posicion'
      : document.activeElement.matches('[data-puntaje]') ? 'puntaje' : document.activeElement.matches('input[type=radio]') ? 'opcion:' + document.activeElement.value
      : document.activeElement.matches('[data-confirmar]') ? 'confirmar' : document.activeElement.tagName,
    desborde: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  };
})()`);
const datos = (p) => p.evaluar(`JSON.parse(document.querySelector('[data-datos]').textContent)`);
/** Controles visibles dentro del cuestionario que miden menos de 44 px de alto. */
const chicos = (p) => p.evaluar(`[...document.querySelectorAll('[data-cuestionario-app] :is(button, a, summary, label)')]
  .filter((e) => e.getClientRects().length && e.getBoundingClientRect().height < 43.5).map((e) => e.tagName + ' ' + e.textContent.trim().slice(0, 30))`);
/** Tab hasta que el foco cumpla la condición. */
async function tabHasta(p, expresion, maximo = 60) {
  for (let i = 0; i < maximo; i++) {
    if (await p.evaluar(`(${expresion})(document.activeElement)`)) return true;
    await p.tecla('Tab');
  }
  return false;
}

try {
  console.log(`Navegador: ${navegador.version}`);

  titulo('Solo con teclado: 11 preguntas, mitad bien y mitad mal');
  const p = await pestana();
  await p.ir(RUTA);
  const { preguntas } = await datos(p);
  comprobar('la copia tiene 11 preguntas', preguntas.length === N, preguntas.length);
  let v = await ver(p);
  comprobar('al cargar, el script muestra la elección de alcance y oculta la lista y las preguntas', v.alcance && !v.pregunta && !v.lista && !v.resultado);
  comprobar('al cargar no se mueve el foco', v.foco === 'BODY', v.foco);
  await p.empezar();
  v = await ver(p);
  comprobar('al empezar, el script muestra una pregunta y oculta la elección', v.pregunta && !v.alcance && !v.lista && !v.resultado);
  comprobar('al empezar, el foco pasa a la posición de la pregunta', v.foco === 'posicion', v.foco);

  comprobar('con Tab se llega a las opciones', await tabHasta(p, `(e) => e.matches('input[name=opcion]')`));
  // Enter sin elegir.
  await p.tecla('Enter');
  v = await ver(p);
  comprobar('confirmar sin elegir avisa y no corrige', v.falta && !v.correccion && v.foco.startsWith('opcion:'), v.foco);

  const ordenes = [];
  const elegidas = [];
  for (let n = 1; n <= N; n++) {
    const q = preguntas[n - 1];
    v = await ver(p);
    comprobar(`pregunta ${n}: encabezado, barra y enunciado`, v.posicion === `Pregunta ${n} de ${N} · opción múltiple · solo repaso` && Math.abs(parseFloat(v.barra) - (n / N) * 100) < 0.01 && v.enunciado === q.enunciado, v.posicion);
    const orden = v.opciones.map((o) => o.id).join('');
    ordenes.push(orden);
    comprobar(`pregunta ${n}: las 4 opciones, sin marcar, sin error ni explicación a la vista`, [...orden].sort().join('') === 'abcd' && v.opciones.every((o) => !o.marcada && !o.bloqueada && o.estado === '' && o.texto === q.opciones.find((x) => x.id === o.id).texto) && !v.correccion && !v.texto.includes(q.explicacion) && q.opciones.every((o) => !o.error || !v.texto.includes(o.error)), orden);
    // Impares bien, pares mal.
    const buscada = n % 2 ? q.correcta : q.opciones.find((o) => o.id !== q.correcta).id;
    elegidas.push(buscada);
    await tabHasta(p, `(e) => e.matches('input[name=opcion]')`);
    // Con las flechas se elige dentro del grupo; Espacio marca la primera.
    await p.tecla(' ');
    for (let i = 0; i < 4; i++) {
      if (await p.evaluar(`document.activeElement.checked && document.activeElement.value === ${JSON.stringify(buscada)}`)) break;
      await p.tecla('ArrowDown');
    }
    await p.tecla('Enter');
    v = await ver(p);
    const acerto = buscada === q.correcta;
    const elegida = q.opciones.find((o) => o.id === buscada);
    comprobar(`pregunta ${n}: corrección ${acerto ? 'correcta' : 'incorrecta'} con su texto`, v.correccion && v.veredicto === (acerto ? '✓ Respuesta correcta' : '✗ Respuesta incorrecta') && v.explicacion === q.explicacion && v.error === (acerto ? null : elegida.error), `${v.veredicto} · ${v.error}`);
    comprobar(`pregunta ${n}: no aparece el error de las opciones no elegidas`, q.opciones.filter((o) => o.error && o.id !== buscada).every((o) => !v.texto.includes(o.error) && !v.anuncio.includes(o.error)));
    const marcadas = v.opciones.filter((o) => o.marca).map((o) => `${o.id}:${o.marca}`).sort().join(' | ');
    const esperadas = (acerto ? [`${buscada}:✓ Tu respuesta: correcta`] : [`${buscada}:✗ Tu respuesta: incorrecta`, `${q.correcta}:✓ Respuesta correcta`]).sort().join(' | ');
    comprobar(`pregunta ${n}: marcas escritas, opciones bloqueadas y mismo orden`, marcadas === esperadas && v.opciones.every((o) => o.bloqueada) && v.opciones.map((o) => o.id).join('') === orden, marcadas);
    comprobar(`pregunta ${n}: anuncio y foco en continuar`, v.anuncio.startsWith(acerto ? 'Respuesta correcta.' : 'Respuesta incorrecta. Error de razonamiento de tu opción:') && v.anuncio.includes(`Explicación: ${q.explicacion.trim()}`) && v.foco === 'continuar' && v.continuar === (n === N ? 'Ver el resultado' : 'Siguiente pregunta') && !v.confirmar, `${v.foco} ${v.continuar}`);
    await p.tecla('Enter');
    if (n < N) comprobar(`pregunta ${n}: al seguir, el foco va al encabezado`, (await ver(p)).foco === 'posicion');
  }
  comprobar('hubo órdenes distintos entre preguntas', new Set(ordenes).size > 2, new Set(ordenes).size);

  titulo('Resultado');
  v = await ver(p);
  comprobar('muestra el resultado, con el foco en el puntaje', v.resultado && !v.pregunta && v.foco === 'puntaje', v.foco);
  const r = await p.evaluar(`(() => { const a = document.querySelector('[data-vista="resultado"]'); return {
    puntaje: a.querySelector('[data-puntaje]').textContent, sinFallas: a.querySelector('[data-sin-fallas]').getClientRects().length > 0,
    fallas: [...a.querySelectorAll('[data-fallas] > li')].map((li) => ({ enunciado: li.querySelector('[data-enunciado]').textContent, elegida: li.querySelector('[data-elegida]').textContent,
      error: li.querySelector('[data-error]').textContent, correcta: li.querySelector('[data-correcta]').textContent, explicacion: li.querySelector('[data-explicacion]').textContent,
      href: li.querySelector('a').getAttribute('href'), enlace: li.querySelector('a').textContent })),
    volver: [...a.querySelectorAll('.acciones a')].filter((x) => x.getClientRects().length).map((x) => x.textContent.trim() + ' ' + x.getAttribute('href')),
    html: a.innerHTML.includes('<b>no es negrita') }; })()`);
  const falladas = preguntas.map((q, i) => ({ q, n: i + 1, e: q.opciones.find((o) => o.id === elegidas[i]) })).filter((x) => x.e.id !== x.q.correcta);
  comprobar('puntaje', r.puntaje === `Resultado: ${N - falladas.length} de ${N} aciertos`, r.puntaje);
  comprobar('lista cada falla con tu respuesta, su error, la correcta, la explicación y el subtema', r.fallas.length === falladas.length && !r.sinFallas && falladas.every((x, i) => {
    const f = r.fallas[i];
    return f.enunciado === `${x.n}. ${x.q.enunciado}` && f.elegida === x.e.texto && f.error === x.e.error && f.correcta === x.q.opciones.find((o) => o.id === x.q.correcta).texto && f.explicacion === x.q.explicacion && f.href === `/unidades/e0-beta/${x.q.subtema}` && f.enlace.startsWith('Repasar: ');
  }), `${r.fallas.length} fallas`);
  comprobar('sin ?desde solo ofrece volver a la unidad', r.volver.join() === 'Volver a la unidad /unidades/e0-beta', r.volver.join());
  comprobar('los símbolos se ven como texto', !r.html);
  comprobar('el resultado se puede recorrer con teclado hasta "Repetir"', await tabHasta(p, `(e) => e.matches('[data-repetir]')`));
  await p.tecla('Enter');
  v = await ver(p);
  comprobar('"Repetir" vuelve a la pregunta 1, limpia y con foco en el encabezado', v.pregunta && v.posicion.startsWith('Pregunta 1 de') && v.foco === 'posicion' && v.opciones.every((o) => !o.marcada && !o.bloqueada && !o.marca));

  titulo('La mezcla cambia entre intentos');
  const primeros = new Set();
  for (let i = 0; i < 12; i++) {
    await p.ir(RUTA);
    await p.empezar();
    primeros.add((await ver(p)).opciones.map((o) => o.id).join(''));
  }
  comprobar('12 cargas dan varios órdenes distintos en la pregunta 1', primeros.size >= 4, [...primeros].join(' '));

  titulo('Con el ratón, todo correcto, llegando desde un subtema');
  await p.ir(`${sitio.url}/unidades/e0-beta/e0-beta-dos`);
  await p.clic('[aria-labelledby="titulo-cuestionario"] a');
  await p.empezar();
  await esperar(500);
  comprobar('el enlace del subtema abre el cuestionario', await p.evaluar(`location.pathname + location.search`) === '/unidades/e0-beta/cuestionario?desde=e0-beta-dos');
  for (let n = 1; n <= N; n++) {
    await p.clic(`[data-opciones] label:has(input[value="${preguntas[n - 1].correcta}"])`);
    await p.clic('[data-confirmar]');
    // Intentar cambiar la respuesta ya confirmada.
    if (n === 1) {
      const otra = preguntas[0].opciones.find((o) => o.id !== preguntas[0].correcta).id;
      await p.clic(`[data-opciones] label:has(input[value="${otra}"])`);
      v = await ver(p);
      comprobar('después de confirmar, un clic no cambia la respuesta', v.opciones.find((o) => o.id === preguntas[0].correcta).marcada && !v.opciones.find((o) => o.id === otra).marcada);
    }
    await p.clic('[data-continuar]');
  }
  const fin = await p.evaluar(`({ puntaje: document.querySelector('[data-puntaje]').textContent, sin: document.querySelector('[data-sin-fallas]').getClientRects().length > 0,
    con: document.querySelector('[data-con-fallas]').getClientRects().length, volver: [...document.querySelectorAll('.acciones a')].filter((x) => x.getClientRects().length).map((x) => x.getAttribute('href')) })`);
  comprobar('11 de 11, sin lista de fallas', fin.puntaje === 'Resultado: 11 de 11 aciertos' && fin.sin && fin.con === 0, fin.puntaje);
  comprobar('ofrece volver al subtema de origen y a la unidad', fin.volver.join(' ') === '/unidades/e0-beta/e0-beta-dos /unidades/e0-beta', fin.volver.join(' '));
  await p.ir(`${RUTA}?desde=%3Cscript%3E`);
  comprobar('un ?desde que no existe se ignora', await p.evaluar(`document.querySelector('[data-volver-subtema]').hidden`));

  titulo('Anchos 390, 768 y 1280');
  for (const ancho of [390, 768, 1280]) {
    await p.tamano(ancho, 844);
    await p.ir(RUTA);
    await p.empezar();
    for (let n = 1; n < 10; n++) { await p.clic('[data-opciones] input'); await p.clic('[data-confirmar]'); await p.clic('[data-continuar]'); }
    v = await ver(p);
    comprobar(`${ancho}: pregunta larga sin desplazamiento horizontal`, v.posicion.startsWith('Pregunta 10') && v.desborde <= 0, v.desborde);
    comprobar(`${ancho}: opciones de 44 px o más`, v.opciones.every((o) => o.alto >= 44), v.opciones.map((o) => o.alto).join());
    comprobar(`${ancho}: controles de 44 px en la pregunta`, (await chicos(p)).length === 0, (await chicos(p)).join(' | '));
    const mal = preguntas[9].opciones.find((o) => o.id !== preguntas[9].correcta).id;
    await p.clic(`[data-opciones] label:has(input[value="${mal}"])`);
    await p.clic('[data-confirmar]');
    v = await ver(p);
    comprobar(`${ancho}: corrección sin desplazamiento y controles de 44 px`, v.desborde <= 0 && (await chicos(p)).length === 0, `${v.desborde} ${(await chicos(p)).join()}`);
    const bordes = await p.evaluar(`[...document.querySelectorAll('[data-opciones] label[data-estado]')].map((l) => l.dataset.estado + ':' + getComputedStyle(l).borderTopStyle + ' ' + getComputedStyle(l).borderTopWidth)`);
    comprobar(`${ancho}: correcta e incorrecta difieren también en el borde`, bordes.sort().join() === 'correcta:solid 2px,incorrecta:dashed 2px', bordes.join());
    const marcasEscritas = await p.evaluar(`[...document.querySelectorAll('[data-opciones] [data-marca]')].filter((m) => m.textContent).map((m) => { const s = getComputedStyle(m); return Math.round(m.getBoundingClientRect().height) + ' ' + s.paddingBottom; })`);
    comprobar(`${ancho}: la marca escrita ocupa una línea, sin relleno ajeno`, marcasEscritas.length === 2 && marcasEscritas.every((m) => parseInt(m) <= 24 && m.endsWith(' 0px')), marcasEscritas.join(' | '));
    await p.captura(`${capturas}/${ancho}-correccion.png`, true);
    await p.clic('[data-continuar]');
    await p.clic('[data-opciones] input'); await p.clic('[data-confirmar]'); await p.clic('[data-continuar]');
    v = await ver(p);
    comprobar(`${ancho}: resultado sin desplazamiento y controles de 44 px`, v.resultado && v.desborde <= 0 && (await chicos(p)).length === 0, `${v.desborde} ${(await chicos(p)).join()}`);
    await p.captura(`${capturas}/${ancho}-resultado.png`, true);
  }
  await p.tamano(1280, 800);

  titulo('Foco visible');
  await p.ir(RUTA);
  await p.empezar();
  await tabHasta(p, `(e) => e.matches('input[name=opcion]')`);
  const foco = await p.evaluar(`(() => { const s = getComputedStyle(document.activeElement); return s.outlineStyle + ' ' + s.outlineWidth; })()`);
  comprobar('la opción enfocada tiene contorno', foco === 'solid 3px', foco);

  titulo('Árbol de accesibilidad');
  await p.enviar('Accessibility.enable');
  const arbol = (await p.enviar('Accessibility.getFullAXTree')).nodes.filter((n) => !n.ignored);
  const nombres = (rol) => arbol.filter((n) => n.role?.value === rol).map((n) => n.name?.value ?? '');
  comprobar('4 opciones de radio con el texto como nombre', nombres('radio').length === 4 && nombres('radio').every((n) => preguntas[0].opciones.some((o) => n.trim() === o.texto)), nombres('radio').join(' | '));
  comprobar('el grupo lleva el enunciado', nombres('group').some((n) => n === preguntas[0].enunciado), nombres('group').join(' | '));
  comprobar('el encabezado dice la posición', nombres('heading').some((n) => n.startsWith('Pregunta 1 de 11')), nombres('heading').join(' | '));
  juntar(p);

  titulo('Sin JavaScript');
  for (const ancho of [390, 1280]) {
    const s = await pestana({ sinScript: true });
    await s.tamano(ancho, 844);
    await s.ir(RUTA);
    await s.empezar();
    const est = await s.evaluar(`({ aviso: document.querySelector('main').innerText.includes('Sin JavaScript no se corrigen respuestas'), preguntas: [...document.querySelectorAll('[data-lista] > li')].filter((l) => l.getClientRects().length).length,
      cerradas: [...document.querySelectorAll('[data-lista] details')].filter((d) => !d.open).length, vistas: [...document.querySelectorAll('[data-vista]')].filter((x) => x.getClientRects().length).length,
      errores: document.querySelector('main').innerText.includes('Confunde el caso'), d: document.documentElement.scrollWidth - document.documentElement.clientWidth })`);
    comprobar(`${ancho}: aviso, 11 preguntas legibles, respuestas cerradas y sin errores`, est.aviso && est.preguntas === 11 && est.cerradas === 11 && est.vistas === 0 && !est.errores, JSON.stringify(est));
    comprobar(`${ancho}: sin desplazamiento horizontal`, est.d <= 0, est.d);
    await s.clic('[data-lista] summary');
    comprobar(`${ancho}: la explicación se abre sin script`, await s.evaluar(`document.querySelector('[data-lista] details').open && document.querySelector('[data-lista] details').innerText.includes('Explicación ficticia 1.')`));
    await s.captura(`${capturas}/${ancho}-sin-script.png`);
    juntar(s);
  }

  titulo('Si el script falla');
  const f = await pestana({ antes: "const o = Element.prototype.replaceChildren; Element.prototype.replaceChildren = function (...n) { if (this.matches('[data-opciones]')) throw new Error('falla provocada'); return o.apply(this, n); };" });
  await f.ir(RUTA);
  await f.empezar();
  v = await ver(f);
  comprobar('vuelve a la lista, con aviso', v.lista && !v.pregunta && !v.resultado && v.texto.includes('No se pudo iniciar el cuestionario'));
  comprobar('el error queda registrado en la consola', f.errores.some((e) => e.includes('falla provocada')));
  pedidos.push(...f.pedidos);

  titulo('Errores y pedidos');
  comprobar('sin errores en la consola', errores.length === 0, errores.slice(0, 3).join(' | '));
  const externos = [...new Set(pedidos.filter((u) => !u.startsWith(sitio.url) && !u.startsWith('data:') && u !== 'about:blank'))];
  comprobar('sin cargas desde internet', externos.length === 0, externos.join(' '));
} finally {
  navegador.cerrar();
  sitio.cerrar();
}
process.exit(resumen() ? 1 : 0);
