import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { registrarIntento } from '../src/lib/progreso/acciones.ts';
import { crearProgreso, type Almacen } from '../src/lib/progreso/almacenamiento.ts';
import { CLAVE_DE_COPIA, CLAVE_DE_PROGRESO, documentoVacio, type DocumentoDeProgreso } from '../src/lib/progreso/tipos.ts';

const completo: DocumentoDeProgreso = {
  version: 1,
  subtemas: { s1: { estado: 'completado', fecha: '2026-12-14' } },
  cuestionarios: { u1: [{ fecha: '2026-12-16', aciertos: 8, total: 10, semilla: 7, falladas: ['q2', 'q9'] }] },
  etapas: { e0: { pruebaDeEtapa: 'aprobada', fecha: '2026-12-18' } },
  diapositivas: { s2: 4 },
};

const intento = (aciertos: number, total: number) => ({
  fecha: '2026-12-01',
  aciertos,
  total,
  semilla: 1,
  falladas: Array.from({ length: total - aciertos }, (_, i) => `q${i}`),
});

/** Almacén en memoria donde se puede rechazar la escritura de ciertas claves. */
function almacenConLimites(inicial: Record<string, string> = {}) {
  const datos = new Map<string, string>(Object.entries(inicial));
  const estado = { rechazar: new Set<string>(), escrituras: [] as string[] };
  const objeto: Almacen = {
    getItem: (clave) => datos.get(clave) ?? null,
    setItem(clave, valor) {
      if (estado.rechazar.has(clave)) throw new Error('QuotaExceededError');
      estado.escrituras.push(clave);
      datos.set(clave, valor);
    },
  };
  return { ...objeto, datos, estado };
}

const AHORA = new Date(2026, 11, 5, 12).getTime();

describe('copia antes de importar', () => {
  test('importar guarda la copia del progreso anterior sano, con fecha y versión, y luego reemplaza', () => {
    const a = almacenConLimites({ [CLAVE_DE_PROGRESO]: JSON.stringify(completo) });
    const progreso = crearProgreso(a, () => AHORA);
    const nuevo = registrarIntento(documentoVacio(), 'u1', intento(1, 3));
    assert.equal(progreso.importar(nuevo), 'ok');
    assert.deepEqual(JSON.parse(a.datos.get(CLAVE_DE_COPIA)!), { version: 1, fecha: '2026-12-05', documento: completo });
    assert.deepEqual(progreso.leer().documento, nuevo);
    // La copia se escribe antes que el progreso: si lo segundo fallara, la copia ya existe.
    assert.deepEqual(a.estado.escrituras, [CLAVE_DE_COPIA, CLAVE_DE_PROGRESO]);
  });

  test('hay una sola copia: la segunda importación reemplaza a la primera', () => {
    const a = almacenConLimites({ [CLAVE_DE_PROGRESO]: JSON.stringify(completo) });
    const progreso = crearProgreso(a, () => AHORA);
    const otro = registrarIntento(documentoVacio(), 'u1', intento(2, 3));
    progreso.importar(otro);
    progreso.importar(documentoVacio());
    const copia = progreso.copia();
    assert.equal(copia.tipo, 'sana');
    assert.deepEqual(copia.tipo === 'sana' && copia.documento, otro);
    assert.deepEqual([...a.datos.keys()].sort(), [CLAVE_DE_COPIA, CLAVE_DE_PROGRESO].sort());
  });

  test('sin progreso guardado, o con uno vacío, no se pisa una copia útil con nada', () => {
    for (const previo of [undefined, JSON.stringify(documentoVacio())]) {
      const copiaVieja = JSON.stringify({ version: 1, fecha: '2026-11-01', documento: completo });
      const a = almacenConLimites({ [CLAVE_DE_COPIA]: copiaVieja, ...(previo ? { [CLAVE_DE_PROGRESO]: previo } : {}) });
      const progreso = crearProgreso(a, () => AHORA);
      assert.equal(progreso.importar(completo), 'ok');
      assert.equal(a.datos.get(CLAVE_DE_COPIA), copiaVieja);
    }
  });

  test('si lo guardado está dañado no es una copia restaurable: va al respaldo de siempre', () => {
    const a = almacenConLimites({ [CLAVE_DE_PROGRESO]: '{roto' });
    const progreso = crearProgreso(a, () => 99);
    assert.equal(progreso.importar(completo), 'ok');
    assert.equal(a.datos.has(CLAVE_DE_COPIA), false);
    assert.equal(a.datos.get(`${CLAVE_DE_PROGRESO}.respaldo.99`), '{roto');
  });

  test('sin lugar para la copia: no cambia nada y avisa; con confirmación sigue sin copia', () => {
    const a = almacenConLimites({ [CLAVE_DE_PROGRESO]: JSON.stringify(completo) });
    a.estado.rechazar.add(CLAVE_DE_COPIA);
    const progreso = crearProgreso(a, () => AHORA);
    assert.equal(progreso.importar(documentoVacio()), 'sin-lugar-para-copia');
    assert.deepEqual(progreso.leer(), { documento: completo, aviso: null });
    assert.equal(a.estado.escrituras.length, 0, 'no se escribió nada');
    assert.equal(progreso.importar(documentoVacio(), { sinCopia: true }), 'ok');
    assert.deepEqual(progreso.leer().documento, documentoVacio());
    assert.equal(a.datos.has(CLAVE_DE_COPIA), false);
  });

  test('sin lugar para la copia nueva: la copia que ya había no se toca', () => {
    const vieja = JSON.stringify({ version: 1, fecha: '2026-11-01', documento: completo });
    const a = almacenConLimites({ [CLAVE_DE_PROGRESO]: JSON.stringify(completo), [CLAVE_DE_COPIA]: vieja });
    a.estado.rechazar.add(CLAVE_DE_COPIA);
    const progreso = crearProgreso(a, () => AHORA);
    assert.equal(progreso.importar(documentoVacio()), 'sin-lugar-para-copia');
    assert.equal(a.datos.get(CLAVE_DE_COPIA), vieja);
  });

  test('con la copia hecha pero sin lugar para el progreso nuevo: "no-guardado" y lo anterior sigue', () => {
    const a = almacenConLimites({ [CLAVE_DE_PROGRESO]: JSON.stringify(completo) });
    a.estado.rechazar.add(CLAVE_DE_PROGRESO);
    const progreso = crearProgreso(a, () => AHORA);
    assert.equal(progreso.importar(documentoVacio()), 'no-guardado');
    assert.deepEqual(progreso.leer().documento, completo);
  });

  test('almacenamiento bloqueado', () => {
    const progreso = crearProgreso(null);
    assert.equal(progreso.importar(completo), 'no-guardado');
    assert.deepEqual(progreso.copia(), { tipo: 'ninguna' });
    assert.equal(progreso.restaurarCopia(), 'sin-copia');
  });

  test('la copia guarda la fecha local de ese momento', () => {
    const a = almacenConLimites({ [CLAVE_DE_PROGRESO]: JSON.stringify(completo) });
    crearProgreso(a, () => new Date(2027, 0, 9, 23, 59).getTime()).importar(documentoVacio());
    const copia = crearProgreso(a).copia();
    assert.equal(copia.tipo === 'sana' && copia.fecha, '2027-01-09');
  });
});

describe('restaurar la copia', () => {
  const conCopia = () =>
    almacenConLimites({
      [CLAVE_DE_PROGRESO]: JSON.stringify(documentoVacio()),
      [CLAVE_DE_COPIA]: JSON.stringify({ version: 1, fecha: '2026-12-05', documento: completo }),
    });

  test('reemplaza el progreso y conserva la copia', () => {
    const progreso = crearProgreso(conCopia());
    assert.equal(progreso.restaurarCopia(), 'ok');
    assert.deepEqual(progreso.leer(), { documento: completo, aviso: null });
    assert.equal(progreso.copia().tipo, 'sana');
    assert.equal(progreso.restaurarCopia(), 'ok', 'se puede restaurar de nuevo');
  });

  test('sin copia', () => {
    const progreso = crearProgreso(almacenConLimites());
    assert.deepEqual(progreso.copia(), { tipo: 'ninguna' });
    assert.equal(progreso.restaurarCopia(), 'sin-copia');
  });

  test('una copia dañada o de otra versión no se restaura y no cambia nada', () => {
    const malas = [
      '{roto',
      'null',
      JSON.stringify({ version: 2, fecha: '2026-12-05', documento: completo }),
      JSON.stringify({ version: 1, fecha: 'ayer', documento: completo }),
      JSON.stringify({ version: 1, fecha: '2026-12-05', documento: { version: 9 } }),
      JSON.stringify({ version: 1, fecha: '2026-12-05', documento: { version: 1, subtemas: { s1: { estado: 'raro' } } } }),
    ];
    for (const copia of malas) {
      const a = almacenConLimites({ [CLAVE_DE_PROGRESO]: JSON.stringify(documentoVacio()), [CLAVE_DE_COPIA]: copia });
      const progreso = crearProgreso(a);
      assert.equal(progreso.copia().tipo, 'ilegible', copia);
      assert.equal(progreso.restaurarCopia(), 'copia-ilegible', copia);
      assert.deepEqual(progreso.leer().documento, documentoVacio(), copia);
      assert.equal(a.datos.get(CLAVE_DE_COPIA), copia, 'la copia dañada no se borra ni se toca');
    }
  });

  test('almacenamiento lleno al restaurar: "no-guardado" y no cambia nada', () => {
    const a = conCopia();
    a.estado.rechazar.add(CLAVE_DE_PROGRESO);
    const progreso = crearProgreso(a);
    assert.equal(progreso.restaurarCopia(), 'no-guardado');
    assert.deepEqual(progreso.leer().documento, documentoVacio());
  });

  test('restaurar sobre un progreso dañado lo guarda aparte antes de pisarlo', () => {
    const a = almacenConLimites({
      [CLAVE_DE_PROGRESO]: '{roto',
      [CLAVE_DE_COPIA]: JSON.stringify({ version: 1, fecha: '2026-12-05', documento: completo }),
    });
    assert.equal(crearProgreso(a, () => 7).restaurarCopia(), 'ok');
    assert.equal(a.datos.get(`${CLAVE_DE_PROGRESO}.respaldo.7`), '{roto');
  });
});
