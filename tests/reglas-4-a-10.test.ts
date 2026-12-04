import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import {
  datosValidos,
  editarMetadatos,
  editarYaml,
  esperarAviso,
  esperarError,
  reemplazar,
  RUTA,
  sinErrores,
  sinProblemas,
  soloErroresDe,
  validar,
} from './ayudas.ts';

describe('R4: subtemas de unidades escritas completos', () => {
  test('sin presentación', () => {
    const d = datosValidos();
    d.delete(RUTA.presentacionUno);
    const r = validar(d);
    esperarError(r, 'R4', /Falta la presentación/, 'e0-demo-uno');
    soloErroresDe(r, 'R4');
  });

  test('sin referencias', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.subtemaDos, (m) => (m.referencias = []));
    // La presentación tampoco puede citarlas: eso sería además un error de R2.
    reemplazar(d, 'unidades/e0-demo/subtemas/e0-demo-dos/presentacion.md', '{{ref:recurso-de-prueba}}', 'Texto.');
    const r = validar(d);
    esperarError(r, 'R4', /al menos 1 referencia/, 'e0-demo-dos');
    soloErroresDe(r, 'R4');
  });

  test('sin consignas', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.subtemaUno, (m) => (m.consignas = []));
    const r = validar(d);
    esperarError(r, 'R4', /al menos 1 consigna/, 'e0-demo-uno');
    soloErroresDe(r, 'R4');
  });

  test('sin ninguna pregunta en el cuestionario', () => {
    const d = datosValidos();
    editarYaml(d, RUTA.cuestionario, (q) => q.preguntas.forEach((p: { subtema: string }) => (p.subtema = 'e0-demo-uno')));
    const r = validar(d);
    esperarError(r, 'R4', /al menos 1 pregunta/, 'e0-demo-dos');
    // Con 0 preguntas, la regla de 3 por subtema (R11) también lo señala.
    esperarError(r, 'R11', /0 preguntas asociadas; necesita al menos 3/, 'e0-demo-dos');
    soloErroresDe(r, 'R4', 'R11');
  });

  test('una unidad planificada no exige nada de esto (C1), pero avisa', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.unidad, (m) => (m.contenido = 'planificada'));
    d.delete(RUTA.presentacionUno);
    editarMetadatos(d, RUTA.subtemaDos, (m) => (m.consignas = []));
    const r = validar(d);
    sinErrores(r);
    esperarAviso(r, 'R4', /planificada.*ya tiene subtemas/, 'e0-demo');
  });

  test('una unidad planificada solo exige id, etapa, título y orden', () => {
    const d = datosValidos();
    d.set(RUTA.futura, '---\nid: e1-futura\netapa: e1\ntitulo: Solo lo mínimo\norden: 1\ncontenido: planificada\n---\n');
    sinProblemas(validar(d));
  });
});

describe('R5: unidades escritas completas', () => {
  test('sin descripción', () => {
    const d = datosValidos();
    d.set(RUTA.unidad, d.get(RUTA.unidad)!.replace('DATO DE PRUEBA: descripción de la unidad.', ''));
    const r = validar(d);
    esperarError(r, 'R5', /necesita descripción/, 'e0-demo');
    soloErroresDe(r, 'R5');
  });

  test('sin términos', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.unidad, (m) => (m.terminos = []));
    const r = validar(d);
    esperarError(r, 'R5', /al menos un término/, 'e0-demo');
    soloErroresDe(r, 'R5');
  });

  test('sin cuestionario', () => {
    const d = datosValidos();
    d.delete(RUTA.cuestionario);
    const r = validar(d);
    esperarError(r, 'R5', /necesita cuestionario\.yaml/, 'e0-demo');
    soloErroresDe(r, 'R4', 'R5');
  });

  test('un cuestionario ilegible informa su error y no dice que falta', () => {
    const d = datosValidos();
    d.set(RUTA.cuestionario, 'unidad: e0-demo\npreguntas: no-es-lista\n');
    const r = validar(d);
    assert.equal(r.errores.length, 1, JSON.stringify(r.errores));
    esperarError(r, 'esquema', /"preguntas" debe ser de tipo lista/);
  });
});

describe('R6: no citar partes sin verificar', () => {
  test('parte sin verificar que no es "completo"', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.subtemaUno, (m) => (m.referencias[0].parteVerificada = false));
    const r = validar(d);
    esperarError(r, 'R6', /solo se admite parteTipo: completo/, 'e0-demo-uno');
    soloErroresDe(r, 'R6');
  });

  test('sin verificar pero "completo" es válido, sin "parte"', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.subtemaUno, (m) => {
      m.referencias[0].parteVerificada = false;
      m.referencias[0].parteTipo = 'completo';
      delete m.referencias[0].parte;
    });
    sinProblemas(validar(d));
  });

  test('una parte concreta sin el texto de la parte', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.subtemaUno, (m) => delete m.referencias[0].parte);
    esperarError(validar(d), 'esquema', /falta "parte"/, 'e0-demo-uno');
  });
});

describe('R7: fecha de verificación de los recursos', () => {
  test('recurso sin verificadoEn', () => {
    const d = datosValidos();
    editarYaml(d, RUTA.recursos, (l) => delete l[0].verificadoEn);
    const r = validar(d);
    esperarError(r, 'R7', /Falta el campo obligatorio "verificadoEn"/, 'recurso-de-prueba');
    // El recurso se sigue considerando existente: no hay errores en cadena.
    soloErroresDe(r, 'R7');
  });

  test('fecha imposible de leer', () => {
    const d = datosValidos();
    editarYaml(d, RUTA.recursos, (l) => (l[0].verificadoEn = 'ayer'));
    esperarError(validar(d), 'R7', /fecha AAAA-MM-DD/);
  });

  test('180 días: sin aviso', () => {
    // 2026-11-28 + 180 días = 2027-05-27
    sinProblemas(validar(datosValidos(), new Date(2027, 4, 27)));
  });

  test('181 días: aviso, no error', () => {
    const r = validar(datosValidos(), new Date(2027, 4, 28));
    sinErrores(r);
    esperarAviso(r, 'R7', /hace 181 días/, 'recurso-de-prueba');
  });
});

describe('R8 (C6): términos de la presentación declarados en el subtema', () => {
  test('usado y no declarado: error', () => {
    const d = datosValidos();
    reemplazar(d, RUTA.presentacionUno, 'Fin del dato', 'Fin {{t:termino-beta}} del dato');
    const r = validar(d);
    esperarError(r, 'R8', /\{\{t:termino-beta\}\} pero "termino-beta" no está/, 'e0-demo-uno');
    soloErroresDe(r, 'R8');
  });

  test('usado solo en la explicación ampliada también cuenta', () => {
    const d = datosValidos();
    reemplazar(d, RUTA.presentacionUno, 'Segunda línea.', 'Segunda {{t:termino-beta}}.');
    esperarError(validar(d), 'R8', /termino-beta/);
  });

  test('declarado y no usado: aviso', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.subtemaUno, (m) => m.terminos.push('termino-beta'));
    const r = validar(d);
    sinErrores(r);
    esperarAviso(r, 'R8', /la presentación no lo usa/, 'e0-demo-uno');
  });

  test('dentro de código en línea no cuenta', () => {
    const d = datosValidos();
    reemplazar(d, RUTA.presentacionUno, 'Fin del dato', 'Fin `{{t:termino-beta}}` del dato');
    sinProblemas(validar(d));
  });
});

describe('R9 (C7): términos referidos desde el glosario', () => {
  test('la definición usa un término inexistente', () => {
    const d = datosValidos();
    editarYaml(d, RUTA.glosario, (l) => (l[1].definicion = 'Usa {{t:fantasma}}.'));
    const r = validar(d);
    esperarError(r, 'R9', /\{\{t:fantasma\}\}/, 'termino-beta');
    soloErroresDe(r, 'R9');
  });
});

describe('R10 (C2): unidad revisada sin borradores', () => {
  test('unidad revisada con un subtema en borrador: error', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.unidad, (m) => (m.estadoRevision = 'revisada'));
    editarMetadatos(d, RUTA.subtemaUno, (m) => (m.estadoRevision = 'revisado'));
    const r = validar(d);
    esperarError(r, 'R10', /borrador: e0-demo-dos/, 'e0-demo');
    soloErroresDe(r, 'R10');
  });

  test('todo en borrador no falla', () => {
    sinErrores(validar(datosValidos()));
  });

  test('unidad revisada con todos los subtemas revisados no falla', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.unidad, (m) => (m.estadoRevision = 'revisada'));
    for (const ruta of [RUTA.subtemaUno, RUTA.subtemaDos]) {
      editarMetadatos(d, ruta, (m) => (m.estadoRevision = 'revisado'));
    }
    sinProblemas(validar(d));
  });
});
