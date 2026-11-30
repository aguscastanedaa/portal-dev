import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { leerCarpeta } from '../scripts/validador/leer-carpeta.ts';
import { validarArchivos } from '../scripts/validador/validar.ts';
import { datosValidos, HOY, sinErrores, sinProblemas, validar } from './ayudas.ts';

test('los datos de prueba válidos pasan sin errores ni avisos', () => {
  const resultado = validar(datosValidos());
  sinProblemas(resultado);
  // Si no se cargaran, "sin problemas" no demostraría nada.
  assert.equal(resultado.contenido.subtemas.length, 2);
  assert.equal(resultado.contenido.presentaciones.length, 2);
  assert.equal(resultado.contenido.cuestionarios[0]?.datos.preguntas.length, 8);
});

test('los datos válidos también pasan con finales de línea CRLF', () => {
  const conCrlf = new Map([...datosValidos()].map(([ruta, texto]) => [ruta, texto.replace(/\r?\n/g, '\r\n')]));
  sinProblemas(validar(conCrlf));
});

test('el contenido real del repositorio no tiene errores', async () => {
  const archivos = await leerCarpeta(fileURLToPath(new URL('../content', import.meta.url)));
  const resultado = validarArchivos(archivos, { hoy: HOY });
  sinErrores(resultado);
  assert.ok(resultado.contenido.etapas.length > 0);
  assert.ok(resultado.contenido.recursos.length > 0);
});
