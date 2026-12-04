import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { esquemaCuestionario } from '../src/lib/contenido/esquemas.ts';
import { maximoDePreguntas } from '../scripts/validador/reglas.ts';
import {
  datosValidos,
  editarMetadatos,
  editarYaml,
  esperarAviso,
  esperarError,
  RUTA,
  sinErrores,
  sinProblemas,
  soloErroresDe,
  validar,
} from './ayudas.ts';

/* eslint-disable @typescript-eslint/no-explicit-any */
const conPregunta = (cambiar: (pregunta: any) => void) => {
  const d = datosValidos();
  editarYaml(d, RUTA.cuestionario, (q) => cambiar(q.preguntas[0]));
  return d;
};

/**
 * Cuestionario de `total` preguntas válidas en el que la correcta es
 * estrictamente la más larga en las primeras `largas`.
 */
function conCuestionario(total: number, largas: number) {
  const d = datosValidos();
  editarYaml(d, RUTA.cuestionario, (q) => {
    const modelo = q.preguntas[0];
    q.preguntas = Array.from({ length: total }, (_, i) => ({
      ...structuredClone(modelo),
      id: `q${i + 1}`,
      subtema: i % 2 === 0 ? 'e0-demo-uno' : 'e0-demo-dos',
      correcta: 'a',
      opciones: ['a', 'b', 'c', 'd'].map((id) => ({
        id,
        texto: id === 'a' && i < largas ? `Respuesta de prueba ${id} extensa` : `Respuesta de prueba ${id}`,
        ...(id === 'a' ? {} : { error: 'Error de prueba.' }),
      })),
    }));
  });
  return d;
}

describe('R11: forma de cada pregunta', () => {
  const casos: [string, (p: any) => void, RegExp][] = [
    ['3 opciones', (p) => p.opciones.pop(), /exactamente 4 opciones y tiene 3/],
    ['5 opciones', (p) => p.opciones.push({ id: 'e', texto: 'Respuesta de prueba cinco', error: 'x' }), /tiene 5/],
    ['"correcta" no coincide con ninguna', (p) => (p.correcta = 'z'), /no hay ninguna opción/],
    ['dos correctas (lista)', (p) => (p.correcta = ['a', 'b']), /"preguntas\[0\] \(q1\)\.correcta" debe ser de tipo texto/],
    ['dos opciones con el mismo id', (p) => (p.opciones[1].id = 'a'), /una sola respuesta correcta/],
    ['dos opciones con el mismo texto', (p) => (p.opciones[1].texto = p.opciones[0].texto), /mismo texto/],
    ['sin explicación', (p) => delete p.explicacion, /Falta la explicación/],
    ['incorrecta sin "error" (C3)', (p) => delete p.opciones[2].error, /incorrecta "c" no tiene el campo "error"/],
    ['una opción mide más del doble', (p) => (p.opciones[0].texto = 'x'.repeat(60)), /más del doble/],
  ];

  for (const [nombre, cambiar, mensaje] of casos) {
    test(nombre, () => {
      const r = validar(conPregunta(cambiar));
      esperarError(r, 'R11', mensaje);
      soloErroresDe(r, 'R11');
    });
  }

  test('exactamente el doble se admite', () => {
    const d = conPregunta((p) => {
      p.opciones.forEach((o: any, i: number) => (o.texto = `${i}`.padEnd(10, 'x')));
      p.opciones[1].texto = 'y'.repeat(20);
    });
    sinErrores(validar(d));
  });

  test('el esquema de Astro también exige "error" en las incorrectas (C3)', () => {
    const pregunta = {
      id: 'q1',
      subtema: 's',
      enunciado: 'Prueba',
      correcta: 'a',
      explicacion: 'Prueba',
      opciones: ['a', 'b', 'c', 'd'].map((id) => ({ id, texto: `Opción ${id}`, error: id === 'a' ? undefined : 'x' })),
    };
    assert.ok(esquemaCuestionario.safeParse({ unidad: 'u', preguntas: [pregunta] }).success);
    delete pregunta.opciones[3]!.error;
    const resultado = esquemaCuestionario.safeParse({ unidad: 'u', preguntas: [pregunta] });
    assert.equal(resultado.success, false);
    assert.match(resultado.error!.issues[0]!.message, /"d" no tiene el campo "error"/);
  });
});

describe('R11: máximo de preguntas según los subtemas escritos (C4, v1.1.5)', () => {
  for (const [subtemas, maximo] of [[1, 12], [2, 12], [4, 12], [5, 15], [9, 27]] as const) {
    test(`${subtemas} subtemas escritos: máximo ${maximo}`, () => {
      assert.equal(maximoDePreguntas(subtemas), maximo);
    });
  }

  test('con 2 subtemas escritos el máximo sigue siendo 12 (13 es error y el mensaje lo explica)', () => {
    const r = validar(conCuestionario(13, 0));
    esperarError(r, 'R11', /tiene 13 preguntas; deben ser entre 8 y 12 (.*esta unidad tiene 2)/, 'e0-demo');
  });

  test('un subtema escrito con menos de 3 preguntas: error', () => {
    const d = conCuestionario(8, 0);
    editarYaml(d, RUTA.cuestionario, (q) =>
      q.preguntas.forEach((p: any, i: number) => (p.subtema = i < 6 ? 'e0-demo-uno' : 'e0-demo-dos')),
    );
    const r = validar(d);
    esperarError(r, 'R11', /tiene 2 preguntas asociadas; necesita al menos 3/, 'e0-demo-dos');
    soloErroresDe(r, 'R11');
  });

  test('3 preguntas por subtema alcanzan', () => {
    const d = conCuestionario(8, 0);
    editarYaml(d, RUTA.cuestionario, (q) =>
      q.preguntas.forEach((p: any, i: number) => (p.subtema = i < 5 ? 'e0-demo-uno' : 'e0-demo-dos')),
    );
    sinProblemas(validar(d));
  });
});

describe('R11: reglas del conjunto', () => {
  for (const [total, valido] of [[7, false], [8, true], [12, true], [13, false]] as const) {
    test(`${total} preguntas ${valido ? 'se admiten' : 'son un error'}`, () => {
      const r = validar(conCuestionario(total, 0));
      if (valido) sinProblemas(r);
      else {
        esperarError(r, 'R11', new RegExp(`tiene ${total} preguntas`), 'e0-demo');
        soloErroresDe(r, 'R11');
      }
    });
  }

  test('correcta más larga en exactamente el 40 % (4 de 10): se admite', () => {
    sinProblemas(validar(conCuestionario(10, 4)));
  });

  test('correcta más larga en el 50 % (5 de 10): error', () => {
    const r = validar(conCuestionario(10, 5));
    esperarError(r, 'R11', /más larga en 5 de 10 preguntas \(50 %\)/, 'e0-demo');
    soloErroresDe(r, 'R11');
  });

  test('un empate de longitud no cuenta como "la más larga"', () => {
    sinProblemas(validar(conCuestionario(10, 0)));
  });

  test('más de un tercio de recuerdo: aviso', () => {
    const d = datosValidos();
    editarYaml(d, RUTA.cuestionario, (q) => q.preguntas.slice(0, 3).forEach((p: any) => (p.tipo = 'recuerdo')));
    const r = validar(d);
    sinErrores(r);
    esperarAviso(r, 'R11', /3 de 8 preguntas son de puro recuerdo/, 'e0-demo');
  });

  test('preguntas sin "tipo": aviso', () => {
    const r = validar(conPregunta((p) => delete p.tipo));
    sinErrores(r);
    esperarAviso(r, 'R11', /Sin el campo "tipo".*q1/, 'e0-demo');
  });

  test('en una unidad planificada no se exige la cantidad', () => {
    const d = conCuestionario(2, 0);
    editarMetadatos(d, RUTA.unidad, (m) => (m.contenido = 'planificada'));
    sinErrores(validar(d));
  });
});

/** Presentación de `n` diapositivas; las de contenido llevan `Note:`. */
function presentacion(n: number, relleno = 'Texto.') {
  return Array.from({ length: n }, (_, i) => {
    const extremo = i === 0 || i === n - 1;
    const marcas = i === 1 ? '{{t:termino-alfa}} {{ref:recurso-de-prueba}}' : '';
    return `## Diapositiva ${i + 1}\n${relleno} ${marcas}${extremo ? '' : '\n\nNote: Explicación.'}`;
  }).join('\n\n---\n\n');
}

const conPresentacion = (texto: string) => datosValidos().set(RUTA.presentacionUno, texto);

describe('R12 (C11): diapositivas y explicación ampliada', () => {
  test('7 diapositivas: error', () => {
    const r = validar(conPresentacion(presentacion(7)));
    esperarError(r, 'R12', /Tiene 7 diapositivas; el mínimo es 8/, 'e0-demo-uno');
    soloErroresDe(r, 'R12');
  });

  test('8 diapositivas, portada y cierre sin Note: sin problemas', () => {
    sinProblemas(validar(conPresentacion(presentacion(8))));
  });

  test('sin máximo de diapositivas', () => {
    const r = validar(conPresentacion(presentacion(25)));
    sinErrores(r);
  });

  test('diapositiva de contenido sin Note: aviso', () => {
    const texto = presentacion(8).replace('## Diapositiva 4\nTexto. \n\nNote: Explicación.', '## Diapositiva 4\nTexto.');
    const r = validar(conPresentacion(texto));
    sinErrores(r);
    esperarAviso(r, 'R12', /sin "Note:".*: 4 \(línea \d+\)\.$/, 'e0-demo-uno');
  });

  test('una Note: vacía cuenta como ausente', () => {
    const texto = presentacion(8).replace('Note: Explicación.', 'Note:');
    esperarAviso(validar(conPresentacion(texto)), 'R12', /sin "Note:"/);
  });

  test('más de la mitad de minutosEstimados: aviso', () => {
    // 8 × 0,5 min + (8 × 500 palabras) / 130 ≈ 34,8 min > 30
    const r = validar(conPresentacion(presentacion(8, 'palabra '.repeat(500))));
    sinErrores(r);
    esperarAviso(r, 'R12', /supera la mitad de minutosEstimados \(30 de 60\)/, 'e0-demo-uno');
  });

  test('en una unidad planificada no se aplica', () => {
    const d = conPresentacion(presentacion(3));
    editarMetadatos(d, RUTA.unidad, (m) => (m.contenido = 'planificada'));
    sinErrores(validar(d));
  });
});
