import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { aprobarPrueba, deshacerAprobacion, fechaLocal } from '../src/lib/progreso/acciones.ts';
import { construirCatalogo, type EtapaDeCatalogo, type UnidadDeCatalogo } from '../src/lib/progreso/catalogo.ts';
import {
  avanceDeEtapa,
  avanceGlobal,
  estadoDeEscritos,
  estadoDeEtapa,
  estadoDeUnidad,
  fechaDeAprobacion,
  listaParaLaPrueba,
  requisitosPendientes,
} from '../src/lib/progreso/derivar.ts';
import {
  codigoDeEtapa,
  enumerar,
  fechaLegible,
  notaDeAvanceGlobal,
  porcentaje,
  rotuloDeUnidad,
  textoDeAvance,
} from '../src/lib/progreso/textos.ts';
import { documentoVacio, type DocumentoDeProgreso, type EstadoDeSubtema } from '../src/lib/progreso/tipos.ts';

const unidad = (
  id: string,
  subtemas: (string | [string, 'opcional'])[],
  contenido: UnidadDeCatalogo['contenido'] = 'parcial',
): UnidadDeCatalogo => ({
  id,
  contenido,
  subtemas: subtemas.map((s) => (typeof s === 'string' ? { id: s, opcional: false } : { id: s[0], opcional: true })),
});

const etapa = (id: string, datos: Partial<EtapaDeCatalogo> = {}): EtapaDeCatalogo => ({
  id,
  horasEstimadas: 10,
  subtemasPlanificados: null,
  requiere: [],
  unidades: [],
  ...datos,
});

function con(estados: Record<string, EstadoDeSubtema>): DocumentoDeProgreso {
  const documento = documentoVacio();
  for (const [id, estado] of Object.entries(estados)) documento.subtemas[id] = { estado, fecha: '2026-12-01' };
  return documento;
}

describe('avance de etapa (5.10)', () => {
  test('etapa sin contenido', () => {
    const e = etapa('e1', { subtemasPlanificados: 5, unidades: [unidad('e1-a', [], 'planificada')] });
    assert.deepEqual(avanceDeEtapa(e, documentoVacio()), {
      tieneContenido: false,
      completados: 0,
      total: 5,
      fraccion: 0,
      contenidoParcial: false,
    });
    assert.equal(estadoDeEtapa(e, documentoVacio()), 'no-iniciada');
    assert.equal(listaParaLaPrueba(e, documentoVacio()), false);
  });

  test('un subtema escrito y completado sobre 9 planificados es 1 de 9, no 100 %', () => {
    const e = etapa('e0', { subtemasPlanificados: 9, unidades: [unidad('e0-a', ['s1'])] });
    const avance = avanceDeEtapa(e, con({ s1: 'completado' }));
    assert.equal(avance.fraccion, 1 / 9);
    assert.equal(textoDeAvance(avance), '1 de 9 subtemas');
    assert.equal(porcentaje(avance.fraccion), '11 %');
    assert.equal(avance.contenidoParcial, false);
    assert.equal(listaParaLaPrueba(e, con({ s1: 'completado' })), false);
  });

  test('los opcionales no cuentan, ni arriba ni abajo', () => {
    const e = etapa('e0', { subtemasPlanificados: 2, unidades: [unidad('e0-a', ['s1', 's2', ['x', 'opcional']])] });
    assert.deepEqual(
      [avanceDeEtapa(e, con({ x: 'completado' })).completados, avanceDeEtapa(e, con({ x: 'completado' })).total],
      [0, 2],
    );
    const documento = con({ s1: 'completado', s2: 'completado' });
    assert.equal(avanceDeEtapa(e, documento).fraccion, 1);
    assert.equal(listaParaLaPrueba(e, documento), true);
  });

  test('sin planificados, el denominador son los escritos y se marca "contenido parcial"', () => {
    const e = etapa('e1', { unidades: [unidad('e1-a', ['s1', 's2'])] });
    const avance = avanceDeEtapa(e, con({ s1: 'completado' }));
    assert.deepEqual([avance.completados, avance.total, avance.contenidoParcial], [1, 2, true]);
  });

  test('más escritos que planificados: nunca pasa de 100 %', () => {
    const e = etapa('e0', { subtemasPlanificados: 1, unidades: [unidad('e0-a', ['s1', 's2'])] });
    assert.equal(avanceDeEtapa(e, con({ s1: 'completado', s2: 'completado' })).fraccion, 1);
  });

  test('en-estudio no cuenta como completado', () => {
    const e = etapa('e0', { unidades: [unidad('e0-a', ['s1'])] });
    assert.equal(avanceDeEtapa(e, con({ s1: 'en-estudio' })).completados, 0);
  });

  test('solo subtemas opcionales y sin planificados: sin contenido que medir', () => {
    const e = etapa('e0', { unidades: [unidad('e0-a', [['x', 'opcional']])] });
    assert.equal(avanceDeEtapa(e, con({ x: 'completado' })).tieneContenido, false);
    assert.equal(estadoDeEtapa(e, con({ x: 'completado' })), 'en-practica');
  });
});

describe('catálogo', () => {
  const catalogo = construirCatalogo(
    [{ id: 'e0', orden: 0, horasEstimadas: 15, subtemasPlanificados: 9, requiere: [] }],
    [
      { id: 'e0-b', etapa: 'e0', orden: 2, contenido: 'planificada' },
      { id: 'e0-a', etapa: 'e0', orden: 1, contenido: 'parcial' },
    ],
    [
      // El estado de revisión no forma parte del catálogo: los borradores entran.
      { id: 'borrador', unidad: 'e0-a', orden: 2, opcional: false, estadoRevision: 'borrador' } as never,
      { id: 'revisado', unidad: 'e0-a', orden: 1, opcional: false },
      { id: 'oculto', unidad: 'e0-b', orden: 1, opcional: false },
    ],
  );

  test('los borradores cuentan', () => {
    const avance = avanceDeEtapa(catalogo[0]!, con({ borrador: 'completado' }));
    assert.equal(avance.completados, 1);
  });

  test('ordena y deja afuera los subtemas de unidades planificadas', () => {
    assert.deepEqual(
      catalogo[0]!.unidades.map((u) => [u.id, u.subtemas.map((s) => s.id)]),
      [
        ['e0-a', ['revisado', 'borrador']],
        ['e0-b', []],
      ],
    );
  });
});

describe('estado de unidad (5.4)', () => {
  const u = unidad('u', ['a', 'b'], 'escrita');
  const casos: [Record<string, EstadoDeSubtema>, string][] = [
    [{}, 'no-iniciada'],
    [{ a: 'en-estudio' }, 'en-estudio'],
    [{ a: 'completado' }, 'en-estudio'],
    [{ a: 'completado', b: 'completado' }, 'completada'],
  ];
  for (const [estados, esperado] of casos) {
    test(`${JSON.stringify(estados)} -> ${esperado}`, () => {
      assert.equal(estadoDeUnidad(u, con(estados)), esperado);
    });
  }

  test('una unidad sin subtemas no está completada', () => {
    assert.equal(estadoDeUnidad(unidad('v', []), documentoVacio()), 'no-iniciada');
  });

  const conOpcional = unidad('o', ['a', ['x', 'opcional']], 'escrita');
  const conOpcionales: [string, Record<string, EstadoDeSubtema>, string][] = [
    ['obligatorios completos y opcional sin empezar', { a: 'completado' }, 'completada'],
    ['obligatorios completos y opcional en estudio', { a: 'completado', x: 'en-estudio' }, 'completada'],
    ['solo el opcional completado', { x: 'completado' }, 'en-estudio'],
    ['falta un obligatorio', { a: 'en-estudio', x: 'completado' }, 'en-estudio'],
    ['nada empezado', {}, 'no-iniciada'],
  ];
  for (const [nombre, estados, esperado] of conOpcionales) {
    test(`opcionales: ${nombre} -> ${esperado}`, () => {
      assert.equal(estadoDeUnidad(conOpcional, con(estados)), esperado);
    });
  }

  test('una unidad sin subtemas obligatorios nunca figura "Completada"', () => {
    const soloOpcionales = unidad('p', [['x', 'opcional'], ['y', 'opcional']], 'escrita');
    assert.equal(estadoDeUnidad(soloOpcionales, documentoVacio()), 'no-iniciada');
    assert.equal(estadoDeUnidad(soloOpcionales, con({ x: 'completado', y: 'completado' })), 'en-estudio');
  });

  test('rótulo: planificada no depende del progreso; escrita muestra su estado', () => {
    const todo = con({ a: 'completado', b: 'completado' });
    assert.equal(rotuloDeUnidad(unidad('p', ['a'], 'planificada'), todo), 'Próximamente');
    assert.equal(rotuloDeUnidad(u, todo), 'Completada');
  });
});

describe('unidad parcial: "En construcción" más el estado de lo escrito', () => {
  const parcial = unidad('p', ['a', 'b', ['x', 'opcional']], 'parcial');
  const casos: [string, Record<string, EstadoDeSubtema>, string][] = [
    ['nada empezado', {}, 'En construcción · No iniciada'],
    ['solo el opcional empezado', { x: 'completado' }, 'En construcción · No iniciada'],
    ['uno en estudio', { a: 'en-estudio' }, 'En construcción · En estudio'],
    ['uno completado y otro sin empezar', { a: 'completado' }, 'En construcción · En estudio'],
    ['todos los obligatorios completados', { a: 'completado', b: 'completado' }, 'En construcción · Escritos completados'],
    [
      'con el opcional en estudio',
      { a: 'completado', b: 'completado', x: 'en-estudio' },
      'En construcción · Escritos completados',
    ],
  ];
  for (const [nombre, estados, esperado] of casos) {
    test(`${nombre} -> ${esperado}`, () => {
      assert.equal(rotuloDeUnidad(parcial, con(estados)), esperado);
    });
  }

  test('nunca dice "Completada"', () => {
    const combinaciones: Record<string, EstadoDeSubtema>[] = [
      {},
      { a: 'completado' },
      { a: 'completado', b: 'completado', x: 'completado' },
    ];
    for (const estados of combinaciones) {
      assert.doesNotMatch(rotuloDeUnidad(parcial, con(estados)), /Completada/);
    }
  });

  test('sin subtemas obligatorios escritos solo dice "En construcción"', () => {
    assert.equal(rotuloDeUnidad(unidad('v', [], 'parcial'), documentoVacio()), 'En construcción');
    const soloOpcional = unidad('w', [['x', 'opcional']], 'parcial');
    assert.equal(rotuloDeUnidad(soloOpcional, con({ x: 'completado' })), 'En construcción');
    assert.equal(estadoDeEscritos(soloOpcional, documentoVacio()), null);
  });
});

describe('estado de etapa y prueba (5.1 y 5.2)', () => {
  const e = etapa('e0', { unidades: [unidad('e0-a', ['s1'])] });

  test('No iniciada -> En práctica -> Aprobada -> deshacer', () => {
    assert.equal(estadoDeEtapa(e, documentoVacio()), 'no-iniciada');
    const estudiando = con({ s1: 'en-estudio' });
    assert.equal(estadoDeEtapa(e, estudiando), 'en-practica');
    const aprobada = aprobarPrueba(estudiando, 'e0', '2026-12-18');
    assert.equal(estadoDeEtapa(e, aprobada), 'aprobada');
    assert.equal(fechaDeAprobacion(aprobada, 'e0'), '2026-12-18');
    assert.equal(estadoDeEtapa(e, deshacerAprobacion(aprobada, 'e0')), 'en-practica');
    assert.equal(fechaDeAprobacion(estudiando, 'e0'), null, 'las acciones no modifican el original');
  });

  test('una prueba aprobada sin contenido deja la etapa Aprobada', () => {
    assert.equal(estadoDeEtapa(etapa('e3'), aprobarPrueba(documentoVacio(), 'e3', '2026-12-01')), 'aprobada');
  });

  test('un registro "pendiente" no aprueba', () => {
    const documento = documentoVacio();
    documento.etapas.e0 = { pruebaDeEtapa: 'pendiente', fecha: '2026-12-01' };
    assert.equal(estadoDeEtapa(e, documento), 'no-iniciada');
  });

  test('"Lista para la prueba" desaparece al aprobar', () => {
    const completa = con({ s1: 'completado' });
    assert.equal(listaParaLaPrueba(e, completa), true);
    assert.equal(listaParaLaPrueba(e, aprobarPrueba(completa, 'e0', '2026-12-01')), false);
  });

  test('requisitos pendientes', () => {
    const e4 = etapa('e4', { requiere: ['e1', 'e2', 'e3'] });
    const documento = aprobarPrueba(documentoVacio(), 'e2', '2026-12-01');
    assert.deepEqual(requisitosPendientes(e4, documento), ['e1', 'e3']);
  });
});

describe('avance global (5.10)', () => {
  const etapas = [
    etapa('e0', { horasEstimadas: 15, subtemasPlanificados: 9, unidades: [unidad('e0-a', ['s1'])] }),
    etapa('e1', { horasEstimadas: 30 }),
    etapa('e5', { horasEstimadas: null, unidades: [unidad('e5-a', ['s5'])] }),
  ];

  test('pondera por horas; las etapas sin contenido aportan 0 y cuentan en el divisor', () => {
    const global = avanceGlobal(etapas, con({ s1: 'completado' }));
    assert.equal(global.fraccion, (15 * (1 / 9)) / 45);
    assert.equal(global.horas, 45);
    assert.equal(porcentaje(global.fraccion), '3 %');
  });

  test('las etapas con horas null quedan fuera, aunque estén completas', () => {
    const global = avanceGlobal(etapas, con({ s5: 'completado' }));
    assert.equal(global.fraccion, 0);
    assert.deepEqual([global.incluidas, global.excluidas], [['e0', 'e1'], ['e5']]);
    assert.equal(notaDeAvanceGlobal(global), 'Sin contar E5: no tiene horas estimadas.');
    assert.equal(
      notaDeAvanceGlobal({ ...global, excluidas: ['e5', 'e6'] }),
      'Sin contar E5 y E6: no tienen horas estimadas.',
    );
  });

  test('aprobar una prueba no cambia el avance', () => {
    const aprobado = aprobarPrueba(documentoVacio(), 'e0', '2026-12-01');
    assert.equal(avanceGlobal(etapas, aprobado).fraccion, 0);
  });

  test('sin etapas con horas no divide por cero', () => {
    assert.equal(avanceGlobal([etapa('e9', { horasEstimadas: null })], documentoVacio()).fraccion, 0);
  });
});

describe('textos', () => {
  test('porcentaje truncado', () => {
    assert.deepEqual(
      [0, 0.004, 0.01, 0.29, 0.999, 1].map(porcentaje),
      ['0 %', 'menos de 1 %', '1 %', '29 %', '99 %', '100 %'],
    );
  });

  test('códigos, listas, fechas y singular', () => {
    assert.equal(codigoDeEtapa('e4b'), 'E4b');
    assert.equal(enumerar(['E5', 'E6', 'E7']), 'E5, E6 y E7');
    assert.equal(fechaLegible('2026-11-30'), '30/11/2026');
    assert.equal(textoDeAvance({ completados: 1, total: 1 } as never), '1 de 1 subtema');
  });

  test('la fecha es la local, no la de UTC', () => {
    assert.equal(fechaLocal(new Date(2026, 0, 5, 23, 59)), '2026-01-05');
  });
});
