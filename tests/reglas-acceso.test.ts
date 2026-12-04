/** ADR 009: campo `acceso` y regla C15 (obligatorias gratuitas). El campo `costo` ya no existe. */
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import {
  datosValidos,
  editarMetadatos,
  editarYaml,
  esperarError,
  RUTA,
  sinProblemas,
  soloErroresDe,
  validar,
} from './ayudas.ts';

/* eslint-disable @typescript-eslint/no-explicit-any */

function conAcceso(acceso: string) {
  const d = datosValidos();
  editarYaml(d, RUTA.recursos, (l) => Object.assign(l[0], { acceso }));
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
    editarYaml(d, RUTA.recursos, (l) => l.push({ ...l[0], id: 'sin-citar', acceso: 'pago' }));
    sinProblemas(validar(d));
  });
});

describe('el campo costo se eliminó (M6, parte A5)', () => {
  test('un recurso que todavía lo trae es un error de campo no reconocido', () => {
    const d = datosValidos();
    editarYaml(d, RUTA.recursos, (l) => (l[0].costo = 'gratis'));
    esperarError(validar(d), 'esquema', /Campo no reconocido: "costo"/, 'recurso-de-prueba');
  });

  test('los datos válidos y el contenido real no lo traen', () => {
    const d = datosValidos();
    assert.doesNotMatch(d.get(RUTA.recursos)!, /costo/);
    sinProblemas(validar(d));
  });
});
