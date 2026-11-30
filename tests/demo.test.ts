/** `npm run demo` nunca borra ni pisa lo que no creó. */
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, before, describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const REPO = fileURLToPath(new URL('..', import.meta.url));

const demo = (...args: string[]) =>
  spawnSync(process.execPath, ['scripts/demo.ts', ...args], { cwd: REPO, encoding: 'utf8' });

describe('copia temporal: protecciones', () => {
  let base = '';
  before(async () => {
    base = await mkdtemp(path.join(tmpdir(), 'portal-demo-prueba-'));
  });
  after(async () => {
    await rm(base, { recursive: true, force: true });
  });

  async function carpeta(nombre: string, archivos: string[]) {
    const destino = path.join(base, nombre);
    for (const archivo of archivos) {
      const ruta = path.join(destino, archivo);
      await mkdir(path.dirname(ruta), { recursive: true });
      await writeFile(ruta, 'x');
    }
    return destino;
  }

  test('no borra una carpeta que no creó', async () => {
    const destino = await carpeta('ajena', ['importante.txt']);
    const r = demo('--borrar', '--destino', destino);
    assert.equal(r.status, 1);
    assert.match(r.stderr, /No se borra nada/);
    assert.ok(existsSync(path.join(destino, 'importante.txt')));
  });

  test('no borra si "node_modules" es una carpeta de verdad y no un enlace', async () => {
    const destino = await carpeta('rara', ['.portal-demo', 'node_modules/paquete/index.js']);
    const r = demo('--borrar', '--destino', destino);
    assert.equal(r.status, 1);
    assert.match(r.stderr, /no es un enlace/);
    assert.ok(existsSync(path.join(destino, 'node_modules/paquete/index.js')));
  });

  test('no arma la copia sobre una carpeta con otras cosas', async () => {
    const destino = await carpeta('ocupada', ['importante.txt']);
    const r = demo('--solo-armar', '--destino', destino);
    assert.equal(r.status, 1);
    assert.match(r.stderr, /no está vacía/);
    assert.ok(existsSync(path.join(destino, 'importante.txt')));
  });

  test('no arma ni borra dentro del repositorio', () => {
    for (const destino of [REPO, path.join(REPO, 'copia')]) {
      const r = demo('--solo-armar', '--destino', destino);
      assert.equal(r.status, 1);
      assert.match(r.stderr, /fuera del repositorio/);
    }
    assert.equal(demo('--borrar', '--destino', REPO).status, 1);
    assert.ok(existsSync(path.join(REPO, 'package.json')));
  });

  test('borrar lo que no existe no es un error', () => {
    const r = demo('--borrar', '--destino', path.join(base, 'no-existe'));
    assert.equal(r.status, 0);
    assert.match(r.stdout, /No hay nada que borrar/);
  });
});
