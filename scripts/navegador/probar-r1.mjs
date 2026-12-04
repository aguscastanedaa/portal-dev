// R1: acceso gratuito o de pago. Insignias, filtro «Solo gratuitos», fichas, subtema; a 1280 y 390 px, con y sin JavaScript.
// Uso: node probar-r1.mjs <copia ficticia compilada>
import path from 'node:path';
import { abrirNavegador, informe, PERFILES, REPO, servir } from './cdp.mjs';

const [copia] = process.argv.slice(2);
const real = await servir(REPO, 4395);
const ficticia = await servir(copia, 4396);
const navegador = await abrirNavegador(path.join(PERFILES, 'perfil-r1'), 9395);
const { comprobar, resumen } = informe();
const capturas = `${REPO}/capturas/r1`;

try {
  const p = await navegador.pestana();
  const ir = async (url, ancho, js = true) => {
    await p.tamano(ancho, 900);
    await p.enviar('Emulation.setScriptExecutionDisabled', { value: !js });
    await p.ir(url);
  };
  const ev = (expresion) => p.evaluar(expresion);

  for (const w of [1280, 390]) {
    console.log(`\n== ${w} px`);
    await ir(`${real.url}/bibliografia`, w);
    let r = await ev(`(() => { const f = [...document.querySelectorAll('li[data-acceso-de]')]; return { n: f.length,
      conInsignia: f.filter((x) => x.querySelector('.insignia-acceso svg[aria-hidden=true]') && x.querySelector('.insignia-acceso').textContent.trim().length > 3).length,
      gratis: f.filter((x) => x.dataset.accesoDe === 'gratuito').length, pago: f.filter((x) => x.dataset.accesoDe === 'pago').length,
      desborde: document.documentElement.scrollWidth > innerWidth, filtros: !document.querySelector('[data-filtros]').hidden }; })()`);
    comprobar(`${w}: toda fila tiene su insignia con ícono oculto y texto`, r.n > 0 && r.conInsignia === r.n, `${r.conInsignia}/${r.n}`);
    comprobar(`${w}: hay recursos gratuitos y el de pago`, r.gratis > 0 && r.pago === 1, `gratis ${r.gratis}, pago ${r.pago}`);
    comprobar(`${w}: sin desborde horizontal`, !r.desborde);
    comprobar(`${w}: con JavaScript los filtros se ven`, r.filtros);
    await p.captura(`${capturas}/bibliografia-${w}.png`, true);
    const total = r.n;
    const gratis = r.gratis;

    r = await ev(`(async () => { const b = document.querySelector('[data-solo-gratuitos]'); b.focus(); const foco = document.activeElement === b;
      b.click(); await new Promise((x) => setTimeout(x, 100));
      return { foco, boton: b.tagName, pressed: b.getAttribute('aria-pressed'),
        visibles: [...document.querySelectorAll('li[data-acceso-de]')].filter((x) => !x.hidden).length,
        conteo: document.querySelector('[data-conteo]').textContent, role: document.querySelector('[data-conteo]').getAttribute('role') }; })()`);
    comprobar(`${w}: «Solo gratuitos» es un botón que recibe el foco`, r.foco && r.boton === 'BUTTON');
    comprobar(`${w}: queda presionado y deja solo los gratuitos`, r.pressed === 'true' && r.visibles === gratis, `${r.visibles}`);
    comprobar(`${w}: el anuncio dice la cantidad`, r.conteo === `${gratis} recursos, solo gratuitos` && r.role === 'status', r.conteo);
    await p.captura(`${capturas}/bibliografia-solo-gratuitos-${w}.png`, true);

    r = await ev(`(async () => { document.querySelector('[data-filtro="videos"]').click(); await new Promise((x) => setTimeout(x, 100));
      const v = [...document.querySelectorAll('li[data-acceso-de]')].filter((x) => !x.hidden).length;
      document.querySelector('[data-solo-gratuitos]').click(); document.querySelector('[data-filtro="todos"]').click(); await new Promise((x) => setTimeout(x, 100));
      return { v, todos: [...document.querySelectorAll('li[data-acceso-de]')].filter((x) => !x.hidden).length }; })()`);
    comprobar(`${w}: «Videos» más «Solo gratuitos» se combinan`, r.v === 5, `${r.v}`);
    comprobar(`${w}: al apagar los filtros vuelve la lista completa`, r.todos === total, `${r.todos}`);

    await ir(`${real.url}/bibliografia?recurso=hussein-nasser-redes-backend`, w);
    r = await ev(`document.querySelector('#ficha-hussein-nasser-redes-backend').innerText.replace(/\\s+/g, ' ')`);
    comprobar(`${w}: la ficha del curso de Udemy dice «De pago» y su nota`, /Acceso: De pago/.test(r) && /Udemy respondió 403/.test(r));
    await p.captura(`${capturas}/ficha-udemy-${w}.png`, true);
    await ir(`${real.url}/bibliografia?recurso=git-gittutorial`, w);
    r = await ev(`document.querySelector('#ficha-git-gittutorial').innerText.replace(/\\s+/g, ' ')`);
    comprobar(`${w}: la ficha de un recurso gratuito dice «Gratis»`, /Acceso: Gratis/.test(r));

    await ir(`${real.url}/bibliografia`, w, false);
    r = await ev(`(() => { const f = [...document.querySelectorAll('li[data-acceso-de]')];
      return { n: f.length, ocultas: f.filter((x) => x.hidden).length, insignias: document.querySelectorAll('.lista .insignia-acceso').length,
        filtros: document.querySelector('[data-filtros]').hidden, desborde: document.documentElement.scrollWidth > innerWidth }; })()`);
    comprobar(`${w}: sin JavaScript se ve la lista completa con todas sus insignias`, r.n === total && r.ocultas === 0 && r.insignias === total && !r.desborde);
    comprobar(`${w}: sin JavaScript no quedan controles de filtro a la vista`, r.filtros);

    await ir(`${ficticia.url}/bibliografia?recurso=curso-de-pago-ficticio`, w);
    r = await ev(`document.querySelector('#ficha-curso-de-pago-ficticio').innerText.replace(/\\s+/g, ' ')`);
    comprobar(`${w}: la ficha de un curso de pago muestra «De pago» y su nota`, /Acceso: De pago/.test(r) && /curso de pago inventado/.test(r));
    await p.captura(`${capturas}/ficha-pago-ficticia-${w}.png`, true);
    await ir(`${ficticia.url}/unidades/e0-alfa/e0-alfa-segundo`, w, false);
    r = await ev(`({ b: [...document.querySelectorAll('.referencias .insignia-acceso')].map((x) => x.dataset.acceso), desborde: document.documentElement.scrollWidth > innerWidth })`);
    comprobar(`${w}: el subtema marca la lectura de pago y la gratuita sin JavaScript`, r.b.includes('pago') && r.b.includes('gratuito') && !r.desborde, JSON.stringify(r.b));
  }
} finally {
  navegador.cerrar();
  real.cerrar();
  ficticia.cerrar();
}
process.exitCode = resumen() > 0 ? 1 : 0;
