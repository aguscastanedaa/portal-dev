/**
 * Copia temporal del portal con datos FICTICIOS, para revisar las pantallas sin
 * tocar content/.
 *
 *   npm run demo           arma la copia, la compila y la sirve (Ctrl+C detiene)
 *   npm run demo:borrar    borra la copia
 *
 * Opciones: --destino <carpeta>  --puerto <número>  --solo-armar
 *
 * La copia usa las dependencias del repositorio a través de un enlace
 * `node_modules` (una "junction" en Windows). Para borrarla usá siempre
 * `demo:borrar`: borrar la carpeta a mano puede seguir el enlace y borrar las
 * dependencias del repositorio.
 */
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, lstatSync, mkdirSync, readdirSync, rmdirSync, rmSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { escribirInforme } from './validador/informe.ts';
import { leerCarpeta } from './validador/leer-carpeta.ts';
import { validarArchivos } from './validador/validar.ts';

const REPO = fileURLToPath(new URL('..', import.meta.url));
const DATOS = path.join(REPO, 'tests', 'datos', 'portal-ficticio');
/** Solo se borran carpetas que tengan este archivo. */
const MARCA = '.portal-demo';

class Problema extends Error {}

function estaDentro(carpeta: string, contenedora: string): boolean {
  const relativa = path.relative(contenedora, carpeta);
  return relativa === '' || (!relativa.startsWith('..') && !path.isAbsolute(relativa));
}

const enlaceDe = (destino: string) => path.join(destino, 'node_modules');

/** `lstat` sin error: informa sobre el enlace mismo, no sobre adonde apunta. */
function estado(ruta: string) {
  try {
    return lstatSync(ruta);
  } catch {
    return null;
  }
}

function borrar(destino: string): boolean {
  if (!existsSync(destino)) return false;
  if (!existsSync(path.join(destino, MARCA))) {
    throw new Problema(`"${destino}" no es una copia creada por este script (falta ${MARCA}). No se borra nada.`);
  }
  const enlace = enlaceDe(destino);
  const info = estado(enlace);
  if (info) {
    if (!info.isSymbolicLink()) {
      throw new Problema(`"${enlace}" no es un enlace. No se borra nada: revisalo a mano.`);
    }
    // Quita solo el enlace; las dependencias del repositorio quedan donde están.
    try {
      unlinkSync(enlace);
    } catch {
      rmdirSync(enlace);
    }
    if (estado(enlace)) throw new Problema(`No se pudo quitar el enlace "${enlace}". No se borra nada más.`);
  }
  rmSync(destino, { recursive: true, force: true });
  return true;
}

function ejecutarAstro(destino: string, argumentos: string[]): number {
  const astro = path.join(REPO, 'node_modules', 'astro', 'bin', 'astro.mjs');
  const proceso = spawnSync(process.execPath, [astro, ...argumentos], {
    cwd: destino,
    stdio: 'inherit',
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
  });
  return proceso.status ?? 1;
}

async function armar(destino: string) {
  if (estaDentro(destino, REPO) || estaDentro(REPO, destino)) {
    throw new Problema('La copia tiene que estar fuera del repositorio.');
  }
  if (existsSync(path.join(destino, MARCA))) borrar(destino);
  else if (existsSync(destino) && readdirSync(destino).length > 0) {
    throw new Problema(`"${destino}" ya existe y no está vacía. Elegí otra carpeta con --destino.`);
  }

  const resultado = validarArchivos(await leerCarpeta(DATOS), { hoy: new Date(), prefijo: 'tests/datos/portal-ficticio' });
  console.log(escribirInforme(resultado));
  if (resultado.errores.length > 0) throw new Problema('Los datos ficticios tienen errores.');

  mkdirSync(destino, { recursive: true });
  writeFileSync(path.join(destino, MARCA), 'Copia temporal creada por scripts/demo.ts\n');
  for (const nombre of ['src', 'public', 'package.json', 'tsconfig.json']) {
    cpSync(path.join(REPO, nombre), path.join(destino, nombre), { recursive: true });
  }
  cpSync(path.join(REPO, 'astro.config.mjs'), path.join(destino, 'astro.config.base.mjs'));
  // Las cachés quedan dentro de la copia: no se mezclan con las del repositorio.
  writeFileSync(
    path.join(destino, 'astro.config.mjs'),
    [
      "import base from './astro.config.base.mjs';",
      '',
      "export default { ...base, cacheDir: './.cache', vite: { ...base.vite, cacheDir: './.cache/vite' } };",
      '',
    ].join('\n'),
  );
  cpSync(DATOS, path.join(destino, 'content'), { recursive: true });
  symlinkSync(path.join(REPO, 'node_modules'), enlaceDe(destino), 'junction');
}

try {
  const { values } = parseArgs({
    options: {
      destino: { type: 'string' },
      puerto: { type: 'string', default: '4330' },
      borrar: { type: 'boolean', default: false },
      'solo-armar': { type: 'boolean', default: false },
    },
  });
  const destino = path.resolve(values.destino ?? path.join(tmpdir(), 'portal-demo'));

  if (values.borrar) {
    console.log(borrar(destino) ? `Copia borrada: ${destino}` : `No hay nada que borrar en ${destino}`);
  } else {
    await armar(destino);
    if (ejecutarAstro(destino, ['build']) !== 0) throw new Problema('La copia no compiló.');
    console.log(`\nCopia con datos ficticios armada en: ${destino}`);
    if (!values['solo-armar']) {
      console.log(`Abrí http://localhost:${values.puerto}  ·  Ctrl+C para detener  ·  npm run demo:borrar para borrarla.\n`);
      process.exitCode = ejecutarAstro(destino, ['preview', '--port', values.puerto]);
    }
  }
} catch (causa) {
  console.error(causa instanceof Problema ? `ERROR: ${causa.message}` : causa);
  process.exitCode = 1;
}
