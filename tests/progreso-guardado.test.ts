import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { aprobarPrueba, recordarDiapositiva } from '../src/lib/progreso/acciones.ts';
import { almacenDelNavegador, crearProgreso, textoDeAviso, type Almacen } from '../src/lib/progreso/almacenamiento.ts';
import { diapositivaInicial } from '../src/lib/progreso/derivar.ts';
import { interpretarProgreso } from '../src/lib/progreso/documento.ts';
import { CLAVE_DE_PROGRESO, documentoVacio } from '../src/lib/progreso/tipos.ts';

/** Almacén en memoria que puede simular fallas. */
function almacen(inicial: string | null = null, fallas: { leer?: boolean; escribir?: boolean } = {}) {
  const datos = new Map<string, string>();
  if (inicial !== null) datos.set(CLAVE_DE_PROGRESO, inicial);
  const objeto: Almacen = {
    getItem(clave) {
      if (fallas.leer) throw new Error('SecurityError');
      return datos.get(clave) ?? null;
    },
    setItem(clave, valor) {
      if (fallas.escribir) throw new Error('QuotaExceededError');
      datos.set(clave, valor);
    },
  };
  return { ...objeto, datos };
}

const aprobarE0 = (progreso: ReturnType<typeof crearProgreso>) =>
  progreso.cambiar((d) => aprobarPrueba(d, 'e0', '2026-12-01'));

const valido = {
  version: 1,
  subtemas: { s1: { estado: 'completado', fecha: '2026-12-14' } },
  cuestionarios: { u1: [{ fecha: '2026-12-16', aciertos: 8, total: 10, semilla: 7 }] },
  etapas: { e0: { pruebaDeEtapa: 'aprobada', fecha: '2026-12-18' } },
  diapositivas: { s1: 4 },
};

describe('interpretar lo guardado', () => {
  test('sin nada guardado', () => {
    assert.deepEqual(interpretarProgreso(null), { documento: documentoVacio(), resultado: 'vacio', descartados: 0 });
  });

  test('un documento válido se lee completo', () => {
    const r = interpretarProgreso(JSON.stringify(valido));
    assert.equal(r.resultado, 'correcto');
    assert.deepEqual(r.documento, valido);
  });

  const ilegibles: [string, string][] = [
    ['JSON cortado', '{"version":1,"subtemas":'],
    ['texto cualquiera', 'hola'],
    ['null', 'null'],
    ['una lista', '[1,2]'],
    ['un número', '42'],
    ['otra versión', '{"version":2}'],
    ['sin versión', '{"subtemas":{}}'],
    ['vacío', ''],
  ];
  for (const [nombre, texto] of ilegibles) {
    test(`${nombre}: ilegible, sin lanzar errores`, () => {
      const r = interpretarProgreso(texto);
      assert.equal(r.resultado, 'ilegible');
      assert.deepEqual(r.documento, documentoVacio());
    });
  }

  test('descarta solo los registros inválidos', () => {
    const r = interpretarProgreso(
      JSON.stringify({
        version: 1,
        subtemas: { bien: { estado: 'en-estudio', fecha: '2026-12-01' }, mal: { estado: 'casi', fecha: 'hoy' } },
        cuestionarios: {
          u1: [
            { fecha: '2026-12-16', aciertos: 8, total: 10, semilla: 7 },
            { fecha: '2026-12-16', aciertos: 11, total: 10, semilla: 7 },
          ],
          u2: 'x',
        },
        etapas: [],
        extra: 1,
      }),
    );
    assert.equal(r.resultado, 'parcial');
    assert.equal(r.descartados, 5);
    assert.deepEqual(Object.keys(r.documento.subtemas), ['bien']);
    assert.equal(r.documento.cuestionarios.u1!.length, 1);
    assert.deepEqual(r.documento.etapas, {});
  });

  test('una clave "__proto__" no altera objetos', () => {
    const r = interpretarProgreso('{"version":1,"etapas":{"__proto__":{"pruebaDeEtapa":"aprobada","fecha":"2026-12-01"}}}');
    assert.equal(Object.getPrototypeOf(r.documento.etapas), Object.prototype);
    assert.equal(({} as Record<string, unknown>).pruebaDeEtapa, undefined);
  });
});

describe('la última diapositiva vista (M3)', () => {
  const anterior = { version: 1, subtemas: valido.subtemas, cuestionarios: valido.cuestionarios, etapas: valido.etapas };

  test('un documento guardado antes de M3 se lee completo, sin aviso', () => {
    const r = interpretarProgreso(JSON.stringify(anterior));
    assert.equal(r.resultado, 'correcto');
    assert.equal(r.descartados, 0);
    assert.deepEqual(r.documento, { ...anterior, diapositivas: {} });
  });

  test('al guardar algo sobre un documento anterior se agrega el campo y no se pierde nada ni se hace copia', () => {
    const a = almacen(JSON.stringify(anterior));
    crearProgreso(a).cambiar((d) => recordarDiapositiva(d, 's2', 7));
    assert.deepEqual([...a.datos.keys()], [CLAVE_DE_PROGRESO]);
    assert.deepEqual(JSON.parse(a.datos.get(CLAVE_DE_PROGRESO)!), { ...anterior, diapositivas: { s2: 7 } });
  });

  test('se recupera con otra instancia (como al recargar)', () => {
    const a = almacen();
    crearProgreso(a).cambiar((d) => recordarDiapositiva(d, 's1', 5));
    assert.equal(diapositivaInicial(crearProgreso(a).leer().documento, 's1', 12), 5);
  });

  test('volver a la primera borra el registro y no toca los demás', () => {
    let d = recordarDiapositiva(recordarDiapositiva(documentoVacio(), 's1', 5), 's2', 3);
    d = recordarDiapositiva(d, 's1', 1);
    assert.deepEqual(d.diapositivas, { s2: 3 });
    assert.equal(diapositivaInicial(d, 's1', 12), 1);
  });

  test('no cambia el estado del subtema', () => {
    assert.deepEqual(recordarDiapositiva(documentoVacio(), 's1', 5).subtemas, {});
  });

  test('si el número ya no existe, se vuelve a la primera', () => {
    const d = recordarDiapositiva(documentoVacio(), 's1', 9);
    assert.equal(diapositivaInicial(d, 's1', 9), 9, 'la última existe');
    assert.equal(diapositivaInicial(d, 's1', 8), 1);
    assert.equal(diapositivaInicial(d, 's1', 0), 1);
    assert.equal(diapositivaInicial(d, 'toString', 8), 1);
  });

  test('descarta los números que no sirven', () => {
    const r = interpretarProgreso(
      JSON.stringify({ version: 1, diapositivas: { bien: 2, cero: 0, negativo: -1, decimal: 2.5, texto: '3', nulo: null } }),
    );
    assert.equal(r.resultado, 'parcial');
    assert.equal(r.descartados, 5);
    assert.deepEqual(r.documento.diapositivas, { bien: 2 });
  });

  test('un campo con forma equivocada se descarta entero', () => {
    const r = interpretarProgreso('{"version":1,"diapositivas":[1,2]}');
    assert.deepEqual([r.resultado, r.descartados, r.documento.diapositivas], ['parcial', 1, {}]);
  });
});

describe('leer y guardar con fallas', () => {
  test('guarda y se recupera con otra instancia (como al recargar)', () => {
    const a = almacen();
    assert.equal(aprobarE0(crearProgreso(a)).aviso, null);
    assert.equal(crearProgreso(a).leer().documento.etapas.e0?.pruebaDeEtapa, 'aprobada');
  });

  test('almacenamiento inaccesible: sigue funcionando y avisa', () => {
    const progreso = crearProgreso(null);
    assert.equal(progreso.leer().aviso?.tipo, 'bloqueado');
    const r = aprobarE0(progreso);
    assert.equal(r.aviso?.tipo, 'bloqueado');
    assert.equal(progreso.leer().documento.etapas.e0?.pruebaDeEtapa, 'aprobada', 'el cambio se ve en la página');
  });

  test('acceder a localStorage lanza un error', () => {
    const ventana = {
      get localStorage(): Almacen {
        throw new Error('SecurityError');
      },
    };
    assert.equal(almacenDelNavegador(ventana), null);
  });

  test('leer lanza un error', () => {
    const progreso = crearProgreso(almacen(null, { leer: true }));
    assert.equal(progreso.leer().aviso?.tipo, 'bloqueado');
    assert.equal(aprobarE0(progreso).aviso?.tipo, 'no-guardado');
  });

  test('almacenamiento lleno: avisa y conserva el cambio en memoria', () => {
    const progreso = crearProgreso(almacen(null, { escribir: true }));
    assert.equal(aprobarE0(progreso).aviso?.tipo, 'no-guardado');
    assert.equal(progreso.leer().documento.etapas.e0?.pruebaDeEtapa, 'aprobada');
  });

  test('JSON roto: avisa y no se toca hasta que haya un cambio', () => {
    const a = almacen('{roto');
    assert.equal(crearProgreso(a).leer().aviso?.tipo, 'ilegible');
    assert.equal(a.datos.get(CLAVE_DE_PROGRESO), '{roto');
  });

  test('antes de escribir encima de algo ilegible se guarda una copia', () => {
    const a = almacen('{roto');
    assert.equal(aprobarE0(crearProgreso(a, () => 123)).aviso, null);
    assert.equal(a.datos.get(`${CLAVE_DE_PROGRESO}.respaldo.123`), '{roto');
    assert.equal(interpretarProgreso(a.datos.get(CLAVE_DE_PROGRESO)!).resultado, 'correcto');
  });

  test('si la copia no se puede guardar, el original queda intacto', () => {
    const a = almacen('{roto', { escribir: true });
    assert.equal(aprobarE0(crearProgreso(a)).aviso?.tipo, 'no-guardado');
    assert.equal(a.datos.get(CLAVE_DE_PROGRESO), '{roto');
  });

  test('un documento correcto no genera copias', () => {
    const a = almacen(JSON.stringify(valido));
    aprobarE0(crearProgreso(a));
    assert.equal(a.datos.size, 1);
  });

  test('cada aviso tiene un texto en español', () => {
    assert.match(textoDeAviso({ tipo: 'parcial', descartados: 2 }), /registros ignorados: 2/);
    for (const tipo of ['bloqueado', 'no-guardado', 'ilegible'] as const) {
      assert.ok(textoDeAviso({ tipo }).length > 20);
    }
  });
});
