/** ADR 009: campo `acceso`, regla C15 (obligatorias gratuitas) y coherencia con `costo`. */
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import {
  datosValidos,
  editarMetadatos,
  editarYaml,
  esperarError,
  RUTA,
  sinErrores,
  sinProblemas,
  soloErroresDe,
  validar,
} from './ayudas.ts';

/* eslint-disable @typescript-eslint/no-explicit-any */

function conAcceso(acceso: string, costo = 'mixto') {
  const d = datosValidos();
  editarYaml(d, RUTA.recursos, (l) => Object.assign(l[0], { acceso, costo }));
  return d;
}

describe('campo acceso', () => {
  test('es obligatorio en cada recurso', () => {
    const d = datosValidos();
    editarYaml(d, RUTA.recursos, (l) => delete l[0].acceso);
    esperarError(validar(d), 'esquema', /Falta el campo obligatorio "acceso"/, 'recurso-de-prueba');
  });

  test('solo admite gratuito, pago y no-verificado', () => {
    const d = conAcceso('gratis');
    esperarError(validar(d), 'esquema', /"acceso" vale "gratis".*gratuito, pago, no-verificado/, 'recurso-de-prueba');
  });

  test('accesoNota es opcional y no puede estar vacía', () => {
    const d = datosValidos();
    editarYaml(d, RUTA.recursos, (l) => (l[0].accesoNota = 'gratis con registro'));
    sinProblemas(validar(d));
    editarYaml(d, RUTA.recursos, (l) => (l[0].accesoNota = '  '));
    esperarError(validar(d), 'esquema', /"accesoNota" no puede estar vacío/);
  });
});

describe('C15: las lecturas obligatorias son gratuitas', () => {
  test('obligatoria a un recurso de pago: error en cada subtema que la cita', () => {
    const r = validar(conAcceso('pago'));
    esperarError(r, 'C15', /es obligatoria y el recurso es de pago/, 'e0-demo-uno');
    esperarError(r, 'C15', /es de pago/, 'e0-demo-dos');
    soloErroresDe(r, 'C15');
  });

  test('obligatoria a un recurso con acceso sin verificar: error', () => {
    const r = validar(conAcceso('no-verificado'));
    esperarError(r, 'C15', /tiene el acceso sin verificar/, 'e0-demo-uno');
    soloErroresDe(r, 'C15');
  });

  test('obligatoria a un recurso gratuito: nada', () => {
    sinProblemas(validar(conAcceso('gratuito')));
  });

  test('opcional a un recurso de pago: es válida', () => {
    const d = conAcceso('pago');
    for (const ruta of [RUTA.subtemaUno, RUTA.subtemaDos]) {
      editarMetadatos(d, ruta, (m) => m.referencias.forEach((x: any) => (x.obligatoria = false)));
    }
    sinProblemas(validar(d));
  });

  test('opcional a un recurso con acceso sin verificar: es válida', () => {
    const d = conAcceso('no-verificado');
    for (const ruta of [RUTA.subtemaUno, RUTA.subtemaDos]) {
      editarMetadatos(d, ruta, (m) => m.referencias.forEach((x: any) => (x.obligatoria = false)));
    }
    sinProblemas(validar(d));
  });

  test('un recurso de pago que nadie cita se admite', () => {
    const d = datosValidos();
    editarYaml(d, RUTA.recursos, (l) => l.push({ ...l[0], id: 'sin-citar', costo: 'pago', acceso: 'pago' }));
    sinProblemas(validar(d));
  });
});

describe('C15: costo y acceso no se contradicen', () => {
  test('costo gratis con acceso pago: error en el recurso', () => {
    const d = datosValidos();
    editarYaml(d, RUTA.recursos, (l) => l.push({ ...l[0], id: 'raro', costo: 'gratis', acceso: 'pago' }));
    esperarError(validar(d), 'C15', /se contradicen/, 'raro');
  });

  test('costo pago con acceso gratuito: error en el recurso', () => {
    const d = datosValidos();
    editarYaml(d, RUTA.recursos, (l) => l.push({ ...l[0], id: 'raro', costo: 'pago', acceso: 'gratuito' }));
    esperarError(validar(d), 'C15', /se contradicen/, 'raro');
  });

  test('costo mixto admite cualquier acceso, y no-verificado no contradice', () => {
    for (const acceso of ['gratuito', 'pago', 'no-verificado']) {
      const d = datosValidos();
      editarYaml(d, RUTA.recursos, (l) => l.push({ ...l[0], id: 'otro', costo: 'mixto', acceso }));
      sinErrores(validar(d));
    }
    const d = datosValidos();
    editarYaml(d, RUTA.recursos, (l) => l.push({ ...l[0], id: 'otro', costo: 'pago', acceso: 'no-verificado' }));
    sinErrores(validar(d));
    assert.ok(true);
  });
});
