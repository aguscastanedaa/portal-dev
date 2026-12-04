import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { alcanceATexto, contarPorSubtema, preguntasDelAlcance } from '../src/lib/cuestionario/logica.ts';
import { interpretarProgreso, leerIntento } from '../src/lib/progreso/documento.ts';
import { exportarProgreso, leerImportacion } from '../src/lib/progreso/portatil.ts';
import { textoDeAlcance, textoDeIntento } from '../src/lib/progreso/textos.ts';
import { alcanceDeSubtema, documentoVacio } from '../src/lib/progreso/tipos.ts';

const preguntas = [
  { id: 'q1', subtema: 'a' },
  { id: 'q2', subtema: 'b' },
  { id: 'q3', subtema: 'a' },
  { id: 'q4', subtema: 'c' },
];

describe('alcance del cuestionario (C4, v1.1.5)', () => {
  test('toda la unidad deja todas las preguntas, en orden', () => {
    assert.deepEqual(preguntasDelAlcance(preguntas, { tipo: 'unidad' }).map((p) => p.id), ['q1', 'q2', 'q3', 'q4']);
  });

  test('un subtema deja solo las suyas, en orden', () => {
    assert.deepEqual(preguntasDelAlcance(preguntas, { tipo: 'subtema', subtema: 'a' }).map((p) => p.id), ['q1', 'q3']);
    assert.deepEqual(preguntasDelAlcance(preguntas, { tipo: 'subtema', subtema: 'zzz' }), []);
  });

  test('cuenta las preguntas por subtema', () => {
    assert.deepEqual([...contarPorSubtema(preguntas)], [['a', 2], ['b', 1], ['c', 1]]);
  });

  test('el alcance se guarda como texto', () => {
    assert.equal(alcanceATexto({ tipo: 'unidad' }), 'unidad');
    assert.equal(alcanceATexto({ tipo: 'subtema', subtema: 'e0-git-concepto-config' }), 'subtema:e0-git-concepto-config');
    assert.equal(alcanceDeSubtema('x'), 'subtema:x');
  });
});

describe('alcance en el historial', () => {
  const base = { fecha: '2026-12-05', aciertos: 2, total: 3, semilla: 1 };

  test('un intento viejo, sin alcance, sigue siendo válido y no cambia su texto', () => {
    assert.deepEqual(leerIntento(base), base);
    assert.equal(textoDeIntento(base), '2 de 3 aciertos (66 %) · 05/12/2026');
  });

  test('se leen "unidad" y "subtema:<id>"', () => {
    assert.deepEqual(leerIntento({ ...base, alcance: 'unidad' }), { ...base, alcance: 'unidad' });
    assert.deepEqual(leerIntento({ ...base, alcance: 'subtema:e0-git-x' }), { ...base, alcance: 'subtema:e0-git-x' });
  });

  test('con la lista de falladas conserva el alcance', () => {
    const intento = { ...base, falladas: ['q1'], alcance: 'subtema:s1' };
    assert.deepEqual(leerIntento(intento), intento);
  });

  test('un alcance mal formado descarta el intento', () => {
    for (const malo of ['', 'todo', 'subtema:', 'subtema:Con Espacio', 'unidad:x', 7, null, {}]) {
      assert.equal(leerIntento({ ...base, alcance: malo }), null, JSON.stringify(malo));
    }
  });

  test('el texto dice el alcance, con el título del subtema o su id si ya no existe', () => {
    const titulos = { s1: 'Primer subtema' };
    assert.equal(textoDeAlcance('unidad'), 'Toda la unidad');
    assert.equal(textoDeAlcance('subtema:s1', titulos), 'Solo: Primer subtema');
    assert.equal(textoDeAlcance('subtema:borrado', titulos), 'Solo: borrado');
    assert.equal(textoDeIntento({ ...base, alcance: 'unidad' }), '2 de 3 aciertos (66 %) · 05/12/2026 · Toda la unidad');
    assert.equal(
      textoDeIntento({ ...base, alcance: 'subtema:s1' }, titulos),
      '2 de 3 aciertos (66 %) · 05/12/2026 · Solo: Primer subtema',
    );
  });

  test('se guarda y se vuelve a leer del almacenamiento', () => {
    const documento = { ...documentoVacio(), cuestionarios: { u1: [{ ...base, alcance: 'subtema:s1' }] } };
    const leido = interpretarProgreso(JSON.stringify(documento));
    assert.equal(leido.resultado, 'correcto');
    assert.equal(leido.documento.cuestionarios.u1![0]!.alcance, 'subtema:s1');
  });

  test('exportar e importar conservan el alcance y no lo toman por un campo de más', () => {
    const ids = { etapas: ['e0'], unidades: ['u1'], subtemas: ['s1'] };
    const documento = { ...documentoVacio(), cuestionarios: { u1: [{ ...base, alcance: 'subtema:s1' }] } };
    const r = leerImportacion(exportarProgreso(documento), ids);
    assert.ok(r.ok);
    if (r.ok) {
      assert.equal(r.documento.cuestionarios.u1![0]!.alcance, 'subtema:s1');
      assert.deepEqual(r.ignorados, []);
    }
  });
});
