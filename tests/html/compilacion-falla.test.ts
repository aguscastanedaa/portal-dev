/**
 * En una copia temporal con datos ficticios: una marca que apunta a algo que no
 * existe detiene `npm run validate` (que corre antes de cada build) y también la
 * compilación sola, con un mensaje que dice dónde está.
 */
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, before, describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const REPO = fileURLToPath(new URL('../..', import.meta.url));
const ASTRO = path.join(REPO, 'node_modules', 'astro', 'bin', 'astro.mjs');
let base = '';
let copia = '';
let presentacion = '';
let original = '';

const ejecutar = (argumentos: string[], cwd = REPO) =>
  spawnSync(process.execPath, argumentos, {
    cwd,
    encoding: 'utf8',
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
  });

before(async () => {
  base = await mkdtemp(path.join(tmpdir(), 'portal-falla-'));
  copia = path.join(base, 'sitio');
  const armado = ejecutar(['scripts/demo.ts', '--solo-armar', '--destino', copia]);
  assert.equal(armado.status, 0, armado.stdout + armado.stderr);
  presentacion = path.join(copia, 'content/unidades/e0-alfa/subtemas/e0-alfa-primero/presentacion.md');
  original = await readFile(presentacion, 'utf8');
});

after(async () => {
  const borrado = ejecutar(['scripts/demo.ts', '--borrar', '--destino', copia]);
  assert.equal(borrado.status, 0, borrado.stdout + borrado.stderr);
  await rm(base, { recursive: true, force: true });
});

describe('una marca sin destino detiene la compilación', () => {
  for (const [caso, marca, delValidador, deLaCompilacion] of [
    [
      'término que no está en el glosario',
      '{{t:termino-inventado}}',
      /Usa el término "termino-inventado", que no existe/,
      /Subtema "e0-alfa-primero", diapositiva \d+: usa \{\{t:termino-inventado\}\}, que no está en el glosario/,
    ],
    [
      'referencia que no está en la lista del subtema',
      '{{ref:parte-inventada}}',
      /Usa \{\{ref:parte-inventada\}\}, pero "parte-inventada" no está en las referencias del subtema/,
      /usa \{\{ref:parte-inventada\}\}, que no está en las referencias del subtema/,
    ],
    [
      'cuadro destacado con un tipo que no existe',
      'x.\n\n> [!NOTA]\n> y\n\nz',
      /Línea \d+: Tipo de cuadro desconocido "\[!NOTA\]"\. Los tipos son MODELO, ERROR, EJEMPLO, OJO/,
      /Subtema "e0-alfa-primero", diapositiva \d+: cuadro destacado mal formado\. línea \d+ de ese texto: Tipo de cuadro desconocido/,
    ],
  ] as const) {
    test(caso, async () => {
      await writeFile(presentacion, original.replace('Resumen ficticio en pocas líneas.', `Resumen ${marca}.`));

      const validacion = ejecutar(['scripts/validar.ts', '--raiz', path.join(copia, 'content')]);
      assert.equal(validacion.status, 1, validacion.stdout);
      assert.match(validacion.stdout, delValidador);

      const compilacion = ejecutar([ASTRO, 'build'], copia);
      assert.notEqual(compilacion.status, 0, 'la compilación tenía que fallar');
      assert.match(compilacion.stdout + compilacion.stderr, deLaCompilacion);
    });
  }
});
