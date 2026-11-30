import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import {
  analizarPresentacion,
  estimarMinutos,
  extraerMarcas,
} from '../src/lib/contenido/presentacion.ts';
import {
  datosValidos,
  editarMetadatos,
  esperarAviso,
  esperarError,
  reemplazar,
  RUTA,
  sinErrores,
  validar,
} from './ayudas.ts';

describe('errores de forma y de formato', () => {
  test('YAML roto: indica la línea', () => {
    const d = datosValidos();
    reemplazar(d, RUTA.e0, 'titulo: Etapa de prueba e0', 'titulo: "sin cerrar');
    const e = esperarError(validar(d), 'formato', /El YAML no se puede leer \(línea \d+/);
    assert.equal(e.archivo, 'content/etapas/e0.md');
  });

  test('sin bloque de metadatos', () => {
    const d = datosValidos();
    d.set(RUTA.e0, 'Solo texto.\n');
    esperarError(validar(d), 'formato', /Falta el bloque de metadatos/, 'e0');
  });

  test('campo mal escrito', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.subtemaUno, (m) => (m.prerequisitos = []));
    esperarError(validar(d), 'esquema', /Campo no reconocido: "prerequisitos"/, 'e0-demo-uno');
  });

  test('valor fuera de la lista admitida', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.e0, (m) => (m.profundidad = 'P/F'));
    esperarError(validar(d), 'esquema', /valores admitidos son: P, F, C/, 'e0');
  });

  test('horasEstimadas admite null pero es obligatorio', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.e0, (m) => delete m.horasEstimadas);
    esperarError(validar(d), 'esquema', /Falta el campo obligatorio "horasEstimadas"/, 'e0');
  });

  test('valor de "contenido" desconocido', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.futura, (m) => (m.contenido = 'pronto'));
    esperarError(validar(d), 'esquema', /planificada, parcial, escrita/, 'e1-futura');
  });

  test('unidad escrita sin estadoRevision', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.unidad, (m) => delete m.estadoRevision);
    esperarError(validar(d), 'esquema', /Falta el campo obligatorio "estadoRevision"/, 'e0-demo');
  });

  test('etapa sin objetivo', () => {
    const d = datosValidos();
    reemplazar(d, RUTA.e0, 'DATO DE PRUEBA: objetivo de la etapa e0.', '');
    esperarError(validar(d), 'esquema', /Falta el objetivo/, 'e0');
  });

  for (const marca of ['{{t: termino-alfa}}', '{{T:termino-alfa}}', '{{t:}}', '{{t:termino-alfa}', '{{ref:Con Espacio}}']) {
    test(`marca mal escrita: ${marca}`, () => {
      const d = datosValidos();
      reemplazar(d, RUTA.presentacionUno, 'Fin del dato', `Fin ${marca} del dato`);
      esperarError(validar(d), 'formato', /Marca mal escrita/);
    });
  }

  test('bloque de código sin cerrar', () => {
    const d = datosValidos();
    reemplazar(d, RUTA.presentacionUno, 'Fin del dato de prueba.', '```bash\necho');
    esperarError(validar(d), 'formato', /no se cierra/);
  });

  test('presentación que empieza con "---"', () => {
    const d = datosValidos();
    d.set(RUTA.presentacionUno, `---\n${d.get(RUTA.presentacionUno)}`);
    esperarError(validar(d), 'formato', /no puede empezar con "---"/);
  });

  test('carpeta de unidad sin unidad.md', () => {
    const d = datosValidos();
    d.delete(RUTA.unidad);
    esperarError(validar(d), 'formato', /falta este/, 'e0-demo');
  });

  test('carpeta de subtema sin subtema.md', () => {
    const d = datosValidos();
    d.delete(RUTA.subtemaUno);
    esperarError(validar(d), 'formato', /falta este/, 'e0-demo-uno');
  });

  test('falta recursos.yaml', () => {
    const d = datosValidos();
    d.delete(RUTA.recursos);
    esperarError(validar(d), 'formato', /Falta el archivo/);
  });

  test('carpeta de contenido vacía', () => {
    esperarError(validar(new Map()), 'formato', /No se encontró ninguna etapa/);
  });

  test('archivo con nombre no reconocido: aviso', () => {
    const d = datosValidos().set('unidades/e0-demo/cuestionario.yml', 'x: 1\n');
    const r = validar(d);
    sinErrores(r);
    esperarAviso(r, 'formato', /Archivo no reconocido/);
  });
});

describe('análisis de presentaciones', () => {
  test('separa diapositivas y explicación ampliada', () => {
    const { diapositivas } = analizarPresentacion('# Uno\n\n---\n\n## Dos\n\nNote: línea 1\nlínea 2\n');
    assert.equal(diapositivas.length, 2);
    assert.deepEqual(diapositivas[0], { visible: '# Uno', nota: null, linea: 1 });
    assert.equal(diapositivas[1]!.visible, '## Dos');
    assert.equal(diapositivas[1]!.nota, 'línea 1\nlínea 2');
  });

  test('"---" y "Note:" dentro de código no cortan, con ``` y con ~~~', () => {
    for (const cerca of ['```', '~~~', '````']) {
      const { diapositivas } = analizarPresentacion(`${cerca}\n---\nNote: x\n${cerca}\n`);
      assert.equal(diapositivas.length, 1, cerca);
      assert.equal(diapositivas[0]!.nota, null);
    }
  });

  test('un separador final deja una diapositiva vacía que no se cuenta', () => {
    const r = analizarPresentacion('# Uno\n\n---\n');
    assert.equal(r.diapositivas.length, 1);
    assert.equal(r.lineasVacias.length, 1);
  });

  test('extrae marcas sin repetir', () => {
    const marcas = extraerMarcas('{{t:a}} {{t:a}} {{ref:b}} `{{t:c}}`');
    assert.deepEqual(marcas, { terminos: ['a'], referencias: ['b'], malformadas: [] });
  });

  test('las llaves dobles de JSX no son marcas', () => {
    assert.deepEqual(extraerMarcas('<div style={{ top: 1 }} />').malformadas, []);
  });

  test('estimación: 0,5 min por diapositiva más 130 palabras por minuto', () => {
    const palabras = Array(130).fill('a').join(' ');
    assert.equal(estimarMinutos([{ visible: palabras, nota: palabras, linea: 1 }]), 2.5);
  });
});
