// Glosario (M5 parte A). Uso: node probar-m5a.mjs real|copia <url-base> [puerto-de-servidor]
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { abrirNavegador, esperar, informe, PERFILES, REPO, servir } from './cdp.mjs';

const [modo, base] = process.argv.slice(2);
const repo = REPO;
const capturas = `${repo}/capturas/m5`;
const sitio = modo === 'real' ? await servir(repo, 4340) : await servir(base, 4342);
const navegador = await abrirNavegador(path.join(PERFILES, `perfil-m5a-${modo}`), 9341);
const { comprobar, resumen } = informe();
const URL = `${sitio.url}/glosario`;
// Los términos del glosario real se cuentan en el archivo (crecen con cada subtema).
const esperadosTerminos = modo === 'real' ? (readFileSync(`${repo}/content/datos/glosario.yaml`, 'utf8').match(/^- id:/gm) ?? []).length : null;

try {
  console.log(`Navegador: ${navegador.version} · ${modo} · ${URL}`);
  const p = await navegador.pestana();
  const { evaluar, ir: irBase, tecla, captura, tamano, enviar, errores } = p;
  const ir = async (u) => { await irBase('about:blank'); await irBase(u); };
  const escribir = async (texto) => { await enviar('Input.insertText', { text: texto }); await esperar(150); };
  const estado = () => evaluar(`(() => ({
    visibles: [...document.querySelectorAll('[data-termino]')].filter((e) => !e.hidden).length,
    total: document.querySelectorAll('[data-termino]').length,
    cantidad: document.querySelector('[data-cantidad]')?.textContent,
    anuncio: document.querySelector('[data-anuncio]')?.textContent,
    sin: !document.querySelector('[data-sin-resultados]').hidden,
    limpiar: !document.querySelector('[data-limpiar]').hidden,
    foco: document.activeElement?.id || document.activeElement?.tagName,
  }))()`);

  for (const [ancho, alto] of [[1280, 800], [390, 844]]) {
    await tamano(ancho, alto);
    await ir(URL);
    console.log(`\n== ${ancho} px: lista`);
    const lista = await evaluar(`(() => ({
      ids: [...document.querySelectorAll('[data-termino]')].map((e) => e.id),
      nombres: [...document.querySelectorAll('[data-termino] h2')].map((e) => e.textContent),
      h1: document.querySelectorAll('h1').length,
      marcas: /\\{\\{/.test(document.body.innerText),
      desborde: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      sinEjemplo: [...document.querySelectorAll('[data-termino]')].filter((e) => ![...e.querySelectorAll('h3')].some((h) => h.textContent === 'Ejemplo')).length,
      sinAparece: [...document.querySelectorAll('[data-termino]')].filter((e) => ![...e.querySelectorAll('h3')].some((h) => h.textContent === 'Aparece en')).length,
      idsRepetidos: (() => { const t = [...document.querySelectorAll('[id]')].map((e) => e.id); return t.length - new Set(t).size; })(),
    }))()`);
    if (esperadosTerminos) comprobar(`hay ${esperadosTerminos} términos`, lista.ids.length === esperadosTerminos, lista.ids.length);
    const ordenados = [...lista.nombres].sort((a, b) => a.localeCompare(b, 'es', { sensitivity: 'base' }));
    comprobar('orden alfabético', JSON.stringify(ordenados) === JSON.stringify(lista.nombres));
    comprobar('un solo h1', lista.h1 === 1);
    comprobar('sin marcas {{ }} a la vista', !lista.marcas);
    comprobar('todos tienen ejemplo y "Aparece en"', lista.sinEjemplo === 0 && lista.sinAparece === 0);
    comprobar('sin ids repetidos', lista.idsRepetidos === 0, lista.idsRepetidos);
    comprobar('sin desplazamiento horizontal', lista.desborde <= 0, lista.desborde);
    if (ancho === 390) await captura(`${capturas}/glosario-390.png`);
    else await captura(`${capturas}/glosario-1280.png`);

    console.log(`\n== ${ancho} px: ancla y resaltado`);
    for (const id of [lista.ids[0], lista.ids[Math.floor(lista.ids.length / 2)], lista.ids.at(-1)]) {
      await ir(`${URL}#${id}`);
      await esperar(300);
      const a = await evaluar(`(() => { const e = document.getElementById(${JSON.stringify(id)}); const r = e.getBoundingClientRect(); const c = getComputedStyle(e);
        return { objetivo: e.matches(':target'), foco: document.activeElement === e, arriba: r.top >= 0 && r.top < innerHeight - 100, borde: c.borderTopWidth, fondo: c.backgroundColor, visible: !e.hidden }; })()`);
      comprobar(`#${id}: es el destino, tiene el foco, está a la vista`, a.objetivo && a.foco && a.arriba && a.visible, JSON.stringify(a));
      comprobar(`#${id}: resaltado con borde de 3 px`, a.borde === '3px', a.borde);
    }
    if (ancho === 1280) await captura(`${capturas}/glosario-ancla-1280.png`);
    await ir(`${URL}#no-existe`);
    comprobar('ancla inexistente: no falla y muestra todo', (await estado()).visibles === lista.ids.length);

    console.log(`\n== ${ancho} px: búsqueda con teclado`);
    await ir(URL);
    const antes = await estado();
    comprobar('el buscador está visible con JavaScript', await evaluar(`!document.querySelector('[data-buscador]').hidden`));
    comprobar('cantidad inicial', /^\d+ términos?\.$/.test(antes.cantidad), antes.cantidad);
    // Tab desde el principio: saltar, menú, ..., hasta llegar al buscador.
    let llego = false;
    for (let i = 0; i < 30 && !llego; i++) { await tecla('Tab'); llego = (await estado()).foco === 'buscar-termino'; }
    comprobar('se llega al buscador solo con Tab', llego);
    const altoCampo = await evaluar(`document.getElementById('buscar-termino').getBoundingClientRect().height`);
    comprobar('el campo mide al menos 44 px', altoCampo >= 44, altoCampo);
    await escribir(modo === 'real' ? 'GRÁFICA' : 'ARBOL');
    let e = await estado();
    comprobar('"GRÁFICA" encuentra "interfaz gráfica" (tildes y mayúsculas)', e.visibles >= 1 && e.visibles < e.total, `${e.visibles}`);
    comprobar('la cantidad cambia', /coincide/.test(e.cantidad), e.cantidad);
    comprobar('aparece "Limpiar búsqueda"', e.limpiar);
    await esperar(800);
    e = await estado();
    comprobar('se anuncia la cantidad en la región con role=status', /coincide/.test(e.anuncio) && e.anuncio === e.cantidad, e.anuncio);
    await tecla('Escape');
    e = await estado();
    comprobar('Esc vacía la búsqueda y muestra todos', e.visibles === e.total && e.foco === 'buscar-termino', JSON.stringify(e));
    await escribir('zzzzxq');
    await esperar(800);
    e = await estado();
    comprobar('sin coincidencias: mensaje visible y anunciado', e.visibles === 0 && e.sin && /Ningún/.test(e.anuncio), JSON.stringify(e));
    if (ancho === 390) await captura(`${capturas}/glosario-sin-resultados-390.png`);
    // Limpiar con teclado: Tab hasta el botón, Enter.
    await tecla('Tab');
    comprobar('Tab llega a "Limpiar búsqueda"', await evaluar(`document.activeElement.dataset.limpiar !== undefined`));
    const altoBoton = await evaluar(`document.activeElement.getBoundingClientRect().height`);
    comprobar('el botón mide al menos 44 px', altoBoton >= 44, altoBoton);
    await tecla('Enter');
    e = await estado();
    comprobar('"Limpiar" vacía, muestra todo y devuelve el foco al campo', e.visibles === e.total && e.foco === 'buscar-termino' && !e.limpiar, JSON.stringify(e));
    // Varias palabras y símbolos.
    await escribir('(.*');
    e = await estado();
    comprobar('los símbolos se buscan como texto (sin error)', e.visibles === 0 || e.visibles <= e.total);
    await tecla('Escape');
    // Ancla con filtro activo que la oculta: se quita el filtro.
    await escribir('zzzzxq');
    await evaluar(`location.hash = ${JSON.stringify(lista.ids[1])}`);
    await esperar(300);
    e = await estado();
    comprobar('un enlace a un término oculto por el filtro quita el filtro y lo muestra', e.visibles === e.total && (await evaluar(`document.activeElement.id`)) === lista.ids[1], JSON.stringify(e));
  }

  console.log('\n== "Véase también", fuentes y "Aparece en"');
  await tamano(1280, 800);
  await ir(URL);
  const enlaces = await evaluar(`(() => {
    const ids = new Set([...document.querySelectorAll('[data-termino]')].map((e) => e.id));
    const internos = [...document.querySelectorAll('[data-termino] a[href^="#"]')].map((a) => a.getAttribute('href').slice(1));
    const aparece = [...document.querySelectorAll('.aparece a')].map((a) => a.getAttribute('href'));
    const fuentes = [...document.querySelectorAll('[data-termino] a[href^="/bibliografia"]')].map((a) => a.getAttribute('href'));
    return { internos: internos.length, rotos: internos.filter((i) => !ids.has(i)), aparece, fuentes };
  })()`);
  comprobar('los "véase también" apuntan a términos que existen', enlaces.rotos.length === 0, `${enlaces.internos} enlaces, rotos: ${enlaces.rotos}`);
  const respuestas = await Promise.all([...new Set([...enlaces.aparece, ...enlaces.fuentes])].map(async (h) => [h, (await fetch(sitio.url + h)).status]));
  comprobar('los enlaces de "Aparece en" y fuentes responden 200', respuestas.every(([, s]) => s === 200), JSON.stringify(respuestas.filter(([, s]) => s !== 200)));
  console.log(`  (${enlaces.aparece.length} enlaces de "Aparece en", ${enlaces.fuentes.length} de fuentes)`);

  if (modo === 'real') {
    console.log('\n== Ventanas de término del subtema real siguen enlazando al glosario');
    const sub = `${sitio.url}/unidades/e0-terminal/e0-terminal-shell-basico`;
    await ir(sub);
    const hrefs = await evaluar(`[...document.querySelectorAll('a[href^="/glosario#"]')].map((a) => a.getAttribute('href').slice('/glosario#'.length))`);
    const gl = await (await fetch(URL)).text();
    comprobar(`los ${hrefs.length} enlaces "Ver en el glosario" caen en un id del glosario`, hrefs.length > 0 && hrefs.every((h) => gl.includes(`id="${h}"`)), `${new Set(hrefs).size} términos distintos`);
    // Seguir uno con clic real.
    await evaluar(`document.querySelector('[data-termino-boton], button.termino')?.click()`);
    await esperar(300);
    const enlace = await evaluar(`(() => { const a = document.querySelector('.definicion:popover-open a[href^="/glosario#"]'); return a && a.getAttribute('href'); })()`);
    comprobar('al abrir un término hay un enlace al glosario visible', !!enlace, enlace);
    if (enlace) {
      await evaluar(`document.querySelector('.definicion:popover-open a[href^="/glosario#"]').click()`);
      await esperar(800);
      const url = await evaluar('location.pathname + location.hash');
      const foco = await evaluar(`document.activeElement.id`);
      comprobar('el clic lleva a /glosario#id con ese término enfocado', url === enlace && foco === enlace.split('#')[1], `${url} foco ${foco}`);
    }
    // "Aparece en" de un término del subtema real.
    await ir(`${URL}#comando`);
    const ap = await evaluar(`[...document.querySelectorAll('#comando .aparece a')].map((a) => a.textContent + ' → ' + a.getAttribute('href'))`);
    comprobar('"comando" aparece en el subtema real', ap.some((t) => t.includes('/unidades/e0-terminal/e0-terminal-shell-basico')), JSON.stringify(ap));
  }

  console.log('\n== Sin JavaScript');
  await enviar('Emulation.setScriptExecutionDisabled', { value: true });
  await ir(URL);
  const sinjs = await evaluar(`(() => ({ total: document.querySelectorAll('[data-termino]').length, ocultos: [...document.querySelectorAll('[data-termino]')].filter((e) => e.getClientRects().length === 0).length, buscador: document.querySelector('[data-buscador]').getClientRects().length }))()`).catch(() => null);
  // Con scripts desactivados evaluate puede fallar: se reintenta tras reactivar solo para leer.
  await enviar('Emulation.setScriptExecutionDisabled', { value: false });
  comprobar('sin JS: lista completa visible y sin buscador', sinjs && sinjs.total > 0 && sinjs.ocultos === 0 && sinjs.buscador === 0, JSON.stringify(sinjs));

  comprobar('sin errores de consola ni de red', errores.length === 0, errores.join(' | '));
} catch (e) { console.log('EXCEPCIÓN', e.stack); process.exitCode = 1; } finally {
  const fallas = resumen();
  navegador.cerrar();
  sitio.cerrar();
  process.exit(fallas ? 1 : 0);
}
