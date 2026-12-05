/**
 * npm run test:navegador
 * Corre toda la batería de pruebas de navegador (Edge sin ventana, por el protocolo de depuración):
 *  1. valida y compila el sitio real (dist/),
 *  2. arma y compila la copia ficticia (tests/datos/portal-ficticio) en una carpeta temporal,
 *  3. corre cada `probar-*.mjs` y suma sus comprobaciones.
 * Las capturas van a capturas/ (git la ignora). Termina con código 1 si hay fallas o si algún
 * script no llega a imprimir su resumen (por ejemplo, porque se rompió).
 * Opciones: `--solo m3,m5a` corre solo esos scripts; `--sin-compilar` reutiliza dist/ y la copia ya armada.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const REPO = path.resolve(import.meta.dirname, '../..');
const TEMPORAL = path.join(tmpdir(), 'portal-navegador-bateria');
const COPIA = path.join(TEMPORAL, 'copia');
const TRABAJO = path.join(TEMPORAL, 'trabajo');
const CAPTURAS = path.join(REPO, 'capturas');

const argumentos = process.argv.slice(2);
const soloLos = argumentos.includes('--solo') ? new Set(argumentos[argumentos.indexOf('--solo') + 1]?.split(',')) : null;
const sinCompilar = argumentos.includes('--sin-compilar');

interface Prueba {
  nombre: string;
  script: string;
  args: string[];
}

const PRUEBAS: Prueba[] = [
  { nombre: 'm3', script: 'probar-m3.mjs', args: [COPIA, path.join(CAPTURAS, 'm3')] },
  { nombre: 'm4a', script: 'probar-m4a.mjs', args: [COPIA, path.join(CAPTURAS, 'm4')] },
  { nombre: 'm4b', script: 'probar-m4b.mjs', args: [COPIA, TRABAJO, path.join(CAPTURAS, 'm4')] },
  { nombre: 'm4c', script: 'probar-m4c.mjs', args: [TRABAJO, path.join(CAPTURAS, 'm4')] },
  { nombre: 'm5a-real', script: 'probar-m5a.mjs', args: ['real'] },
  { nombre: 'm5a-copia', script: 'probar-m5a.mjs', args: ['copia', COPIA] },
  { nombre: 'm5b', script: 'probar-m5b.mjs', args: [] },
  { nombre: 'm5c', script: 'probar-m5c.mjs', args: [COPIA, TRABAJO] },
  { nombre: 'm5d', script: 'probar-m5d.mjs', args: [] },
  { nombre: 'm51a', script: 'probar-m51a.mjs', args: [] },
  { nombre: 'p3', script: 'probar-p3.mjs', args: [] },
  { nombre: 'e1', script: 'probar-e1.mjs', args: [COPIA] },
  { nombre: 'paso2', script: 'probar-paso2.mjs', args: [] },
  { nombre: 'c2', script: 'probar-c2.mjs', args: [] },
  { nombre: 'c3', script: 'probar-c3.mjs', args: [] },
  { nombre: 'c4', script: 'probar-c4.mjs', args: [] },
  { nombre: 'c4t', script: 'probar-c4t.mjs', args: [] },
  { nombre: 'c5', script: 'probar-c5.mjs', args: [] },
  { nombre: 'c6', script: 'probar-c6.mjs', args: [] },
  { nombre: 'r1', script: 'probar-r1.mjs', args: [COPIA] },
  { nombre: 'm6', script: 'probar-m6.mjs', args: [COPIA] },
];

function ejecutar(args: string[], opciones: { cwd?: string; mostrar?: boolean } = {}) {
  const r = spawnSync(process.execPath, args, {
    cwd: opciones.cwd ?? REPO,
    encoding: 'utf8',
    timeout: 900_000,
    maxBuffer: 64 * 1024 * 1024,
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
  });
  if (opciones.mostrar && r.status !== 0) console.log(`${r.stdout}\n${r.stderr}`);
  return r;
}

if (!sinCompilar) {
  console.log('Compilando el sitio real…');
  if (ejecutar(['scripts/validar.ts'], { mostrar: true }).status !== 0) process.exit(1);
  if (ejecutar(['node_modules/astro/bin/astro.mjs', 'build'], { mostrar: true }).status !== 0) process.exit(1);
  console.log('Armando y compilando la copia ficticia…');
  ejecutar(['scripts/demo.ts', '--borrar', '--destino', COPIA]);
  rmSync(TEMPORAL, { recursive: true, force: true });
  mkdirSync(TRABAJO, { recursive: true });
  if (ejecutar(['scripts/demo.ts', '--solo-armar', '--destino', COPIA], { mostrar: true }).status !== 0) process.exit(1);
} else if (!existsSync(COPIA)) {
  console.log('Falta la copia ficticia: corré sin --sin-compilar.');
  process.exit(1);
} else {
  mkdirSync(TRABAJO, { recursive: true });
}

let total = 0;
let fallas = 0;
const sinResumen: string[] = [];
console.log('');
for (const prueba of PRUEBAS) {
  if (soloLos && !soloLos.has(prueba.nombre)) continue;
  const r = ejecutar([path.join('scripts', 'navegador', prueba.script), ...prueba.args]);
  const salida = `${r.stdout}${r.stderr}`;
  const resumen = /(\d+) de (\d+) comprobaciones correctas, (\d+) fallas?\./.exec(salida);
  const lineasConFalla = salida.split('\n').filter((l) => /^\s*FALLA\b/.test(l) || /EXCEP/.test(l));
  if (!resumen) {
    sinResumen.push(prueba.nombre);
    const motivo = r.error ? r.error.message : r.signal ? `señal ${r.signal}` : `código de salida ${r.status}`;
    console.log(`${prueba.nombre.padEnd(10)} SIN RESUMEN (el script no terminó bien: ${motivo})\n${salida.slice(-1200)}`);
    continue;
  }
  const [, correctas, comprobaciones, malas] = resumen.map(Number) as [number, number, number, number];
  total += comprobaciones;
  fallas += malas;
  console.log(`${prueba.nombre.padEnd(10)} ${correctas} de ${comprobaciones} correctas, ${malas} fallas`);
  for (const linea of lineasConFalla) console.log(`           ${linea.trim()}`);
}

console.log(`\nTOTAL: ${total - fallas} de ${total} comprobaciones correctas, ${fallas} fallas, ${sinResumen.length} scripts sin resumen.`);
try { rmSync(path.join(tmpdir(), 'portal-navegador'), { recursive: true, force: true }); } catch { /* el perfil del navegador puede seguir bloqueado */ }
process.exitCode = fallas > 0 || sinResumen.length > 0 ? 1 : 0;
