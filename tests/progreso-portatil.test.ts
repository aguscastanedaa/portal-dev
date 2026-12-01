import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { cambiarEstadoDeSubtema, registrarIntento } from '../src/lib/progreso/acciones.ts';
import { crearProgreso, type Almacen } from '../src/lib/progreso/almacenamiento.ts';
import { estadoDeSubtema, intentosDe, mejorIntento } from '../src/lib/progreso/derivar.ts';
import { interpretarProgreso } from '../src/lib/progreso/documento.ts';
import {
  contarRegistros,
  exportarProgreso,
  leerImportacion,
  nombreDeArchivo,
  totalDeRegistros,
} from '../src/lib/progreso/portatil.ts';
import { textoDeIntento } from '../src/lib/progreso/textos.ts';
import { CLAVE_DE_PROGRESO, documentoVacio, type DocumentoDeProgreso } from '../src/lib/progreso/tipos.ts';

const ids = { etapas: ['e0', 'e1'], unidades: ['u1', 'u2'], subtemas: ['s1', 's2'] };

const completo: DocumentoDeProgreso = {
  version: 1,
  subtemas: { s1: { estado: 'completado', fecha: '2026-12-14' } },
  cuestionarios: {
    u1: [
      { fecha: '2026-12-16', aciertos: 8, total: 10, semilla: 7, falladas: ['q2', 'q9'] },
      // Sin la lista de falladas: guardado antes de M4.
      { fecha: '2026-12-17', aciertos: 10, total: 10, semilla: 8 },
    ],
  },
  etapas: { e0: { pruebaDeEtapa: 'aprobada', fecha: '2026-12-18' } },
  diapositivas: { s2: 4 },
};

/** Almacén en memoria que puede simular que está lleno a partir de cierto momento. */
function almacen(inicial: string | null = null) {
  const datos = new Map<string, string>();
  if (inicial !== null) datos.set(CLAVE_DE_PROGRESO, inicial);
  const estado = { lleno: false };
  const objeto: Almacen = {
    getItem: (clave) => datos.get(clave) ?? null,
    setItem(clave, valor) {
      if (estado.lleno) throw new Error('QuotaExceededError');
      datos.set(clave, valor);
    },
  };
  return { ...objeto, datos, estado };
}

const intento = (aciertos: number, total: number, fecha = '2026-12-01') => ({
  fecha,
  aciertos,
  total,
  semilla: 1,
  falladas: Array.from({ length: total - aciertos }, (_, i) => `q${i}`),
});

describe('historial de cuestionarios', () => {
  test('cada intento se agrega al final de su unidad, sin tocar lo demás', () => {
    const uno = registrarIntento(documentoVacio(), 'u1', intento(1, 3));
    const dos = registrarIntento(uno, 'u1', intento(3, 3));
    const tres = registrarIntento(dos, 'u2', intento(0, 3));
    assert.deepEqual(intentosDe(tres, 'u1').map((i) => i.aciertos), [1, 3]);
    assert.deepEqual(intentosDe(tres, 'u2').map((i) => i.aciertos), [0]);
    assert.deepEqual(intentosDe(uno, 'u1').length, 1, 'no se modifica el documento anterior');
    assert.deepEqual(tres.subtemas, {}, 'no cambia el estado de ningún subtema');
  });

  test('no toca el estado de un subtema ya marcado', () => {
    const marcado = cambiarEstadoDeSubtema(documentoVacio(), 's1', 'en-estudio', '2026-12-01');
    assert.equal(estadoDeSubtema(registrarIntento(marcado, 'u1', intento(3, 3)), 's1'), 'en-estudio');
  });

  test('un id de unidad como "constructor" no confunde', () => {
    assert.deepEqual(intentosDe(documentoVacio(), 'constructor'), []);
    assert.equal(intentosDe(registrarIntento(documentoVacio(), 'constructor', intento(1, 1)), 'constructor').length, 1);
  });

  test('mejor: por proporción; si empatan, el más nuevo', () => {
    assert.equal(mejorIntento([]), null);
    assert.equal(mejorIntento([intento(2, 3), intento(7, 10), intento(1, 3)])!.total, 10);
    assert.equal(mejorIntento([intento(8, 10, '2026-12-01'), intento(4, 5, '2026-12-05')])!.fecha, '2026-12-05');
    assert.equal(mejorIntento([intento(3, 3, '2026-12-01'), intento(9, 10, '2026-12-05')])!.total, 3);
  });

  test('texto de un intento', () => {
    assert.equal(textoDeIntento(intento(2, 3, '2026-12-05')), '2 de 3 aciertos (66 %) · 05/12/2026');
    assert.equal(textoDeIntento(intento(1, 1, '2026-12-05')), '1 de 1 acierto (100 %) · 05/12/2026');
  });

  test('lo guardado con falladas se vuelve a leer igual, y lo anterior también', () => {
    const r = interpretarProgreso(JSON.stringify(completo));
    assert.equal(r.resultado, 'correcto');
    assert.deepEqual(r.documento, completo);
    assert.ok(!('falladas' in r.documento.cuestionarios.u1![1]!));
  });

  const malas: [string, unknown][] = [
    ['no es una lista', 'q1'],
    ['sobran', ['q1', 'q2', 'q3']],
    ['faltan', ['q1']],
    ['repetidas', ['q1', 'q1']],
    ['no son texto', [1, 2]],
    ['vacías', ['', 'q2']],
  ];
  for (const [nombre, falladas] of malas) {
    test(`falladas ${nombre}: el intento no se acepta`, () => {
      const r = interpretarProgreso(
        JSON.stringify({ version: 1, cuestionarios: { u1: [{ ...intento(1, 3), falladas }] } }),
      );
      assert.equal(r.resultado, 'parcial');
      assert.deepEqual(r.documento.cuestionarios.u1, []);
    });
  }
});

describe('exportar', () => {
  test('lo exportado se importa idéntico', () => {
    const r = leerImportacion(exportarProgreso(completo), ids);
    assert.ok(r.ok);
    assert.deepEqual(r.documento, completo);
    assert.deepEqual([r.descartados, r.ignorados], [0, []]);
  });

  test('un progreso vacío también', () => {
    const r = leerImportacion(exportarProgreso(documentoVacio()), ids);
    assert.ok(r.ok);
    assert.deepEqual(r.documento, documentoVacio());
  });

  test('nombre del archivo y cuenta de registros', () => {
    assert.equal(nombreDeArchivo('2026-12-01'), 'progreso-formacion-2026-12-01.json');
    assert.deepEqual(contarRegistros(completo), { subtemas: 1, intentos: 2, etapas: 1, diapositivas: 1 });
    assert.equal(totalDeRegistros(contarRegistros(completo)), 5);
  });
});

describe('importar: archivos que se rechazan enteros', () => {
  const con = (cambios: Record<string, unknown>) => JSON.stringify({ ...completo, ...cambios });
  const casos: [string, string, RegExp][] = [
    ['vacío', '', /está vacío/],
    ['solo espacios', '  \r\n ', /está vacío/],
    ['cortado', exportarProgreso(completo).slice(0, 40), /dañado o incompleto/],
    ['no es JSON', 'hola', /dañado o incompleto/],
    ['binario', '\u0000\u0001PNG', /dañado o incompleto/],
    ['null', 'null', /le falta el campo "version"/],
    ['una lista', '[]', /le falta el campo "version"/],
    ['sin versión', '{"subtemas":{}}', /le falta el campo "version"/],
    ['versión 2', con({ version: 2 }), /otra versión del formato \("version": 2\)/],
    ['versión como texto', con({ version: '1' }), /otra versión del formato \("version": "1"\)/],
    ['solo la versión', '{"version":1}', /le falta "subtemas"/],
    ['sin cuestionarios', con({ cuestionarios: undefined }), /le falta "cuestionarios"/],
    ['sin etapas', con({ etapas: undefined }), /le falta "etapas"/],
    ['grupo como lista', con({ subtemas: [] }), /"subtemas" no tiene la forma esperada/],
    ['grupo nulo', con({ etapas: null }), /"etapas" no tiene la forma esperada/],
    ['diapositivas como texto', con({ diapositivas: 'x' }), /"diapositivas" no tiene la forma esperada/],
    ['estado desconocido', con({ subtemas: { s1: { estado: 'casi', fecha: '2026-12-01' } } }), /subtemas → s1/],
    ['fecha como número', con({ subtemas: { s1: { estado: 'completado', fecha: 20261201 } } }), /subtemas → s1/],
    ['unidad sin lista', con({ cuestionarios: { u1: {} } }), /cuestionarios → u1\./],
    ['aciertos como texto', con({ cuestionarios: { u1: [{ ...intento(1, 3), aciertos: '1' }] } }), /cuestionarios → u1, intento 1/],
    ['más aciertos que preguntas', con({ cuestionarios: { u1: [{ ...intento(3, 3), aciertos: 4 }] } }), /intento 1/],
    ['prueba desconocida', con({ etapas: { e0: { pruebaDeEtapa: 'si', fecha: '2026-12-01' } } }), /etapas → e0/],
    ['diapositiva 0', con({ diapositivas: { s1: 0 } }), /diapositivas → s1/],
    // Un registro dañado rechaza el archivo aunque su id no exista.
    ['dañado con id desconocido', con({ subtemas: { nada: 3 } }), /subtemas → nada/],
  ];
  for (const [nombre, texto, motivo] of casos) {
    test(nombre, () => {
      const r = leerImportacion(texto, ids);
      assert.ok(!r.ok, 'tenía que rechazarse');
      assert.match(r.motivo, motivo);
    });
  }

  test('un nombre larguísimo no desborda el mensaje', () => {
    const r = leerImportacion(con({ subtemas: { ['x'.repeat(5000)]: 1 } }), ids);
    assert.ok(!r.ok && r.motivo.length < 200);
  });
});

describe('importar: archivos que se aceptan', () => {
  test('ids que no existen: se descartan y se cuentan por registro', () => {
    const r = leerImportacion(
      JSON.stringify({
        version: 1,
        subtemas: { s1: completo.subtemas.s1, viejo: completo.subtemas.s1 },
        cuestionarios: { u1: [intento(1, 1)], fantasma: [intento(1, 1), intento(0, 1)] },
        etapas: { e9: completo.etapas.e0 },
        diapositivas: { s2: 3, otro: 2 },
      }),
      ids,
    );
    assert.ok(r.ok);
    assert.equal(r.descartados, 1 + 2 + 1 + 1);
    assert.deepEqual(Object.keys(r.documento.subtemas), ['s1']);
    assert.deepEqual(Object.keys(r.documento.cuestionarios), ['u1']);
    assert.deepEqual(r.documento.etapas, {});
    assert.deepEqual(r.documento.diapositivas, { s2: 3 });
  });

  test('campos de más: se ignoran y se informan, sin copiarlos', () => {
    const r = leerImportacion(
      JSON.stringify({
        ...completo,
        nota: 'hola',
        subtemas: { s1: { ...completo.subtemas.s1, comentario: 'x' } },
        cuestionarios: { u1: [{ ...intento(1, 3), duracion: 5 }, { ...intento(1, 3), duracion: 6 }] },
        etapas: { e0: { ...completo.etapas.e0, nota: 1 } },
      }),
      ids,
    );
    assert.ok(r.ok);
    assert.deepEqual(r.ignorados, ['nota', 'subtemas → comentario', 'cuestionarios → duracion', 'etapas → nota']);
    assert.doesNotMatch(exportarProgreso(r.documento), /hola|comentario|duracion/);
  });

  test('sin diapositivas (anterior a M3)', () => {
    const { diapositivas: _, ...anterior } = completo;
    const r = leerImportacion(JSON.stringify(anterior), ids);
    assert.ok(r.ok);
    assert.deepEqual(r.documento.diapositivas, {});
  });

  test('con la marca de orden de bytes de algunos editores de Windows', () => {
    assert.ok(leerImportacion(`﻿${exportarProgreso(completo)}`, ids).ok);
  });

  test('claves como "__proto__" se descartan sin contaminar objetos', () => {
    const r = leerImportacion(
      '{"version":1,"subtemas":{"__proto__":{"estado":"completado","fecha":"2026-12-01"}},"cuestionarios":{},"etapas":{}}',
      ids,
    );
    assert.ok(r.ok);
    assert.equal(r.descartados, 1);
    assert.deepEqual(Object.keys(r.documento.subtemas), []);
    assert.equal(({} as Record<string, unknown>).estado, undefined);
  });
});

describe('reemplazar lo guardado', () => {
  test('escribe el documento nuevo entero', () => {
    const a = almacen(JSON.stringify(completo));
    const progreso = crearProgreso(a);
    assert.equal(progreso.reemplazar(documentoVacio()), true);
    assert.deepEqual(progreso.leer(), { documento: documentoVacio(), aviso: null });
    assert.equal(a.datos.size, 1, 'sin copia: lo anterior se leía entero');
  });

  test('antes de pisar algo dañado lo copia', () => {
    const a = almacen('{roto');
    crearProgreso(a, () => 99).reemplazar(completo);
    assert.equal(a.datos.get(`${CLAVE_DE_PROGRESO}.respaldo.99`), '{roto');
    assert.deepEqual(JSON.parse(a.datos.get(CLAVE_DE_PROGRESO)!), completo);
  });

  test('almacenamiento lleno: devuelve false y no cambia nada', () => {
    const a = almacen(JSON.stringify(completo));
    const progreso = crearProgreso(a);
    a.estado.lleno = true;
    assert.equal(progreso.reemplazar(documentoVacio()), false);
    assert.deepEqual(progreso.leer(), { documento: completo, aviso: null });
  });

  test('lleno con un cambio sin guardar: ese cambio se sigue viendo', () => {
    const a = almacen();
    const progreso = crearProgreso(a);
    a.estado.lleno = true;
    progreso.cambiar((d) => registrarIntento(d, 'u1', intento(1, 3)));
    assert.equal(progreso.reemplazar(completo), false);
    assert.equal(intentosDe(progreso.leer().documento, 'u1').length, 1);
    assert.equal(progreso.leer().aviso?.tipo, 'no-guardado');
  });

  test('sin almacenamiento: false', () => {
    assert.equal(crearProgreso(null).reemplazar(completo), false);
  });
});
