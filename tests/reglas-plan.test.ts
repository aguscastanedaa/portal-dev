/** ADR 010: `subtemasPlan` de la unidad y regla C16. */
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import {
  datosValidos,
  editarMetadatos,
  esperarAviso,
  esperarError,
  RUTA,
  sinProblemas,
  soloErroresDe,
  validar,
} from './ayudas.ts';

/* eslint-disable @typescript-eslint/no-explicit-any */

const planDe = (d: Map<string, string>) => {
  let plan: any[] = [];
  editarMetadatos(d, RUTA.unidad, (m) => (plan = m.subtemasPlan));
  return plan;
};

describe('forma de subtemasPlan', () => {
  test('los datos válidos tienen un plan de dos subtemas y no dan problemas', () => {
    const d = datosValidos();
    assert.equal(planDe(d).length, 2);
    sinProblemas(validar(d));
  });

  test('cada elemento exige sus seis campos', () => {
    for (const campo of ['id', 'titulo', 'alcance', 'nivel', 'minutos', 'requiere']) {
      const d = datosValidos();
      editarMetadatos(d, RUTA.unidad, (m) => delete m.subtemasPlan[0][campo]);
      esperarError(validar(d), 'esquema', new RegExp(`Falta el campo obligatorio "subtemasPlan\\[0\\]( \\(e0-demo-uno\\))?\\.${campo}"`), 'e0-demo');
    }
  });

  test('nivel solo admite P, F o C y minutos es un entero positivo', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.unidad, (m) => (m.subtemasPlan[0].nivel = 'X'));
    esperarError(validar(d), 'esquema', /subtemasPlan\[0\].*nivel/, 'e0-demo');
    const e = datosValidos();
    editarMetadatos(e, RUTA.unidad, (m) => (m.subtemasPlan[0].minutos = 0));
    esperarError(validar(e), 'esquema', /subtemasPlan\[0\].*minutos/, 'e0-demo');
  });

  test('un plan vacío no se admite', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.unidad, (m) => (m.subtemasPlan = []));
    esperarError(validar(d), 'esquema', /subtemasPlan/, 'e0-demo');
  });

  test('una unidad planificada puede no tener plan', () => {
    sinProblemas(validar(datosValidos()));
  });
});

describe('C16: coherencia del plan', () => {
  test('(a) subtema escrito que no figura en el plan: error', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.unidad, (m) => m.subtemasPlan.pop());
    editarMetadatos(d, RUTA.e0, (m) => (m.subtemasPlanificados = 1));
    const r = validar(d);
    esperarError(r, 'C16', /no figura en el "subtemasPlan" de la unidad "e0-demo"/, 'e0-demo-dos');
  });

  test('(a) unidad con subtemas escritos y sin plan: error', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.unidad, (m) => delete m.subtemasPlan);
    const r = validar(d);
    esperarError(r, 'C16', /no declara "subtemasPlan"/, 'e0-demo');
    soloErroresDe(r, 'C16');
  });

  test('(b) requiere de un id que no existe en ningún plan: error', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.unidad, (m) => (m.subtemasPlan[1].requiere = ['e0-demo-fantasma']));
    esperarError(validar(d), 'C16', /requiere "e0-demo-fantasma"/, 'e0-demo');
  });

  test('(b) requiere de un subtema que solo figura en el plan es válido', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.unidad, (m) => {
      m.subtemasPlan.push({ id: 'e0-demo-tres', titulo: 'Tres', alcance: 'x', nivel: 'F', minutos: 60, requiere: ['e0-demo-dos'] });
    });
    editarMetadatos(d, RUTA.e0, (m) => (m.subtemasPlanificados = 3));
    sinProblemas(validar(d));
  });

  test('(b) un subtema que se requiere a sí mismo: error', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.unidad, (m) => (m.subtemasPlan[0].requiere = ['e0-demo-uno']));
    esperarError(validar(d), 'C16', /se requiere a sí mismo/, 'e0-demo');
  });

  test('(c) subtemasPlanificados distinto de la suma de los planes: error', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.e0, (m) => (m.subtemasPlanificados = 5));
    esperarError(validar(d), 'C16', /"subtemasPlanificados" es 5 y los planes de sus unidades suman 2/, 'e0');
  });

  test('(c) subtemasPlanificados null no se compara', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.e0, (m) => (m.subtemasPlanificados = null));
    sinProblemas(validar(d));
  });

  test('(d) id de plan que no empieza con el de la unidad: error', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.unidad, (m) => (m.subtemasPlan[1].id = 'otro-nombre'));
    esperarError(validar(d), 'C16', /El id "otro-nombre" del plan debe ser "e0-demo-<nombre>"/, 'e0-demo');
  });

  test('(d) id repetido en el plan: error', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.unidad, (m) => (m.subtemasPlan[1].id = 'e0-demo-uno'));
    esperarError(validar(d), 'C16', /está repetido/, 'e0-demo');
  });

  test('(d) el orden del subtema escrito debe coincidir con su lugar en el plan', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.unidad, (m) => m.subtemasPlan.reverse());
    const r = validar(d);
    esperarError(r, 'C16', /ocupa el lugar 2/, 'e0-demo-uno');
    esperarError(r, 'C16', /ocupa el lugar 1/, 'e0-demo-dos');
  });

  test('(e) título distinto entre plan y subtema escrito: aviso, no error', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.unidad, (m) => (m.subtemasPlan[0].titulo = 'Otro título'));
    const r = validar(d);
    esperarAviso(r, 'C16', /no coincide con el del subtema escrito/, 'e0-demo');
    assert.equal(r.errores.length, 0);
  });
});

describe('lectura prevista del plan', () => {
  test('es opcional y no puede estar vacía', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.unidad, (m) => (m.subtemasPlan[0].lectura = 'Pro Git, cap. 1.'));
    sinProblemas(validar(d));
    editarMetadatos(d, RUTA.unidad, (m) => (m.subtemasPlan[0].lectura = '  '));
    esperarError(validar(d), 'esquema', /lectura/, 'e0-demo');
  });
});
