import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { datosValidos, editarMetadatos, esperarError, RUTA, sinErrores, validar } from './ayudas.ts';

/** C6 (ADR 012): requisito previo de la prueba de etapa, opcional y en Markdown. */
describe('requisitoPrevioDePrueba', () => {
  test('es opcional: los datos válidos no lo tienen y pasan', () => {
    const d = datosValidos();
    assert.ok(!d.get(RUTA.e0)!.includes('requisitoPrevioDePrueba'));
    sinErrores(validar(d));
  });

  test('con texto y una prueba escrita pasa sin errores ni avisos', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.e0, (m) => {
      m.pruebaDeEtapa = '### Mini proyecto\n\nHacé algo.';
      m.requisitoPrevioDePrueba = 'Tener una cuenta de `git`.';
    });
    const r = validar(d);
    sinErrores(r);
    assert.equal(r.problemas.length, 0, JSON.stringify(r.problemas));
  });

  test('vacío es un error de esquema', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.e0, (m) => (m.requisitoPrevioDePrueba = '   '));
    esperarError(validar(d), 'esquema', /requisitoPrevioDePrueba/, 'e0');
  });

  test('un término que no existe, dentro del requisito, es un error', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.e0, (m) => (m.requisitoPrevioDePrueba = 'Usá {{t:no-existe}}.'));
    esperarError(validar(d), 'R2', /no-existe/, 'e0');
  });

  test('un nombre mal escrito en la etapa sigue siendo un error (strictObject)', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.e0, (m) => (m.requisitoPrevio = 'x'));
    esperarError(validar(d), 'esquema', /Campo no reconocido: "requisitoPrevio"/, 'e0');
  });
});
