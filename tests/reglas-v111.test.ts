/** Reglas de las especificaciones v1.1.1 y v1.1.2: C1 (parcial), C4, C12, C13 y C14. */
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

/* eslint-disable @typescript-eslint/no-explicit-any */

/** El plan de subtemas de la unidad de prueba (los dos subtemas escritos), en YAML. */
const PLAN_DEMO = [
  'subtemasPlan:',
  '  - id: e0-demo-uno',
  '    titulo: Subtema de prueba uno',
  '    alcance: "DATO DE PRUEBA: alcance del primer subtema."',
  '    nivel: F',
  '    minutos: 60',
  '    requiere: []',
  '  - id: e0-demo-dos',
  '    titulo: Subtema de prueba dos',
  '    alcance: "DATO DE PRUEBA: alcance del segundo subtema."',
  '    nivel: F',
  '    minutos: 60',
  '    requiere: [e0-demo-uno]',
  '',
].join('\n');

/** Unidad `parcial` mínima: con descripción, sin términos y con una pregunta por subtema. */
function unidadParcial() {
  const d = datosValidos();
  d.set(
    RUTA.unidad,
    '---\nid: e0-demo\netapa: e0\ntitulo: Unidad en construcción\norden: 1\ncontenido: parcial\nestadoRevision: borrador\n' + PLAN_DEMO + '---\n\nDATO DE PRUEBA: descripción.\n',
  );
  editarYaml(d, RUTA.cuestionario, (q) => (q.preguntas = [0, 1, 2, 4, 5, 6].map((i) => q.preguntas[i])));
  return d;
}

/** Hace que la respuesta correcta sea la más larga en las primeras `cuantas` preguntas. */
function alargarCorrectas(d: Map<string, string>, cuantas: number) {
  editarYaml(d, RUTA.cuestionario, (q) => {
    for (const p of q.preguntas.slice(0, cuantas)) {
      p.opciones.find((o: any) => o.id === p.correcta).texto += ' y extensa';
    }
  });
}

describe('C1: unidad parcial', () => {
  test('no exige 8 a 12 preguntas ni términos', () => {
    sinProblemas(validar(unidadParcial()));
  });

  test('exige descripción', () => {
    const d = unidadParcial();
    reemplazar(d, RUTA.unidad, 'DATO DE PRUEBA: descripción.', '');
    const r = validar(d);
    esperarError(r, 'R5', /Una unidad parcial necesita descripción/, 'e0-demo');
    soloErroresDe(r, 'R5');
    assert.equal(r.errores.length, 1);
  });

  test('una unidad planificada sigue sin necesitar descripción', () => {
    sinProblemas(validar(datosValidos()));
  });

  test('la misma unidad como "escrita" sí los exige', () => {
    const d = unidadParcial();
    editarMetadatos(d, RUTA.unidad, (m) => {
      m.contenido = 'escrita';
      m.terminos = [];
    });
    const r = validar(d);
    esperarError(r, 'R5', /al menos un término/);
    esperarError(r, 'R11', /tiene 6 preguntas/);
  });

  test('no aplica la cantidad máxima de preguntas', () => {
    const d = unidadParcial();
    editarYaml(d, RUTA.cuestionario, (q) => {
      const [uno, dos] = [q.preguntas[0], q.preguntas[3]];
      q.preguntas = Array.from({ length: 13 }, (_, i) => ({
        ...structuredClone(i % 2 ? dos : uno),
        id: `q${i + 1}`,
      }));
    });
    sinProblemas(validar(d));
  });

  test('regla del 40 % como aviso, no como error (C4)', () => {
    const d = unidadParcial();
    alargarCorrectas(d, 3); // 3 de 6 preguntas: 50 %
    const r = validar(d);
    sinErrores(r);
    esperarAviso(r, 'R11', /más larga en 3 de 6 preguntas \(50 %\)/, 'e0-demo');
    assert.equal(r.avisos.length, 1);
  });

  test('la misma proporción en una unidad escrita es error', () => {
    const d = datosValidos();
    // En los datos de prueba, q4 y q8 ya tienen la correcta más larga.
    alargarCorrectas(d, 2); // q1, q2, q4 y q8: 4 de 8, 50 %
    const r = validar(d);
    esperarError(r, 'R11', /más larga en 4 de 8 preguntas \(50 %\)/, 'e0-demo');
    soloErroresDe(r, 'R11');
  });

  test('en una parcial, hasta el 40 % no avisa', () => {
    const d = unidadParcial();
    editarYaml(d, RUTA.cuestionario, (q) => {
      const [uno, dos] = [q.preguntas[0], q.preguntas[3]];
      q.preguntas = Array.from({ length: 10 }, (_, i) => ({ ...structuredClone(i % 2 ? dos : uno), id: `q${i + 1}` }));
    });
    alargarCorrectas(d, 4); // 4 de 10: 40 %
    sinProblemas(validar(d));
  });

  test('sí aplica las reglas de cada pregunta', () => {
    const d = unidadParcial();
    editarYaml(d, RUTA.cuestionario, (q) => q.preguntas[0].opciones.pop());
    const r = validar(d);
    esperarError(r, 'R11', /exactamente 4 opciones/);
    soloErroresDe(r, 'R11');
  });

  const incompletos: [string, (d: Map<string, string>) => void, RegExp][] = [
    ['sin presentación', (d) => d.delete(RUTA.presentacionUno), /Falta la presentación/],
    [
      'sin referencias',
      (d) => {
        editarMetadatos(d, RUTA.subtemaUno, (m) => (m.referencias = []));
        reemplazar(d, RUTA.presentacionUno, '{{ref:recurso-de-prueba}}', 'Texto.');
      },
      /al menos 1 referencia/,
    ],
    ['sin consignas', (d) => editarMetadatos(d, RUTA.subtemaUno, (m) => (m.consignas = [])), /al menos 1 consigna/],
    ['sin preguntas', (d) => editarYaml(d, RUTA.cuestionario, (q) => (q.preguntas = q.preguntas.filter((p: any) => p.subtema !== 'e0-demo-uno'))), /al menos 1 pregunta/],
    ['sin cuestionario', (d) => d.delete(RUTA.cuestionario), /al menos 1 pregunta/],
  ];
  for (const [nombre, romper, mensaje] of incompletos) {
    test(`un subtema ${nombre} es un error`, () => {
      const d = unidadParcial();
      romper(d);
      const r = validar(d);
      esperarError(r, 'R4', mensaje, 'e0-demo-uno');
      // Sin preguntas, la regla de 3 por subtema (R11) también lo señala.
      soloErroresDe(r, 'R4', 'R11');
    });
  }

  test('exige el mínimo de diapositivas de cada subtema', () => {
    const d = unidadParcial();
    d.set(RUTA.presentacionUno, '# Uno {{t:termino-alfa}}\n\n---\n\n## Dos\n');
    esperarError(validar(d), 'R12', /el mínimo es 8/, 'e0-demo-uno');
  });

  test('parcial "revisada" con un subtema en borrador es un error', () => {
    const d = unidadParcial();
    editarMetadatos(d, RUTA.unidad, (m) => (m.estadoRevision = 'revisada'));
    esperarError(validar(d), 'R10', /subtemas en borrador/, 'e0-demo');
  });

  test('parcial sin estadoRevision es un error', () => {
    const d = unidadParcial();
    editarMetadatos(d, RUTA.unidad, (m) => delete m.estadoRevision);
    esperarError(validar(d), 'esquema', /Falta el campo obligatorio "estadoRevision"/, 'e0-demo');
  });
});

describe('C12: subtemas obligatorios y planificados', () => {
  const conPlanificados = (valor: unknown) => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.e0, (m) => (m.subtemasPlanificados = valor));
    return d;
  };

  test('más obligatorios escritos que planificados: error', () => {
    const r = validar(conPlanificados(1));
    esperarError(r, 'C12', /2 subtemas obligatorios escritos y "subtemasPlanificados" es 1/, 'e0');
    // C16 también avisa: el plan de la unidad suma 2 y la etapa declara 1.
    soloErroresDe(r, 'C12', 'C16');
  });

  test('subtemasPlanificados = 9 con un plan de 2: lo rechaza C16, no C12', () => {
    const r = validar(conPlanificados(9));
    esperarError(r, 'C16', /"subtemasPlanificados" es 9 y los planes de sus unidades suman 2/, 'e0');
    soloErroresDe(r, 'C16');
  });

  for (const valor of [2, null]) {
    test(`subtemasPlanificados = ${valor} con 2 escritos: válido`, () => {
      sinProblemas(validar(conPlanificados(valor)));
    });
  }

  test('los opcionales no cuentan', () => {
    const d = conPlanificados(1);
    editarMetadatos(d, RUTA.subtemaDos, (m) => (m.opcional = true));
    const r = validar(d);
    assert.equal(r.errores.filter((p) => p.regla === 'C12').length, 0);
  });

  test('solo cuentan los subtemas de la propia etapa', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.e1, (m) => (m.subtemasPlanificados = 1));
    sinProblemas(validar(d));
  });

  test('"opcional" vale false si no se indica', () => {
    const r = validar(datosValidos());
    assert.deepEqual(r.contenido.subtemas.map((s) => s.datos.opcional), [false, false]);
  });

  test('"opcional" debe ser true o false', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.subtemaUno, (m) => (m.opcional = 'sí'));
    esperarError(validar(d), 'esquema', /"opcional" debe ser de tipo true o false/, 'e0-demo-uno');
  });

  test('el campo es obligatorio en la etapa', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.e0, (m) => delete m.subtemasPlanificados);
    esperarError(validar(d), 'esquema', /Falta el campo obligatorio "subtemasPlanificados"/, 'e0');
  });

  test('cero no se admite', () => {
    esperarError(validar(conPlanificados(0)), 'esquema', /demasiado chico/, 'e0');
  });
});

describe('C13: recursos sin verificar', () => {
  const conEstado = (estado: string) => {
    const d = datosValidos();
    editarYaml(d, RUTA.recursos, (l) => (l[0].estadoVerificacion = estado));
    return d;
  };

  test('citar un recurso "no-verificado": error en cada subtema', () => {
    const r = validar(conEstado('no-verificado'));
    esperarError(r, 'C13', /"no-verificado": no se puede citar/, 'e0-demo-uno');
    esperarError(r, 'C13', /"no-verificado"/, 'e0-demo-dos');
    soloErroresDe(r, 'C13');
  });

  test('recurso "parcial" con la parte citada verificada: no avisa', () => {
    sinProblemas(validar(conEstado('parcial')));
  });

  const sinParte: [string, (referencia: any) => void][] = [
    ['parteVerificada: false (y completo)', (r) => Object.assign(r, { parteVerificada: false, parteTipo: 'completo' })],
    ['parteTipo: completo, aunque diga verificada', (r) => (r.parteTipo = 'completo')],
  ];
  for (const [nombre, cambiar] of sinParte) {
    test(`recurso "parcial" con ${nombre}: aviso, no error`, () => {
      const d = conEstado('parcial');
      editarMetadatos(d, RUTA.subtemaUno, (m) => cambiar(m.referencias[0]));
      const r = validar(d);
      sinErrores(r);
      esperarAviso(r, 'C13', /sin una parte verificada/, 'e0-demo-uno');
      assert.equal(r.avisos.length, 1, 'el otro subtema cita una parte verificada');
    });
  }

  test('basta una cita sin parte verificada para avisar, una sola vez', () => {
    const d = conEstado('parcial');
    editarMetadatos(d, RUTA.subtemaUno, (m) => {
      const base = m.referencias[0];
      m.referencias = [
        { ...base, id: 'con-parte' },
        { ...base, id: 'sin-parte', parteTipo: 'completo' },
      ];
    });
    reemplazar(d, RUTA.presentacionUno, '{{ref:recurso-de-prueba}}', '{{ref:con-parte}}');
    const r = validar(d);
    sinErrores(r);
    assert.equal(r.avisos.filter((a) => a.regla === 'C13').length, 1);
  });

  test('recurso "verificado" sin parte: no avisa', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.subtemaUno, (m) => (m.referencias[0].parteTipo = 'completo'));
    sinProblemas(validar(d));
  });

  test('citar un recurso "verificado": nada', () => {
    sinProblemas(validar(conEstado('verificado')));
  });

  test('un recurso "no-verificado" que nadie cita se admite', () => {
    const d = datosValidos();
    editarYaml(d, RUTA.recursos, (l) => l.push({ ...l[0], id: 'sin-citar', estadoVerificacion: 'no-verificado' }));
    sinProblemas(validar(d));
  });
});

describe('C14: id de las referencias', () => {
  /** El subtema uno cita dos veces el recurso, con los ids indicados. */
  function conDosCitas(primera?: string, segunda?: string, cita = primera ?? 'recurso-de-prueba') {
    const d = datosValidos();
    editarMetadatos(d, RUTA.subtemaUno, (m) => {
      const base = m.referencias[0];
      m.referencias = [primera, segunda].map((id) => ({ ...base, ...(id ? { id } : {}) }));
    });
    reemplazar(d, RUTA.presentacionUno, '{{ref:recurso-de-prueba}}', `{{ref:${cita}}}`);
    return d;
  }

  test('mismo recurso dos veces, cada una con su id: válido', () => {
    sinProblemas(validar(conDosCitas('parte-uno', 'parte-dos')));
  });

  test('mismo recurso dos veces sin ids: error', () => {
    const r = validar(conDosCitas());
    esperarError(r, 'C14', /2 veces y 2 de esas referencias no tienen "id"/, 'e0-demo-uno');
    soloErroresDe(r, 'C14');
  });

  test('mismo recurso dos veces y falta un id: error', () => {
    const r = validar(conDosCitas('parte-uno'));
    esperarError(r, 'C14', /1 de esas referencias no tiene "id"/, 'e0-demo-uno');
    soloErroresDe(r, 'C14');
  });

  test('ids repetidos en el subtema: error', () => {
    const r = validar(conDosCitas('parte-uno', 'parte-uno'));
    esperarError(r, 'C14', /"parte-uno" está repetido 2 veces/, 'e0-demo-uno');
    soloErroresDe(r, 'C14');
  });

  test('el mismo id en dos subtemas distintos se admite', () => {
    const d = conDosCitas('parte-uno', 'parte-dos');
    editarMetadatos(d, RUTA.subtemaDos, (m) => (m.referencias[0].id = 'parte-uno'));
    reemplazar(d, 'unidades/e0-demo/subtemas/e0-demo-dos/presentacion.md', '{{ref:recurso-de-prueba}}', '{{ref:parte-uno}}');
    sinProblemas(validar(d));
  });

  test('{{ref:}} con el id del recurso cuando la referencia tiene id propio: error con sugerencia', () => {
    const r = validar(conDosCitas('parte-uno', 'parte-dos', 'recurso-de-prueba'));
    esperarError(r, 'R2', /usá \{\{ref:parte-uno\}\} o \{\{ref:parte-dos\}\}/, 'e0-demo-uno');
    soloErroresDe(r, 'R2');
  });

  test('un id igual al recurso de otra referencia sin id: error', () => {
    const d = datosValidos();
    editarYaml(d, RUTA.recursos, (l) => l.push({ ...l[0], id: 'otro-recurso' }));
    editarMetadatos(d, RUTA.subtemaUno, (m) => {
      m.referencias.push({ ...m.referencias[0], recurso: 'otro-recurso', id: 'recurso-de-prueba' });
    });
    const r = validar(d);
    esperarError(r, 'C14', /sería ambiguo/, 'e0-demo-uno');
    soloErroresDe(r, 'C14');
  });

  test('id de referencia con mayúsculas o espacios: error', () => {
    const r = validar(conDosCitas('Parte Uno', 'parte-dos', 'parte-dos'));
    esperarError(r, 'R1', /El id de referencia "Parte Uno"/, 'e0-demo-uno');
  });
});
