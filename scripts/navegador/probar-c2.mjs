// C2: subtemas 2 y 3 sobre el sitio real compilado: diapositivas, cuadros, términos, referencias, cuestionario.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { abrirNavegador, esperar, informe, PERFILES, REPO, servir } from './cdp.mjs';

const repo = REPO;
const capturas = `${repo}/capturas/c2`;
const sitio = await servir(repo, 4380);
const nav = await abrirNavegador(path.join(PERFILES, 'perfil-c2'), 9380);
const { comprobar, resumen } = informe();
const ROTULO = { MODELO: 'Modelo mental', ERROR: 'Error típico', EJEMPLO: 'Ejemplo', OJO: 'Ojo' };
const SUBTEMAS = [
  { id: 'e0-terminal-archivos-comandos', titulo: 'Archivos y comandos: explorar, crear, mover, borrar y encontrar programas', min: '100 min estimados' },
  { id: 'e0-terminal-redireccion-pipes', titulo: 'Redirección y tuberías: guardar y combinar la salida de los comandos', min: '100 min estimados' },
];
const recursos = Object.fromEntries([...readFileSync(`${repo}/content/datos/recursos.yaml`, 'utf8').matchAll(/^- id: (\S+)\n(?:.*\n)*?  url: (\S+)\n/gm)].map((m) => [m[1], m[2]]));

try {
  console.log(`Navegador: ${nav.version}`);
  const p = await nav.pestana();
  const { evaluar, ir: irBase, clic, tecla, captura, tamano, empezar } = p;
  const ir = async (u) => { await irBase('about:blank'); await irBase(u); };

  for (const st of SUBTEMAS) {
    const URL_ST = `${sitio.url}/unidades/e0-terminal/${st.id}`;
    const md = readFileSync(`${repo}/content/unidades/e0-terminal/subtemas/${st.id}/presentacion.md`, 'utf8');
    const partes = md.split(/\n---\n/).filter((x) => x.trim());
    const esperadas = partes.map((q) => {
      const [visible, ...resto] = q.split(/^Note:/m);
      return { cuadros: [...visible.matchAll(/^> \[!([A-Z]+)\]$/gm)].map((m) => m[1]), enNota: [...resto.join('').matchAll(/^> \[!([A-Z]+)\]$/gm)].map((m) => m[1]) };
    });
    const total = partes.length;
    const nCuadros = esperadas.reduce((n, e) => n + e.cuadros.length + e.enNota.length, 0);
    console.log(`\n######## ${st.id}: ${total} diapositivas, ${nCuadros} cuadros en el texto`);

    for (const ancho of [1280, 390]) {
      await tamano(ancho, ancho === 390 ? 844 : 800);
      await ir(URL_ST);
      await evaluar(`localStorage.clear()`);
      await ir(URL_ST);
      console.log(`== ${ancho} px`);
      if (ancho === 1280) {
        const portada = await evaluar(`(() => { const q = document.querySelector('.portada'); return { titulo: q.querySelector('h1').textContent, datos: q.querySelector('.portada-datos').innerText.replace(/\\s+/g, ' '), requiere: q.querySelector('.requiere').innerText.replace(/\\s+/g, ' '), pestanas: [...document.querySelectorAll('.pestanas a')].length, borde: [...document.querySelectorAll('.pestanas a:not([aria-current])')].map((a) => getComputedStyle(a).borderTopColor) }; })()`);
        comprobar('portada: título, minutos, diapositivas y requisitos', portada.titulo === st.titulo && portada.datos.includes(st.min) && portada.datos.includes(`${total} diapositivas`) && /Requiere:/.test(portada.requiere) && !/ningún/.test(portada.requiere), JSON.stringify(portada).slice(0, 300));
        comprobar('las pestañas de subtemas no actuales usan --borde-control (rgb 140,138,132)', portada.pestanas === 5 && portada.borde.length === 4 && portada.borde.every((c) => c === 'rgb(140, 138, 132)'), JSON.stringify(portada.borde));
        await captura(`${capturas}/${st.id}-portada-1280.png`);
      } else await captura(`${capturas}/${st.id}-portada-390.png`);
      const malos = { contador: [], cuadros: [], nota: [], desborde: [], marcas: [], terminos: [], refs: [] };
      for (let n = 1; n <= total; n++) {
        const l = await evaluar(`(() => {
          const s = [...document.querySelectorAll('[data-diapositiva]')].find((e) => e.getClientRects().length);
          return {
            n: Number(s.dataset.diapositiva), contador: document.querySelector('[data-visor-controles] [data-visor-contador]').textContent.trim(),
            cuadros: [...s.querySelectorAll('.cuadro')].map((x) => ({ r: x.querySelector('.cuadro-nombre').textContent, i: x.querySelector('svg')?.getAttribute('aria-hidden'), dentro: x.getBoundingClientRect().right <= innerWidth + 1 })),
            desborde: document.documentElement.scrollWidth - document.documentElement.clientWidth,
            marcas: /\\[![A-Z]+\\]|\\{\\{/.test(s.innerText),
            terminos: [...s.querySelectorAll('button.termino')].map((b) => b.getAttribute('popovertarget')),
            refs: [...s.querySelectorAll('a.referencia')].map((a) => ({ detalle: a.getAttribute('href'), fuente: (() => { let s = a.nextElementSibling; if (s?.matches('.insignia-acceso')) s = s.nextElementSibling; return s?.matches('a.fuente') ? s.getAttribute('href') : null; })() })),
          };
        })()`);
        if (l.n !== n || l.contador !== `${n} de ${total}`) malos.contador.push(`${n}: ${l.contador}`);
        const esp = esperadas[n - 1].cuadros.map((t) => ROTULO[t]);
        if (JSON.stringify(l.cuadros.map((c) => c.r)) !== JSON.stringify(esp) || l.cuadros.some((c) => c.i !== 'true' || !c.dentro)) malos.cuadros.push(`${n}: ${l.cuadros.map((c) => c.r)} ≠ ${esp}`);
        if (l.desborde > 0) malos.desborde.push(`${n}: ${l.desborde}`);
        if (l.marcas) malos.marcas.push(n);
        for (const r of l.refs) {
          const id = decodeURIComponent(r.detalle.split('=')[1]);
          if (r.fuente !== recursos[id]) malos.refs.push(`${n}: ${r.detalle} → ${r.fuente}`);
        }
        // Cada término de la diapositiva abre su definición, con enlace al glosario.
        for (const destino of l.terminos) {
          await evaluar(`document.querySelector('button.termino[popovertarget="${destino}"]').click()`);
          await esperar(60);
          const d = await evaluar(`(() => { const v = document.getElementById('${destino}'); return { abierta: v.matches(':popover-open'), enlace: v.querySelector('a[href^="/glosario#"]')?.getAttribute('href'), titulo: v.querySelector('.definicion-titulo')?.textContent.trim() }; })()`);
          if (!d.abierta || !d.enlace || !d.titulo) malos.terminos.push(`${n}: ${destino}`);
          await evaluar(`document.getElementById('${destino}').hidePopover()`);
        }
        await clic('[data-visor-accion="explicacion"]');
        const e = await evaluar(`(() => { const x = document.querySelector('[data-visor-explicacion]'); const vis = [...x.querySelectorAll('.visor-nota')].filter((y) => y.getClientRects().length); return { abierta: !x.hidden, cuadros: vis.flatMap((v) => [...v.querySelectorAll('.cuadro-nombre')].map((y) => y.textContent)), texto: x.innerText.length, desborde: x.scrollWidth - x.clientWidth, pag: document.documentElement.scrollWidth - document.documentElement.clientWidth }; })()`);
        const espNota = esperadas[n - 1].enNota.map((t) => ROTULO[t]);
        if (!e.abierta || e.texto < 40 || JSON.stringify(e.cuadros) !== JSON.stringify(espNota) || e.desborde > 0 || e.pag > 0) malos.nota.push(`${n}: ${JSON.stringify(e)}`);
        await clic('[data-visor-accion="explicacion"]');
        if (n < total) await clic('[data-visor-accion="siguiente"]');
      }
      comprobar(`${total} diapositivas: contador correcto en todas`, malos.contador.length === 0, malos.contador.slice(0, 3).join(' | '));
      comprobar('cuadros: rótulo escrito, ícono oculto, dentro de la pantalla, en cada diapositiva', malos.cuadros.length === 0, malos.cuadros.slice(0, 3).join(' | '));
      comprobar('la explicación ampliada abre en todas, con sus cuadros y sin desborde', malos.nota.length === 0, malos.nota.slice(0, 2).join(' | '));
      comprobar('la página no se desplaza en horizontal en ninguna', malos.desborde.length === 0, malos.desborde.slice(0, 5).join(' | '));
      comprobar('ninguna marca [!…] ni {{…}} a la vista', malos.marcas.length === 0, malos.marcas.join());
      comprobar('cada término abre su definición, con título y enlace al glosario', malos.terminos.length === 0, malos.terminos.slice(0, 4).join(' | '));
      comprobar('cada referencia del texto lleva al detalle y, al lado, a la fuente original (url del catálogo)', malos.refs.length === 0, malos.refs.join(' | '));
      if (ancho === 1280) {
        // Lista de lectura y fuentes.
        const lectura = await evaluar(`[...document.querySelectorAll('[aria-labelledby="bibliografia"] li')].map((li) => ({ detalle: li.querySelector('a:not(.fuente)')?.getAttribute('href'), fuente: li.querySelector('a.fuente')?.getAttribute('href'), blank: li.querySelector('a.fuente')?.target, rel: li.querySelector('a.fuente')?.rel }))`);
        comprobar(`lista de lectura (${lectura.length} fuentes): detalle y «Abrir la fuente» con la url del catálogo, pestaña nueva y rel seguro`, lectura.length >= 3 && lectura.every((x) => x.fuente === recursos[decodeURIComponent(x.detalle.split('=')[1])] && x.blank === '_blank' && x.rel === 'noopener noreferrer'), JSON.stringify(lectura).slice(0, 200));
      }
    }

    // Términos: sin JavaScript todos los términos tienen su definición en la página.
    await tamano(1280, 800);
    await p.enviar('Emulation.setScriptExecutionDisabled', { value: true });
    await ir(URL_ST);
    await p.enviar('Emulation.setScriptExecutionDisabled', { value: false });
    const sj = await evaluar(`(() => ({ diap: [...document.querySelectorAll('[data-diapositiva]')].filter((s) => s.getClientRects().length).length, desborde: document.documentElement.scrollWidth - document.documentElement.clientWidth, botones: [...document.querySelectorAll('button.termino')].every((b) => document.getElementById(b.getAttribute('popovertarget'))) }))()`);
    comprobar('sin JavaScript: se ven todas las diapositivas, cada término tiene su ventana y no hay desborde', sj.diap === total && sj.botones && sj.desborde <= 0, JSON.stringify(sj));
  }

  console.log('\n######## Cuestionario real (15 preguntas)');
  for (const ancho of [1280, 390]) {
    await tamano(ancho, ancho === 390 ? 844 : 800);
    const QUIZ = `${sitio.url}/unidades/e0-terminal/cuestionario?desde=e0-terminal-redireccion-pipes`;
    await ir(QUIZ);
    await evaluar(`localStorage.clear()`);
    await ir(QUIZ);
    await empezar();
    const { preguntas } = await evaluar(`JSON.parse(document.querySelector('[data-datos]').textContent)`);
    comprobar(`${ancho} px: el cuestionario carga con 15 preguntas de los cinco subtemas`, preguntas.length === 15, preguntas.length);
    let aciertos = 0;
    const desbordes = [];
    for (let n = 1; n <= 15; n++) {
      const q = preguntas[n - 1];
      const acierta = n % 3 !== 0; // 10 de 15
      const elegida = acierta ? q.correcta : q.opciones.find((o) => o.id !== q.correcta).id;
      if (acierta) aciertos += 1;
      await evaluar(`document.querySelector('[data-opciones] input[value="${elegida}"]').click(); document.querySelector('[data-confirmar]').click()`);
      desbordes.push(await evaluar(`document.documentElement.scrollWidth - document.documentElement.clientWidth`));
      const marca = await evaluar(`document.querySelector('[data-anuncio]')?.textContent.trim().slice(0, 40) ?? ''`);
      await evaluar(`document.querySelector('[data-continuar]').click()`);
    }
    const r = await evaluar(`({ puntaje: document.querySelector('[data-puntaje]').textContent, fallas: document.querySelectorAll('[data-fallas] li, [data-fallas] > *').length, guardado: document.querySelector('[data-guardado]').textContent, volver: [...document.querySelectorAll('a')].some((a) => /Volver al subtema/.test(a.textContent)) })`);
    comprobar(`${ancho} px: se responde todo y el resultado dice ${aciertos} de 15`, r.puntaje.includes(`${aciertos} de 15`) && r.guardado === 'Intento guardado en tu historial.', JSON.stringify(r).slice(0, 220));
    comprobar(`${ancho} px: sin desplazamiento horizontal durante el cuestionario`, desbordes.every((d) => d <= 0), desbordes.join());
    if (ancho === 1280) await captura(`${capturas}/cuestionario-resultado-1280.png`, true);
  }

  console.log('\n######## Unidad: tarjetas y tres subtemas');
  await tamano(1280, 800);
  await ir(`${sitio.url}/unidades/e0-terminal`);
  const u = await evaluar(`(() => ({ tarjetas: [...document.querySelectorAll('ol > li h2, ol > li h3')].length, enlaces: [...document.querySelectorAll('a[href^="/unidades/e0-terminal/e0-terminal-"]')].map((a) => a.getAttribute('href')), cuestionario: document.body.innerText.match(/\\d+ preguntas/)?.[0], fuentes: document.querySelectorAll('a.fuente').length, desborde: document.documentElement.scrollWidth - document.documentElement.clientWidth }))()`);
  comprobar('la unidad enlaza a los tres subtemas y dice 9 preguntas', ['e0-terminal-shell-basico', 'e0-terminal-archivos-comandos', 'e0-terminal-redireccion-pipes'].every((id) => u.enlaces.some((h) => h.includes(id))) && u.cuestionario === '15 preguntas' && u.fuentes >= 6 && u.desborde <= 0, JSON.stringify(u));
  await captura(`${capturas}/unidad-1280.png`, true);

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
