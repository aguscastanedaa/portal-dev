import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { alcanceATexto, contarPorSubtema, preguntasDelAlcance } from '../src/lib/cuestionario/logica.ts';
import { interpretarProgreso, leerIntento } from '../src/lib/progreso/documento.ts';
import { exportarProgreso, leerImportacion } from '../src/lib/progreso/portatil.ts';
import { alcanceDeIntento, mejoresPorAlcance } from '../src/lib/progreso/derivar.ts';
import { textoDeAlcance, textoDeIntento, textoDeMejor } from '../src/lib/progreso/textos.ts';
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

describe('mejor resultado por alcance (C5)', () => {
  const con = (aciertos: number, total: number, fecha: string, alcance?: string) =>
    alcance === undefined ? { aciertos, total, fecha, semilla: 1 } : { aciertos, total, fecha, semilla: 1, alcance };

  test('un 3 de 3 de un subtema no tapa el mejor resultado de la unidad', () => {
    const intentos = [
      con(2, 3, '2026-12-01', 'subtema:s2'),
      con(9, 15, '2026-12-01'), // guardado antes de existir el campo: toda la unidad
      con(3, 3, '2026-12-02', 'subtema:s1'),
      con(12, 15, '2026-12-03', 'unidad'),
      con(1, 3, '2026-12-04', 'subtema:s2'),
      con(3, 3, '2026-12-05', 'subtema:s2'),
    ];
    assert.equal(alcanceDeIntento(intentos[1]!), 'unidad');
    const r = mejoresPorAlcance(intentos, ['s1', 's2', 's3']);
    assert.deepEqual(r.map((m) => m.alcance), ['unidad', 'subtema:s1', 'subtema:s2'], 'primero la unidad y luego los subtemas en su orden');
    assert.equal(r[0]!.mejor.aciertos, 12);
    assert.equal(r[1]!.mejor.aciertos, 3);
    assert.equal(r[2]!.mejor.fecha, '2026-12-05', 'con la misma proporción gana el más nuevo');
  });

  test('un alcance sin intentos no aparece; sin intentos no hay nada', () => {
    assert.deepEqual(mejoresPorAlcance([]), []);
    assert.deepEqual(mejoresPorAlcance([con(1, 3, '2026-12-01', 'subtema:s2')], ['s1', 's2']).map((m) => m.alcance), ['subtema:s2']);
  });

  test('un subtema que ya no está en la lista va al final, en orden de aparición', () => {
    const r = mejoresPorAlcance([con(1, 3, '2026-12-01', 'subtema:viejo'), con(1, 3, '2026-12-02', 'subtema:s1'), con(1, 3, '2026-12-03', 'subtema:otro')], ['s1']);
    assert.deepEqual(r.map((m) => m.alcance), ['subtema:s1', 'subtema:viejo', 'subtema:otro']);
  });

  test('el texto del mejor siempre dice el alcance, también para un intento viejo', () => {
    const titulos = { s1: 'Primer subtema' };
    const [unidad, subtema] = mejoresPorAlcance([con(9, 15, '2026-12-01'), con(3, 3, '2026-12-05', 'subtema:s1')], ['s1']);
    assert.equal(textoDeMejor(unidad!, titulos), 'Toda la unidad — 9 de 15 aciertos (60 %) · 01/12/2026');
    assert.equal(textoDeMejor(subtema!, titulos), 'Solo: Primer subtema — 3 de 3 aciertos (100 %) · 05/12/2026');
  });

  test('un documento de una versión anterior (sin alcance) se importa y su mejor cuenta como toda la unidad', () => {
    const texto = JSON.stringify({ ...documentoVacio(), cuestionarios: { u1: [{ fecha: '2026-11-21', aciertos: 10, total: 11, semilla: 5 }] } });
    const r = interpretarProgreso(texto);
    assert.equal(r.resultado, 'correcto');
    assert.deepEqual(mejoresPorAlcance(r.documento.cuestionarios.u1!).map((m) => m.alcance), ['unidad']);
  });
});
