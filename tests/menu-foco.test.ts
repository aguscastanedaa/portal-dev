import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { siguienteEnfocable } from '../src/lib/menu/foco.ts';

describe('foco atrapado del menú', () => {
  const lista = ['cerrar', 'roadmap', 'glosario', 'exportar'];

  test('Tab en el último vuelve al primero', () => {
    assert.equal(siguienteEnfocable(lista, 'exportar', false), 'cerrar');
  });

  test('Mayús+Tab en el primero salta al último', () => {
    assert.equal(siguienteEnfocable(lista, 'cerrar', true), 'exportar');
  });

  test('en el medio, el navegador sigue solo', () => {
    assert.equal(siguienteEnfocable(lista, 'roadmap', false), undefined);
    assert.equal(siguienteEnfocable(lista, 'roadmap', true), undefined);
    assert.equal(siguienteEnfocable(lista, 'cerrar', false), undefined);
    assert.equal(siguienteEnfocable(lista, 'exportar', true), undefined);
  });

  test('si el foco cayó afuera, se lo trae al primero o al último', () => {
    assert.equal(siguienteEnfocable(lista, 'otro', false), 'cerrar');
    assert.equal(siguienteEnfocable(lista, null, true), 'exportar');
  });

  test('con un solo elemento se queda en él', () => {
    assert.equal(siguienteEnfocable(['uno'], 'uno', false), 'uno');
    assert.equal(siguienteEnfocable(['uno'], 'uno', true), 'uno');
  });

  test('sin elementos no hace nada', () => {
    assert.equal(siguienteEnfocable([], null, false), undefined);
  });
});
