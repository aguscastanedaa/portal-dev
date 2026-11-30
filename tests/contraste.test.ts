import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { contraste, leerColores } from '../scripts/contraste/contraste.ts';

describe('contraste WCAG', () => {
  test('negro sobre blanco es 21 : 1 y no depende del orden', () => {
    assert.equal(contraste('#000000', '#ffffff'), 21);
    assert.equal(contraste('#ffffff', '#000000'), 21);
  });

  test('un color consigo mismo es 1 : 1', () => {
    assert.equal(contraste('#0b5c5c', '#0b5c5c'), 1);
  });

  test('valor de referencia: #767676 sobre blanco apenas supera 4,5', () => {
    const razon = contraste('#767676', '#ffffff');
    assert.ok(razon > 4.5 && razon < 4.6, String(razon));
  });

  test('lee las variables de color', () => {
    const colores = leerColores(':root { --a: #FFFFFF; --alto: 44px; --b-c:#000000; }');
    assert.deepEqual([...colores], [['a', '#FFFFFF'], ['b-c', '#000000']]);
  });

  test('rechaza un color que no entiende', () => {
    assert.throws(() => contraste('red', '#ffffff'), /Color no reconocido/);
  });
});
