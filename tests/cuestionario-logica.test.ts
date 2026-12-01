import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import {
  avanzar,
  corregir,
  mezclarOpciones,
  nuevaSemilla,
  nuevoIntento,
  responder,
  respuestaDe,
  resultadoDe,
  type Intento,
  type Pregunta,
} from '../src/lib/cuestionario/logica.ts';

const pregunta = (id: string, correcta = 'a'): Pregunta => ({
  id,
  subtema: `subtema-de-${id}`,
  enunciado: `Enunciado ${id}`,
  correcta,
  explicacion: `Explicación ${id}`,
  opciones: ['a', 'b', 'c', 'd'].map((o) => ({
    id: o,
    texto: `Texto ${id} ${o}`,
    ...(o === correcta ? {} : { error: `Error ${id} ${o}` }),
  })),
});

const preguntas = [pregunta('q1', 'a'), pregunta('q2', 'b'), pregunta('q3', 'c')];

/** Responde todo con las opciones dadas, en orden. */
function completar(elegidas: string[], semilla = 7): Intento {
  return elegidas.reduce(
    (intento, opcion) => avanzar(responder(intento, preguntas[intento.indice]!, opcion), preguntas),
    nuevoIntento(semilla),
  );
}

describe('mezcla de opciones', () => {
  const ids = (semilla: number, q = 'q1') => mezclarOpciones(['a', 'b', 'c', 'd'], semilla, q).join('');

  test('con la misma semilla y pregunta el orden se repite', () => {
    for (const semilla of [0, 1, 7, 4294967295]) assert.equal(ids(semilla), ids(semilla));
  });

  test('están las cuatro opciones, sin repetir, y no se toca la lista original', () => {
    const original = ['a', 'b', 'c', 'd'];
    for (let s = 0; s < 200; s++) assert.equal([...mezclarOpciones(original, s, 'q')].sort().join(''), 'abcd');
    assert.deepEqual(original, ['a', 'b', 'c', 'd']);
  });

  test('con muchas semillas salen los 24 órdenes, y cada opción cae en cada posición parejo', () => {
    const total = 24000;
    const ordenes = new Map<string, number>();
    for (let s = 0; s < total; s++) ordenes.set(ids(s), (ordenes.get(ids(s)) ?? 0) + 1);
    assert.equal(ordenes.size, 24);
    for (const opcion of 'abcd') {
      for (let posicion = 0; posicion < 4; posicion++) {
        const veces = [...ordenes].filter(([o]) => o[posicion] === opcion).reduce((n, [, v]) => n + v, 0);
        assert.ok(Math.abs(veces / total - 0.25) < 0.02, `${opcion} en ${posicion}: ${veces / total}`);
      }
    }
  });

  test('con la misma semilla, preguntas distintas no comparten el orden', () => {
    const ordenes = new Set(['q1', 'q2', 'q3', 'q4', 'q5', 'q6'].map((q) => ids(7, q)));
    assert.ok(ordenes.size > 1);
  });

  test('la semilla nueva es un entero de 32 bits', () => {
    const fija = nuevaSemilla((destino) => (destino[0] = 4294967295));
    assert.equal(fija, 4294967295);
    const real = nuevaSemilla();
    assert.ok(Number.isInteger(real) && real >= 0 && real <= 4294967295);
  });
});

describe('intento', () => {
  test('empieza en la primera, sin respuestas', () => {
    assert.deepEqual(nuevoIntento(5), { semilla: 5, indice: 0, respuestas: {}, terminado: false });
  });

  test('una respuesta confirmada no se puede cambiar', () => {
    const una = responder(nuevoIntento(1), preguntas[0]!, 'b');
    assert.equal(respuestaDe(una, 'q1'), 'b');
    assert.equal(responder(una, preguntas[0]!, 'a'), una);
  });

  test('una opción que no existe no cuenta', () => {
    const intento = nuevoIntento(1);
    assert.equal(responder(intento, preguntas[0]!, 'z'), intento);
  });

  test('no se avanza sin responder', () => {
    const intento = nuevoIntento(1);
    assert.equal(avanzar(intento, preguntas), intento);
  });

  test('avanza de a una y termina después de la última', () => {
    const una = avanzar(responder(nuevoIntento(1), preguntas[0]!, 'a'), preguntas);
    assert.deepEqual([una.indice, una.terminado], [1, false]);
    const fin = completar(['a', 'b', 'c']);
    assert.deepEqual([fin.indice, fin.terminado], [2, true]);
    assert.equal(avanzar(fin, preguntas), fin);
    assert.equal(responder(fin, preguntas[2]!, 'a'), fin);
  });

  test('ids que son nombres de propiedades de objetos no confunden', () => {
    const rara = { ...pregunta('constructor') };
    assert.equal(respuestaDe(nuevoIntento(1), 'constructor'), undefined);
    assert.equal(respuestaDe(responder(nuevoIntento(1), rara, 'a'), 'constructor'), 'a');
  });
});

describe('qué se muestra al responder', () => {
  test('al acertar: explicación y ningún error', () => {
    const c = corregir(preguntas[0]!, 'a');
    assert.deepEqual(c, {
      acerto: true,
      elegida: { id: 'a', texto: 'Texto q1 a' },
      correcta: { id: 'a', texto: 'Texto q1 a' },
      error: null,
      explicacion: 'Explicación q1',
    });
  });

  test('al fallar: solo el error de la opción elegida', () => {
    for (const elegida of ['b', 'c', 'd']) {
      const c = corregir(preguntas[0]!, elegida);
      assert.equal(c.acerto, false);
      assert.equal(c.error, `Error q1 ${elegida}`);
      assert.equal(c.correcta.id, 'a');
      const todo = JSON.stringify(c);
      for (const otra of ['b', 'c', 'd'].filter((o) => o !== elegida)) {
        assert.ok(!todo.includes(`Error q1 ${otra}`), `no tiene que aparecer el error de ${otra}`);
      }
    }
  });

  test('si la correcta trae un "error" por equivocación, no se muestra al acertar', () => {
    const p = pregunta('q9');
    p.opciones[0]!.error = 'sobra';
    assert.equal(corregir(p, 'a').error, null);
  });
});

describe('resultado', () => {
  test('todo bien', () => {
    assert.deepEqual(resultadoDe(preguntas, completar(['a', 'b', 'c'])), { aciertos: 3, total: 3, fallas: [] });
  });

  test('con fallas: número, enunciado, subtema, error elegido y explicación', () => {
    const r = resultadoDe(preguntas, completar(['a', 'd', 'a']));
    assert.deepEqual([r.aciertos, r.total], [1, 3]);
    assert.deepEqual(
      r.fallas.map((f) => [f.numero, f.pregunta, f.subtema, f.elegida.id, f.correcta.id, f.error, f.explicacion]),
      [
        [2, 'q2', 'subtema-de-q2', 'd', 'b', 'Error q2 d', 'Explicación q2'],
        [3, 'q3', 'subtema-de-q3', 'a', 'c', 'Error q3 a', 'Explicación q3'],
      ],
    );
    assert.ok(!JSON.stringify(r).includes('Error q2 a'));
  });

  test('todo mal', () => {
    const r = resultadoDe(preguntas, completar(['b', 'c', 'd']));
    assert.deepEqual([r.aciertos, r.fallas.length], [0, 3]);
  });
});
