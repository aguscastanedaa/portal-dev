/** Prueba los scripts de punta a punta: código de salida y mensajes. */
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cp, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, before, describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { avisoDe, extraerEnlaces } from '../scripts/enlaces/enlaces.ts';
import { CARPETA_VALIDA } from './ayudas.ts';

const RAIZ = fileURLToPath(new URL('..', import.meta.url));

const validar = (carpeta: string) =>
  spawnSync(process.execPath, ['scripts/validar.ts', '--raiz', carpeta], { cwd: RAIZ, encoding: 'utf8' });

describe('npm run validate', () => {
  let temporal = '';
  before(async () => {
    temporal = await mkdtemp(path.join(tmpdir(), 'validador-'));
  });
  after(async () => {
    await rm(temporal, { recursive: true, force: true });
  });

  async function copiaRota(nombre: string, archivo: string, buscar: string, nuevo: string) {
    const destino = path.join(temporal, nombre);
    await cp(CARPETA_VALIDA, destino, { recursive: true });
    const ruta = path.join(destino, archivo);
    const texto = await readFile(ruta, 'utf8');
    assert.ok(texto.includes(buscar));
    await writeFile(ruta, texto.replace(buscar, nuevo));
    return destino;
  }

  test('datos válidos: código 0', () => {
    const r = validar(CARPETA_VALIDA);
    assert.equal(r.status, 0, r.stdout + r.stderr);
    assert.match(r.stdout, /0 errores, 0 avisos/);
  });

  test('un error: código distinto de cero, con archivo, id y explicación', async () => {
    const r = validar(await copiaRota('error', 'etapas/e1.md', 'requiere: [e0]', 'requiere: [e99]'));
    assert.equal(r.status, 1);
    assert.match(r.stdout, /ERROR \[R2\] .*etapas\/e1\.md {2}\(id: e1\)\n {4}Requiere la etapa "e99", que no existe\./);
  });

  test('solo avisos: código 0', async () => {
    const r = validar(
      await copiaRota('aviso', 'datos/recursos.yaml', 'verificadoEn: 2026-11-28', 'verificadoEn: 2020-01-01'),
    );
    assert.equal(r.status, 0, r.stdout);
    assert.match(r.stdout, /AVISO \[R7\]/);
    assert.match(r.stdout, /0 errores, 1 aviso\./);
  });

  test('carpeta inexistente: código distinto de cero', () => {
    const r = validar(path.join(temporal, 'no-existe'));
    assert.equal(r.status, 1);
    assert.match(r.stderr, /no se encontró/);
  });
});

describe('check:links (funciones puras)', () => {
  test('extrae enlaces sin la puntuación final y sin repetir', () => {
    const archivos = new Map([
      ['a.yaml', 'url: https://example.com/x\nnotas: Ver https://example.org/y.'],
      ['b.md', '[texto](https://example.com/x) "https://example.net/z"'],
    ]);
    assert.deepEqual(extraerEnlaces(archivos), [
      { url: 'https://example.com/x', archivos: ['a.yaml', 'b.md'] },
      { url: 'https://example.org/y', archivos: ['a.yaml'] },
      { url: 'https://example.net/z', archivos: ['b.md'] },
    ]);
  });

  test('clasifica las respuestas', () => {
    const url = 'https://example.com/a';
    assert.equal(avisoDe(url, { estado: 200, urlFinal: `${url}/` }), null);
    assert.match(avisoDe(url, { estado: 200, urlFinal: 'https://example.com/b' })!, /Redirige a/);
    assert.match(avisoDe(url, { estado: 403, urlFinal: url })!, /bloqueando/);
    assert.match(avisoDe(url, { estado: 404, urlFinal: url })!, /404/);
    assert.match(avisoDe(url, { falla: 'ENOTFOUND' })!, /No se pudo conectar: ENOTFOUND/);
  });
});
