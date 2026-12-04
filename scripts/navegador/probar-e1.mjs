// E1: subtema de muestra de la copia ficticia con los cuatro cuadros y una diapositiva larga. Uso: node probar-e1.mjs <copia>
import path from 'node:path';
import { abrirNavegador, esperar, informe, PERFILES, REPO, servir } from './cdp.mjs';

const [copia] = process.argv.slice(2);
const capturas = `${REPO}/capturas/paso3`;
const sitio = await servir(copia, 4371);
const nav = await abrirNavegador(path.join(PERFILES, 'perfil-e1'), 9371);
const { comprobar, resumen } = informe();
const URL = `${sitio.url}/unidades/e0-alfa/e0-alfa-visor`;
const ROT = ['Modelo mental', 'Error típico', 'Ejemplo', 'Ojo'];

try {
  console.log(`Navegador: ${nav.version}`);
  const p = await nav.pestana();
  const { evaluar, ir: irBase, clic, tecla, captura, tamano, enviar } = p;
  const ir = async (u) => { await irBase('about:blank'); await irBase(u); };
  const irA = async (n) => { for (let i = 0; i < 40; i++) { const c = await evaluar(`Number(document.querySelector('[data-visor-controles] [data-visor-contador]').textContent.split(' ')[0])`); if (c === n) return; await clic(c < n ? '[data-visor-accion="siguiente"]' : '[data-visor-accion="anterior"]'); } };
  const total = async () => evaluar(`document.querySelectorAll('[data-diapositiva]').length`);
  const vista = () => evaluar(`(() => { const s = [...document.querySelectorAll('[data-diapositiva]')].find((e) => e.getClientRects().length); return { titulo: s.querySelector('h3,h4')?.textContent, cuadros: [...s.querySelectorAll('.cuadro-nombre')].map((x) => x.textContent), iconos: [...s.querySelectorAll('.cuadro-icono')].every((i) => i.getAttribute('aria-hidden') === 'true'), desborde: document.documentElement.scrollWidth - document.documentElement.clientWidth, fuera: [...s.querySelectorAll('.cuadro')].filter((c) => c.getBoundingClientRect().right > innerWidth + 1).length }; })()`);

  for (const [ancho, alto] of [[1280, 800], [768, 1024], [390, 844]]) {
    await tamano(ancho, alto);
    await ir(URL);
    await evaluar(`localStorage.clear()`);
    await ir(URL);
    console.log(`\n== ${ancho} px`);
    const n = await total();
    comprobar('la muestra tiene 14 diapositivas', n === 14, n);
    await irA(8);
    let v = await vista();
    comprobar('diapositiva 8 (larga): los cuatro cuadros, en orden y con ícono oculto', JSON.stringify(v.cuadros) === JSON.stringify(ROT) && v.iconos, JSON.stringify(v));
    comprobar('sin desborde horizontal ni cuadros fuera de la pantalla', v.desborde <= 0 && v.fuera === 0);
    if (ancho !== 768) { await evaluar(`document.querySelector('.visor').scrollIntoView()`); await captura(`${capturas}/ficticio-cuadros-${ancho}.png`); }
    await tecla('n');
    const nota = await evaluar(`(() => { const e = document.querySelector('[data-visor-explicacion]'); const vis = [...e.querySelectorAll('.visor-nota')].filter((x) => x.getClientRects().length); return { abierta: !e.hidden, cuadros: vis.flatMap((x) => [...x.querySelectorAll('.cuadro-nombre')].map((y) => y.textContent)), codigoEnCuadro: !!vis[0]?.querySelector('.cuadro .bloque-comando'), desborde: document.documentElement.scrollWidth - document.documentElement.clientWidth }; })()`);
    comprobar('con N, la explicación trae los cuatro cuadros (uno con código) sin desborde', nota.abierta && JSON.stringify(nota.cuadros) === JSON.stringify(ROT) && nota.codigoEnCuadro && nota.desborde <= 0, JSON.stringify(nota));
    if (ancho !== 768) await captura(`${capturas}/ficticio-cuadros-nota-${ancho}.png`);
    await tecla('n');
    comprobar('sin desborde en la diapositiva larga', v.desborde <= 0 && v.fuera === 0);
    const alto15 = await evaluar(`[...document.querySelectorAll('[data-diapositiva]')].find((e) => e.getClientRects().length).querySelector('.visor-diapositiva').getBoundingClientRect().height`);
    comprobar('la diapositiva crece con su contenido (más alta que la pantalla)', alto15 > alto, `${Math.round(alto15)} px`);

    // Maximizado: se desplaza por dentro y todo se alcanza.
    await clic('[data-visor-accion="maximizar"]');
    await esperar(400);
    const m = await evaluar(`(() => { const e = document.querySelector('[data-visor-escenario]'); const d = [...document.querySelectorAll('[data-diapositiva]')].find((x) => x.getClientRects().length).querySelector('.visor-diapositiva'); const antes = e.scrollTop; e.scrollTop = e.scrollHeight; const ult = [...d.querySelectorAll('.markdown > *')].at(-1).getBoundingClientRect(); const er = e.getBoundingClientRect(); return { desplazable: e.scrollHeight > e.clientHeight + 1, alcanzaLoUltimo: ult.bottom <= er.bottom + 1, desborde: document.documentElement.scrollWidth - document.documentElement.clientWidth, tabindex: e.tabIndex }; })()`);
    comprobar('maximizado: la diapositiva larga se desplaza por dentro, se alcanza lo último y no hay desborde', m.desplazable && m.alcanzaLoUltimo && m.desborde <= 0 && m.tabindex === 0, JSON.stringify(m));
    if (ancho !== 768) await captura(`${capturas}/ficticio-larga-maximizada-${ancho}.png`);
    // Teclado dentro de la pantalla maximizada.
    await tecla('ArrowLeft');
    await esperar(150);
    const a14 = await evaluar(`document.querySelector('[data-visor-controles] [data-visor-contador]').textContent`);
    comprobar('maximizado: ← cambia de diapositiva', a14.startsWith('7 de'), a14);
    await tecla('ArrowRight');
    await tecla('n');
    comprobar('maximizado: N abre la explicación', await evaluar(`!document.querySelector('[data-visor-explicacion]').hidden`));
    await tecla('n');
    await tecla('Escape');
    await esperar(300);
    comprobar('maximizado: Esc sale', !(await evaluar(`document.querySelector('[data-visor]').classList.contains('visor-maximizado')`)));
  }

  console.log('\n== Con teclado, sin ratón (1280 px)');
  await tamano(1280, 800);
  await ir(URL);
  await evaluar(`localStorage.clear(); document.activeElement.blur()`);
  await ir(URL);
  await irA(8);
  let llego = false;
  await evaluar(`document.querySelector('[data-visor-escenario]').focus(); window.scrollTo(0,0)`);
  for (let i = 0; i < 12 && !llego; i++) { await tecla('Tab'); llego = await evaluar(`document.activeElement.matches('.cuadro a, .cuadro .referencia, .cuadro button')`); }
  comprobar('con Tab se llega a un enlace dentro de un cuadro y tiene foco visible', llego && (await evaluar(`parseFloat(getComputedStyle(document.activeElement).outlineWidth) >= 2`)));

  console.log('\n== Sin JavaScript');
  await enviar('Emulation.setScriptExecutionDisabled', { value: true });
  await ir(URL);
  await enviar('Emulation.setScriptExecutionDisabled', { value: false });
  const sj = await evaluar(`(() => ({ cuadros: [...document.querySelectorAll('.cuadro')].filter((c) => c.getClientRects().length).length, notas: [...document.querySelectorAll('.visor-nota')].filter((c) => c.getClientRects().length).length, diapositivas: [...document.querySelectorAll('[data-diapositiva]')].filter((c) => c.getClientRects().length).length, desborde: document.documentElement.scrollWidth - document.documentElement.clientWidth, js: document.documentElement.classList.contains('js') }))()`);
  comprobar('sin JS: se ven todas las diapositivas con sus cuadros y notas, sin desborde', sj.diapositivas === 14 && sj.cuadros === 8 && sj.notas >= 11 && sj.desborde <= 0 && !sj.js, JSON.stringify(sj));
  await tamano(390, 844);
  await ir(URL);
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
