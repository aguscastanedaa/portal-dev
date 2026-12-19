// C5: subtemas 8 y 9 (e0-git) sobre el sitio real compilado: diapositivas, cuadros, términos, referencias, cuestionario y mejor resultado por alcance.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { abrirNavegador, esperar, informe, PERFILES, REPO, servir } from './cdp.mjs';

const repo = REPO;
const capturas = `${repo}/capturas/c5`;
const sitio = await servir(repo, 4393);
const nav = await abrirNavegador(path.join(PERFILES, 'perfil-c5'), 9393);
const { comprobar, resumen } = informe();
const ROTULO = { MODELO: 'Modelo mental', ERROR: 'Error típico', EJEMPLO: 'Ejemplo', OJO: 'Ojo' };
const SUBTEMAS = [
  { id: 'e0-git-ramas-merge', titulo: 'Ramas y fusión', min: '100 min estimados', preguntas: 3, diapositivas: 25 },
  { id: 'e0-git-remotos', titulo: 'Repositorios remotos', min: '100 min estimados', preguntas: 3, diapositivas: 26 },
];
const UNIDAD = 'e0-git';
const recursos = Object.fromEntries([...readFileSync(`${repo}/content/datos/recursos.yaml`, 'utf8').matchAll(/^- id: (\S+)\n(?:.*\n)*?  url: (\S+)\n/gm)].map((m) => [m[1], m[2]]));

try {
  console.log(`Navegador: ${nav.version}`);
  const p = await nav.pestana();
  const { evaluar, ir: irBase, clic, captura, tamano, empezar } = p;
  const ir = async (u) => { await irBase('about:blank'); await irBase(u); };

  for (const st of SUBTEMAS) {
    const URL_ST = `${sitio.url}/unidades/${UNIDAD}/${st.id}`;
    const md = readFileSync(`${repo}/content/unidades/${UNIDAD}/subtemas/${st.id}/presentacion.md`, 'utf8');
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
        comprobar('las pestañas de subtemas no actuales usan --borde-control (rgb 140,138,132)', portada.pestanas === 4 && portada.borde.length === 3 && portada.borde.every((c) => c === 'rgb(140, 138, 132)'), JSON.stringify(portada.borde));
        await captura(`${capturas}/${st.id}-portada-1280.png`);
      } else await captura(`${capturas}/${st.id}-portada-390.png`);
      if (ancho === 1280) {
        comprobar(`el subtema tiene ${st.diapositivas} diapositivas`, total === st.diapositivas, String(total));
        const texto = async (n) => evaluar(`(() => { const s = document.querySelector('[data-diapositiva="${n}"]'); return { titulo: s.querySelector('h3')?.textContent ?? '', texto: s.textContent.replace(/\\s+/g, ' ') }; })()`);
        if (st.id === 'e0-git-ramas-merge') {
          const d = await texto(14);
          comprobar('diapositiva 14: el conflicto, con el aviso real de Git', d.titulo === 'Cuando dos ramas cambian la misma línea' && d.texto.includes('CONFLICT (content): Merge conflict in titulo.txt'), d.titulo + ' | ' + d.texto.slice(0, 120));
          const mk = await texto(15);
          comprobar('diapositiva 15: los marcadores reales en el archivo', mk.titulo === 'Leer los marcadores' && mk.texto.includes('<<<<<<< HEAD') && mk.texto.includes('>>>>>>> dulce'), mk.titulo);
          const m = await texto(18);
          comprobar('diapositiva 18: abortar una fusión con git merge --abort', m.titulo === 'Abortar una fusión' && m.texto.includes('git merge --abort'), m.titulo);
        }
        if (st.id === 'e0-git-remotos') {
          const d = await texto(10);
          comprobar('diapositiva 10: el envío rechazado, con el mensaje real de Git', d.titulo === 'Un envío rechazado' && d.texto.includes('[rejected]') && d.texto.includes('fetch first'), d.titulo + ' | ' + d.texto.slice(0, 100));
          const c = await texto(13);
          comprobar('diapositiva 13: git remote add y git push -u, con git status y git branch -vv, y la variante de GitHub por SSH marcada como no probada', c.titulo === 'Conectar un repositorio que ya existe' && ['git remote add origin ../nuevo.git', 'git push -u origin main', 'git branch -vv', 'git status', "branch 'main' set up to track 'origin/main'", 'git@github.com:USUARIO/REPOSITORIO.git'].every((x) => c.texto.includes(x)) && /No probado/.test(c.texto), c.titulo);
          const k = await texto(16);
          comprobar('diapositiva 16: ssh-keygen con -f dentro de la carpeta de práctica, sin tocar .ssh', k.titulo === 'Crear el par con ssh-keygen' && k.texto.includes('ssh-keygen -t ed25519 -f claves/mi_clave') && !/\/\.ssh\//.test(k.texto), k.titulo);
          const g = await texto(19);
          comprobar('diapositiva 19: lo probado por el usuario con GitHub se dice como tal, sin su nombre real, y lo que falta sigue marcado como no probado', /probado por el usuario/i.test(g.titulo) && /2026-12-19/.test(g.texto) && /No probado/.test(g.texto) && /clonar por SSH/.test(g.texto) && g.texto.includes('SHA256:+DiY3wvvV6TuJJhbpZisF/zLDA0zPMSvHdkr4UvCOqU') && g.texto.includes('Hi USUARIO!'), g.titulo);
          const t = (await Promise.all([15, 16, 17, 18].map(texto))).map((x) => x.texto).join(' ');
          comprobar('ninguna diapositiva de claves muestra el contenido de una clave privada', !/BEGIN OPENSSH PRIVATE KEY|PRIVATE KEY-----/.test(t) && t.includes('ssh-ed25519 AAAA'), '');
        }
      }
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

  console.log('\n######## Cuestionario real: solo un subtema (3 preguntas cada uno) y toda la unidad (12)');
  for (const ancho of [1280, 390]) {
    await tamano(ancho, ancho === 390 ? 844 : 800);
    for (const st of SUBTEMAS) {
      const QUIZ = `${sitio.url}/unidades/${UNIDAD}/cuestionario?desde=${st.id}`;
      await ir(QUIZ);
      await evaluar(`localStorage.clear()`);
      await ir(QUIZ);
      await empezar(st.id);
      const { preguntas } = await evaluar(`JSON.parse(document.querySelector('[data-datos]').textContent)`);
      const posicion = await evaluar(`document.querySelector('[data-posicion]').textContent`);
      comprobar(`${ancho} px, ${st.id}: el cuestionario del subtema se ofrece con ${st.preguntas} preguntas`, posicion.includes(`de ${st.preguntas}`), posicion);
      const desbordes = [];
      for (let n = 1; n <= st.preguntas; n++) {
        const enun = await evaluar(`document.querySelector('[data-vista="pregunta"] [data-enunciado]').textContent`);
        const q = preguntas.find((x) => x.enunciado === enun);
        const elegida = n < st.preguntas ? q.correcta : q.opciones.find((o) => o.id !== q.correcta).id;
        await evaluar(`document.querySelector('[data-opciones] input[value="${elegida}"]').click(); document.querySelector('[data-confirmar]').click()`);
        desbordes.push(await evaluar(`document.documentElement.scrollWidth - document.documentElement.clientWidth`));
        await evaluar(`document.querySelector('[data-continuar]').click()`);
      }
      const r = await evaluar(`({ puntaje: document.querySelector('[data-puntaje]').textContent, guardado: document.querySelector('[data-guardado]').textContent, alcance: document.querySelector('[data-alcance-elegido]').textContent })`);
      const bien = st.preguntas - 1;
      comprobar(`${ancho} px, ${st.id}: el resultado dice ${bien} de ${st.preguntas} y se guarda el intento`, r.puntaje.includes(`${bien} de ${st.preguntas}`) && r.guardado === 'Intento guardado en tu historial.', JSON.stringify(r).slice(0, 220));
      const hist = await evaluar(`JSON.parse(localStorage.getItem('formacion.progreso.v1')).cuestionarios['e0-git'].at(-1).alcance`);
      comprobar(`${ancho} px, ${st.id}: el intento guarda su alcance (solo ese subtema)`, hist === 'subtema:' + st.id, String(hist));
      comprobar(`${ancho} px, ${st.id}: sin desplazamiento horizontal durante el cuestionario`, desbordes.every((d) => d <= 0), desbordes.join());
    }
    // Toda la unidad: 15 preguntas, sin errores de forma al recorrerlas
    const QUIZ = `${sitio.url}/unidades/${UNIDAD}/cuestionario`;
    await ir(QUIZ);
    await evaluar(`localStorage.clear()`);
    await ir(QUIZ);
    await empezar();
    const { preguntas } = await evaluar(`JSON.parse(document.querySelector('[data-datos]').textContent)`);
    comprobar(`${ancho} px: toda la unidad carga con 12 preguntas de los cuatro subtemas`, preguntas.length === 12 && new Set(preguntas.map((x) => x.subtema)).size === 4, preguntas.length);
    for (let n = 1; n <= 12; n++) {
      const enun = await evaluar(`document.querySelector('[data-vista="pregunta"] [data-enunciado]').textContent`);
      const q = preguntas.find((x) => x.enunciado === enun);
      await evaluar(`document.querySelector('[data-opciones] input[value="${q.correcta}"]').click(); document.querySelector('[data-confirmar]').click(); document.querySelector('[data-continuar]').click()`);
    }
    const r = await evaluar(`document.querySelector('[data-puntaje]').textContent`);
    comprobar(`${ancho} px: toda la unidad: 12 de 12 al responder todo bien`, r.includes('12 de 12'), r);
    if (ancho === 1280) await captura(`${capturas}/cuestionario-resultado-1280.png`, true);
  }

  console.log('\n######## Unidad: tarjetas y cuatro subtemas, y mejor resultado por alcance');
  await tamano(1280, 800);
  await ir(`${sitio.url}/unidades/${UNIDAD}`);
  const u = await evaluar(`(() => ({ tarjetas: [...document.querySelectorAll('ol > li h2, ol > li h3')].length, enlaces: [...document.querySelectorAll('a[href^="/unidades/e0-git/e0-git-"]')].map((a) => a.getAttribute('href')), cuestionario: document.body.innerText.match(/\\d+ preguntas/)?.[0], fuentes: document.querySelectorAll('a.fuente').length, desborde: document.documentElement.scrollWidth - document.documentElement.clientWidth }))()`);
  comprobar('la unidad enlaza a los cuatro subtemas escritos y dice 12 preguntas', ['e0-git-concepto-config', 'e0-git-commits-historial', 'e0-git-ramas-merge', 'e0-git-remotos'].every((id) => u.enlaces.some((h) => h.includes(id))) && u.cuestionario === '12 preguntas' && u.fuentes >= 6 && u.desborde <= 0, JSON.stringify(u));
  await captura(`${capturas}/unidad-1280.png`, true);

  // Mejor resultado por alcance: un intento de un subtema no tapa el de toda la unidad.
  await evaluar(`(() => { const d = JSON.parse(localStorage.getItem('formacion.progreso.v1')); d.cuestionarios['e0-git'] = [
    { fecha: '2026-12-02', aciertos: 3, total: 3, semilla: 1, alcance: 'subtema:e0-git-ramas-merge' },
    { fecha: '2026-12-03', aciertos: 12, total: 12, semilla: 2, alcance: 'unidad' },
    { fecha: '2026-12-04', aciertos: 2, total: 3, semilla: 3, alcance: 'subtema:e0-git-remotos' }];
    localStorage.setItem('formacion.progreso.v1', JSON.stringify(d)); })()`);
  await ir(`${sitio.url}/unidades/${UNIDAD}`);
  await esperar(300);
  const mj = await evaluar(`[...document.querySelectorAll('[data-historial] [data-mejores] li')].map((x) => x.textContent)`);
  comprobar('mejor resultado por alcance: toda la unidad 12 de 12, ramas 3 de 3 y remotos 2 de 3', mj.length === 3 && mj[0] === 'Toda la unidad — 12 de 12 aciertos (100 %) · 03/12/2026' && mj[1].endsWith(' — 3 de 3 aciertos (100 %) · 02/12/2026') && mj[2].endsWith(' — 2 de 3 aciertos (66 %) · 04/12/2026'), mj.join(' | '));
  await captura(`${capturas}/unidad-mejores-1280.png`, true);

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
