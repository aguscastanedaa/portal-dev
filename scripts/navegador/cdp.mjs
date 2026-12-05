// Control mínimo de Edge sin interfaz por el protocolo de depuración. Sin dependencias.
import { spawn, spawnSync } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import net from 'node:net';
import { tmpdir } from 'node:os';
import path from 'node:path';

/** Raíz del repositorio y carpeta temporal de los perfiles de Edge (nada queda dentro del repositorio). */
export const REPO = path.resolve(import.meta.dirname, '../..').replaceAll('\\', '/');
export const PERFILES = path.join(tmpdir(), 'portal-navegador');

export const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * A4 (C6): antes cada script tenía puertos y perfiles de Edge fijos. Si otra ejecución (o un Edge que todavía no
 * había terminado) usaba lo mismo, el script moría al arrancar —por ejemplo con EPERM al borrar el perfil— y el
 * corredor lo mostraba como «SIN RESUMEN». Ahora cada ejecución pide un puerto libre al sistema y un perfil propio.
 */
function puertoLibre() {
  return new Promise((ok, mal) => {
    const servidor = net.createServer();
    servidor.on('error', mal);
    servidor.listen(0, '127.0.0.1', () => {
      const { port } = servidor.address();
      servidor.close(() => ok(port));
    });
  });
}

/** Termina el proceso y todo lo que lanzó (en Windows, `kill()` deja procesos hijos de Edge vivos un rato). */
function terminarArbol(proceso) {
  if (proceso.exitCode !== null || proceso.pid === undefined) return;
  if (process.platform === 'win32') spawnSync('taskkill', ['/PID', String(proceso.pid), '/T', '/F'], { stdio: 'ignore' });
  else proceso.kill();
}

/** El argumento `puertoSugerido` se conserva por compatibilidad con los scripts, pero ya no se usa. */
export async function servir(raiz, _puertoSugerido) {
  const puerto = await puertoLibre();
  const proceso = spawn(process.execPath, ['node_modules/astro/bin/astro.mjs', 'preview', '--port', String(puerto)], {
    cwd: raiz,
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let salida = '';
  proceso.stdout.on('data', (d) => (salida += d));
  proceso.stderr.on('data', (d) => (salida += d));
  for (let i = 0; i < 300 && proceso.exitCode === null; i++) {
    await esperar(200);
    try {
      const r = await fetch(`http://localhost:${puerto}/roadmap`);
      if (r.ok) return { url: `http://localhost:${puerto}`, cerrar: () => terminarArbol(proceso), salida: () => salida };
    } catch {}
  }
  terminarArbol(proceso);
  throw new Error(`El servidor no respondió:\n${salida}`);
}

/** `perfilSugerido` solo da el nombre base: la carpeta real es única por proceso y por llamada. `_puertoSugerido` ya no se usa. */
let abiertos = 0;
export async function abrirNavegador(perfilSugerido, _puertoSugerido = 0, preferencias = null) {
  const puerto = await puertoLibre();
  const perfil = `${perfilSugerido}-${process.pid}-${++abiertos}`;
  rmSync(perfil, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  mkdirSync(perfil, { recursive: true });
  if (preferencias) {
    mkdirSync(path.join(perfil, 'Default'), { recursive: true });
    writeFileSync(path.join(perfil, 'Default', 'Preferences'), JSON.stringify(preferencias));
  }
  const ejecutable = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
  const proceso = spawn(ejecutable, [
    '--headless=new', `--remote-debugging-port=${puerto}`, `--user-data-dir=${perfil}`,
    '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--hide-scrollbars',
    '--window-size=1280,800', 'about:blank',
  ], { stdio: 'ignore' });
  let version;
  for (let i = 0; i < 300 && !version && proceso.exitCode === null; i++) {
    await esperar(200);
    try { version = await (await fetch(`http://127.0.0.1:${puerto}/json/version`)).json(); } catch {}
  }
  if (!version) { terminarArbol(proceso); throw new Error('Edge no abrió el puerto de depuración'); }

  async function pestana() {
    const destino = await (await fetch(`http://127.0.0.1:${puerto}/json/new?about:blank`, { method: 'PUT' })).json();
    const ws = new WebSocket(destino.webSocketDebuggerUrl);
    await new Promise((ok, mal) => { ws.onopen = ok; ws.onerror = mal; });
    let id = 0;
    const pendientes = new Map();
    const oyentes = new Map();
    const errores = [];
    const pedidos = [];
    ws.onmessage = ({ data }) => {
      const m = JSON.parse(data);
      if (m.id) {
        const p = pendientes.get(m.id);
        pendientes.delete(m.id);
        m.error ? p.mal(new Error(`${p.metodo}: ${m.error.message}`)) : p.ok(m.result);
        return;
      }
      if (m.method === 'Runtime.exceptionThrown') errores.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
      if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(m.params.type)) {
        errores.push(`consola ${m.params.type}: ${m.params.args.map((a) => a.value ?? a.description).join(' ')}`);
      }
      if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errores.push(`${m.params.entry.text} ${m.params.entry.url ?? ''}`);
      if (m.method === 'Network.requestWillBeSent') pedidos.push(m.params.request.url);
      oyentes.get(m.method)?.splice(0).forEach((f) => f(m.params));
    };
    const enviar = (metodo, params = {}) => new Promise((ok, mal) => {
      pendientes.set(++id, { ok, mal, metodo });
      ws.send(JSON.stringify({ id, method: metodo, params }));
    });
    const evento = (metodo, ms = 30000) => new Promise((ok, mal) => {
      const reloj = setTimeout(() => mal(new Error(`sin evento ${metodo}`)), ms);
      if (!oyentes.has(metodo)) oyentes.set(metodo, []);
      oyentes.get(metodo).push((p) => { clearTimeout(reloj); ok(p); });
    });
    for (const dominio of ['Page', 'Runtime', 'Log', 'Network']) await enviar(`${dominio}.enable`);
    await enviar('Network.setCacheDisabled', { cacheDisabled: true });
    const tamano = (width, height) => enviar('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
    await tamano(1280, 800);

    const evaluar = async (expresion) => {
      const r = await enviar('Runtime.evaluate', { expression: expresion, returnByValue: true, awaitPromise: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
      return r.result.value;
    };
    const cargada = async (accion) => { const p = evento('Page.loadEventFired'); await accion(); await p; await esperar(250); };
    const ir = async (url) => { await enviar('Page.bringToFront'); await cargada(() => enviar('Page.navigate', { url })); };
    const recargar = async () => { await enviar('Page.bringToFront'); await cargada(() => enviar('Page.reload')); };
    const TECLAS = { Tab: 9, Enter: 13, Escape: 27, ' ': 32, ArrowDown: 40, ArrowUp: 38, ArrowRight: 39, ArrowLeft: 37, n: 78 };
    const tecla = async (key, modifiers = 0) => {
      const codigo = TECLAS[key];
      const text = key === 'Enter' ? '\r' : key === ' ' ? ' ' : key === 'n' && !modifiers ? 'n' : undefined;
      await enviar('Input.dispatchKeyEvent', { type: text ? 'keyDown' : 'rawKeyDown', key, code: key === ' ' ? 'Space' : key === 'n' ? 'KeyN' : key, windowsVirtualKeyCode: codigo, text, modifiers });
      await enviar('Input.dispatchKeyEvent', { type: 'keyUp', key, code: key === ' ' ? 'Space' : key === 'n' ? 'KeyN' : key, windowsVirtualKeyCode: codigo, modifiers });
      await esperar(120);
    };
    /** Clic real del ratón en el centro del elemento (respeta lo que esté encima). */
    const clic = async (selector) => {
      const r = await evaluar(`(() => { const e = document.querySelector(${JSON.stringify(selector)}); if (!e) return null; e.scrollIntoView({block:'center'}); const b = e.getBoundingClientRect(); return {x: b.x + b.width/2, y: b.y + b.height/2, w: b.width}; })()`);
      if (!r || !r.w) throw new Error(`No se puede hacer clic en ${selector}`);
      for (const type of ['mousePressed', 'mouseReleased']) await enviar('Input.dispatchMouseEvent', { type, x: r.x, y: r.y, button: 'left', clickCount: 1 });
      await esperar(300);
    };
    const captura = async (archivo, completa = false) => {
      // Una pestaña en segundo plano tarda minutos en dibujar: se trae al frente.
      await enviar('Page.bringToFront');
      const { data } = await enviar('Page.captureScreenshot', { format: 'png', captureBeyondViewport: completa });
      mkdirSync(path.dirname(archivo), { recursive: true });
      writeFileSync(archivo, Buffer.from(data, 'base64'));
    };
    /**
     * El cuestionario empieza eligiendo el alcance (C4, v1.1.5). Si la elección está a la vista, la hace y empieza:
     * `alcance` es `unidad` (por defecto) o el id de un subtema. Devuelve `false` si no había nada que elegir.
     */
    const empezar = async (alcance = 'unidad') => {
      // Tras un clic en un enlace la página nueva puede tardar: se espera un poco a ver la elección.
      let hay = false;
      for (let i = 0; i < 20 && !hay; i++) {
        hay = await evaluar(`(() => { const v = document.querySelector('[data-vista="alcance"]'); return !!v && v.getClientRects().length > 0; })()`);
        if (!hay) await esperar(100);
      }
      if (!hay) return false;
      if (alcance !== 'unidad') {
        await clic('input[name="alcance"][value="subtema"]');
        await clic(`input[name="subtema"][value="${alcance}"]`);
      }
      await clic('[data-empezar]');
      return true;
    };

    return { enviar, evento, evaluar, ir, recargar, cargada, tecla, clic, empezar, captura, tamano, errores, pedidos };
  }

  const cerrar = () => {
    terminarArbol(proceso);
    // El perfil es de esta ejecución: se borra si se puede; si Edge todavía lo tiene tomado, no importa (otro nombre la próxima vez).
    try { rmSync(perfil, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }); } catch { /* sin consecuencias */ }
  };
  return { version: version.Browser, pestana, cerrar };
}

export function informe() {
  let fallas = 0;
  let total = 0;
  return {
    comprobar(descripcion, condicion, detalle = '') {
      total += 1;
      if (!condicion) fallas += 1;
      console.log(`  ${condicion ? 'OK   ' : 'FALLA'} ${descripcion}${detalle !== '' ? `  [${detalle}]` : ''}`);
    },
    resumen() { console.log(`\n${total - fallas} de ${total} comprobaciones correctas, ${fallas} fallas.`); return fallas; },
  };
}
