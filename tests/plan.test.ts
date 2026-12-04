/** M6: el índice de subtemas se calcula de los datos (src/lib/sitio/plan.ts). */
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import {
  construirIndices,
  resumirIndice,
  sumarResumenes,
  textoDeDuracion,
  textoDeResumen,
  vecinos,
} from '../src/lib/sitio/plan.ts';

const item = (id: string, titulo: string, minutos: number, requiere: string[] = []) => ({
  id,
  titulo,
  alcance: `Alcance de ${titulo}`,
  nivel: 'F' as const,
  minutos,
  requiere,
});

const unidades = [
  { id: 'u1', subtemasPlan: [item('u1-a', 'A plan', 60), item('u1-b', 'B plan', 90, ['u1-a']), item('u1-c', 'C plan', 45, ['u1-b'])] },
  { id: 'u2', subtemasPlan: [item('u2-a', 'Otra A', 30, ['u1-b', 'u1-c'])] },
  { id: 'u3' },
];
const escritos = [{ id: 'u1-a', unidad: 'u1', titulo: 'A real', nivel: 'P' as const, opcional: false, minutosEstimados: 100 }];

describe('construirIndices', () => {
  const indices = construirIndices(unidades, escritos);

  test('una unidad sin plan no tiene índice', () => {
    assert.equal(indices.has('u3'), false);
    assert.equal(indices.get('u1')?.length, 3);
  });

  test('numera desde 1 en el orden del plan', () => {
    assert.deepEqual(indices.get('u1')!.map((e) => e.numero), [1, 2, 3]);
  });

  test('un subtema escrito usa sus datos reales y lleva ruta; el planificado, los del plan', () => {
    const [a, b] = indices.get('u1')!;
    assert.deepEqual([a!.escrito, a!.titulo, a!.nivel, a!.minutos, a!.ruta], [true, 'A real', 'P', 100, '/unidades/u1/u1-a']);
    assert.deepEqual([b!.escrito, b!.titulo, b!.nivel, b!.minutos, b!.ruta], [false, 'B plan', 'F', 90, null]);
  });

  test('requiere resuelve número y título, también de otra unidad', () => {
    const [a2] = indices.get('u2')!;
    assert.deepEqual(a2!.requiere.map((r) => [r.id, r.numero, r.deOtraUnidad]), [['u1-b', 2, true], ['u1-c', 3, true]]);
    assert.equal(indices.get('u1')![1]!.requiere[0]!.titulo, 'A real');
    assert.equal(indices.get('u1')![1]!.requiere[0]!.ruta, '/unidades/u1/u1-a');
    assert.equal(indices.get('u1')![2]!.requiere[0]!.ruta, null);
  });
});

describe('resumen y textos', () => {
  const indices = construirIndices(unidades, escritos);

  test('cuenta escritos, por escribir y minutos', () => {
    assert.deepEqual(resumirIndice(indices.get('u1')), { total: 3, escritos: 1, porEscribir: 2, minutos: 235 });
    assert.deepEqual(resumirIndice(undefined), { total: 0, escritos: 0, porEscribir: 0, minutos: 0 });
  });

  test('suma los resúmenes de varias unidades', () => {
    const suma = sumarResumenes([resumirIndice(indices.get('u1')), resumirIndice(indices.get('u2'))]);
    assert.deepEqual(suma, { total: 4, escritos: 1, porEscribir: 3, minutos: 265 });
  });

  test('textoDeResumen: singular, plural y sin plan', () => {
    assert.equal(textoDeResumen(resumirIndice(indices.get('u1'))), '3 subtemas: 1 escrito, 2 por escribir');
    assert.equal(textoDeResumen(resumirIndice(indices.get('u2'))), '1 subtema: 0 escritos, 1 por escribir');
    assert.equal(textoDeResumen(resumirIndice(undefined)), 'Subtemas por definir');
  });

  test('textoDeDuracion', () => {
    assert.deepEqual([45, 60, 90, 125].map(textoDeDuracion), ['45 min', '1 h', '1 h 30 min', '2 h 5 min']);
  });

  test('vecinos: anterior y siguiente dentro de la unidad', () => {
    const lista = indices.get('u1')!;
    assert.deepEqual([vecinos(lista, 'u1-a').anterior, vecinos(lista, 'u1-c').siguiente], [null, null]);
    assert.equal(vecinos(lista, 'u1-b').anterior?.id, 'u1-a');
    assert.equal(vecinos(lista, 'u1-b').siguiente?.id, 'u1-c');
    assert.deepEqual([vecinos(lista, 'u1-b').numero, vecinos(lista, 'u1-b').total], [2, 3]);
  });
});
