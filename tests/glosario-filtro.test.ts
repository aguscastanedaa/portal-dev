import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { coincide, normalizar, textoDeResultados } from '../src/lib/glosario/filtro.ts';

describe('filtro del glosario', () => {
  test('normaliza tildes, mayúsculas y espacios', () => {
    assert.equal(normalizar('  Interfaz   GRÁFICA '), 'interfaz grafica');
    assert.equal(normalizar('Ñandú'), 'nandu');
  });

  test('coincide sin importar tildes ni mayúsculas', () => {
    assert.ok(coincide('interfaz gráfica', 'GRAFICA'));
    assert.ok(coincide('interfaz gráfica', 'grá'));
    assert.ok(!coincide('interfaz gráfica', 'terminal'));
  });

  test('todas las palabras deben estar, en cualquier orden', () => {
    assert.ok(coincide('Una orden escrita con palabras', 'palabras orden'));
    assert.ok(!coincide('Una orden escrita', 'orden botón'));
  });

  test('una consulta vacía o de espacios coincide con todo', () => {
    assert.ok(coincide('algo', ''));
    assert.ok(coincide('algo', '   '));
  });

  test('los símbolos de la consulta se buscan como texto, no como patrón', () => {
    assert.ok(coincide('el comando ls -l (largo)', '(largo)'));
    assert.ok(!coincide('el comando ls', '.*'));
  });

  test('textos de resultados', () => {
    assert.equal(textoDeResultados(23, 23, ''), '23 términos.');
    assert.equal(textoDeResultados(1, 1, ''), '1 término.');
    assert.equal(textoDeResultados(0, 23, 'xyz'), 'Ningún término coincide con la búsqueda.');
    assert.equal(textoDeResultados(1, 23, 'ubuntu'), '1 término coincide, de 23.');
    assert.equal(textoDeResultados(4, 23, 'a'), '4 términos coinciden, de 23.');
  });
});
