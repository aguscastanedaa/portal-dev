import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { buscarCiclos } from '../scripts/validador/reglas.ts';
import {
  datosValidos,
  editarMetadatos,
  editarYaml,
  esperarError,
  reemplazar,
  RUTA,
  soloErroresDe,
  validar,
} from './ayudas.ts';

describe('R1: ids únicos y con la convención', () => {
  test('recurso repetido', () => {
    const d = datosValidos();
    editarYaml(d, RUTA.recursos, (lista) => lista.push({ ...lista[0] }));
    const r = validar(d);
    esperarError(r, 'R1', /Id de recurso repetido/, 'recurso-de-prueba');
    soloErroresDe(r, 'R1');
  });

  test('término repetido', () => {
    const d = datosValidos();
    editarYaml(d, RUTA.glosario, (lista) => lista.push({ ...lista[0] }));
    esperarError(validar(d), 'R1', /Id de término repetido/, 'termino-alfa');
  });

  test('subtema repetido en otra carpeta', () => {
    const d = datosValidos();
    d.set('unidades/e0-demo/subtemas/e0-demo-tres/subtema.md', d.get(RUTA.subtemaUno)!);
    esperarError(validar(d), 'R1', /Id de subtema repetido/, 'e0-demo-uno');
  });

  test('id de pregunta repetido', () => {
    const d = datosValidos();
    editarYaml(d, RUTA.cuestionario, (q) => (q.preguntas[1].id = 'q1'));
    esperarError(validar(d), 'R1', /Id de pregunta repetido/, 'q1');
  });

  test('id con mayúsculas, tildes o espacios', () => {
    for (const malo of ['Termino-Gamma', 'término-gamma', 'termino gamma']) {
      const d = datosValidos();
      editarYaml(d, RUTA.glosario, (lista) => lista.push({ ...lista[0], id: malo }));
      const r = validar(d);
      esperarError(r, 'R1', /minúsculas sin tildes/, malo);
      soloErroresDe(r, 'R1');
    }
  });

  test('id de etapa que no es "e" más número', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.e1, (m) => (m.id = 'etapa-uno'));
    esperarError(validar(d), 'R1', /"e" más un número/, 'etapa-uno');
  });

  test('archivo de etapa con otro nombre', () => {
    const d = datosValidos();
    d.set('etapas/uno.md', d.get(RUTA.e1)!);
    d.delete(RUTA.e1);
    esperarError(validar(d), 'R1', /se tiene que llamar "e1\.md"/, 'e1');
  });

  test('unidad cuyo id no empieza con su etapa', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.futura, (m) => (m.etapa = 'e0'));
    const r = validar(d);
    esperarError(r, 'R1', /debe ser "e0-<nombre>"/, 'e1-futura');
    soloErroresDe(r, 'R1');
  });

  test('subtema cuya carpeta no coincide con el id', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.subtemaDos, (m) => (m.id = 'e0-demo-otro'));
    esperarError(validar(d), 'R1', /debe llamarse igual que el id/, 'e0-demo-otro');
  });
});

describe('R2: toda referencia existe', () => {
  const casos: [string, (d: Map<string, string>) => void, RegExp][] = [
    ['requisito de etapa', (d) => editarMetadatos(d, RUTA.e1, (m) => (m.requiere = ['e9'])), /Requiere la etapa "e9"/],
    ['etapa de una unidad', (d) => editarMetadatos(d, RUTA.futura, (m) => (m.etapa = 'e7')), /etapa "e7", que no existe/],
    ['término de una unidad', (d) => editarMetadatos(d, RUTA.unidad, (m) => m.terminos.push('nada')), /término "nada"/],
    ['requisito de subtema', (d) => editarMetadatos(d, RUTA.subtemaDos, (m) => (m.requiere = ['e0-demo-nada'])), /subtema "e0-demo-nada"/],
    ['término de un subtema', (d) => editarMetadatos(d, RUTA.subtemaUno, (m) => m.terminos.push('nada')), /término "nada"/],
    ['recurso de una referencia', (d) => editarMetadatos(d, RUTA.subtemaDos, (m) => (m.referencias[0].recurso = 'libro-fantasma')), /recurso "libro-fantasma"/],
    ['unidad de un subtema', (d) => editarMetadatos(d, RUTA.subtemaUno, (m) => (m.unidad = 'e0-otra')), /unidad "e0-otra"/],
    ['etapa de un recurso', (d) => editarYaml(d, RUTA.recursos, (l) => (l[0].etapas = ['e8'])), /etapa "e8"/],
    ['"vease" del glosario', (d) => editarYaml(d, RUTA.glosario, (l) => (l[0].vease = ['nada'])), /"vease" figura el término "nada"/],
    ['fuente del glosario', (d) => editarYaml(d, RUTA.glosario, (l) => (l[0].fuentes = ['nada'])), /fuente el recurso "nada"/],
    ['unidad del cuestionario', (d) => editarYaml(d, RUTA.cuestionario, (q) => (q.unidad = 'e0-nada')), /unidad "e0-nada"/],
    ['subtema de una pregunta', (d) => editarYaml(d, RUTA.cuestionario, (q) => (q.preguntas[0].subtema = 'e0-demo-nada')), /subtema "e0-demo-nada", que no existe/],
    ['{{t:}} en una consigna', (d) => editarMetadatos(d, RUTA.subtemaUno, (m) => (m.consignas[0].enunciado = 'Explicá {{t:nada}}')), /usa el término "nada"/],
    ['{{t:}} en una presentación', (d) => reemplazar(d, RUTA.presentacionUno, 'Fin del dato', 'Fin {{t:nada}} del dato'), /Usa el término "nada"/],
    ['{{ref:}} fuera de las referencias', (d) => reemplazar(d, RUTA.presentacionUno, '{{ref:recurso-de-prueba}}', '{{ref:otro-recurso}}'), /\{\{ref:otro-recurso\}\}/],
  ];

  for (const [nombre, romper, mensaje] of casos) {
    test(nombre, () => {
      const d = datosValidos();
      romper(d);
      esperarError(validar(d), 'R2', mensaje);
    });
  }

  test('pregunta de un subtema de otra unidad', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.futura, () => {});
    d.set(
      'unidades/e1-futura/cuestionario.yaml',
      d.get(RUTA.cuestionario)!.replace('unidad: e0-demo', 'unidad: e1-futura'),
    );
    esperarError(validar(d), 'R2', /es de otra unidad/);
  });
});

describe('R3: prerrequisitos sin ciclos', () => {
  test('ciclo entre etapas', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.e0, (m) => (m.requiere = ['e1']));
    const r = validar(d);
    esperarError(r, 'R3', /e0 -> e1 -> e0/);
    soloErroresDe(r, 'R3');
  });

  test('ciclo entre subtemas', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.subtemaUno, (m) => (m.requiere = ['e0-demo-dos']));
    const r = validar(d);
    esperarError(r, 'R3', /ciclo/);
    soloErroresDe(r, 'R3');
  });

  test('un subtema que se requiere a sí mismo', () => {
    const d = datosValidos();
    editarMetadatos(d, RUTA.subtemaUno, (m) => (m.requiere = ['e0-demo-uno']));
    esperarError(validar(d), 'R3', /e0-demo-uno -> e0-demo-uno/);
  });

  test('un grafo con rombo no es un ciclo', () => {
    const grafo = new Map([['a', ['b', 'c']], ['b', ['d']], ['c', ['d']], ['d', []]]);
    assert.deepEqual(buscarCiclos(grafo), []);
  });

  test('encuentra un ciclo largo', () => {
    const grafo = new Map([['a', ['b']], ['b', ['c']], ['c', ['a']]]);
    assert.deepEqual(buscarCiclos(grafo), [['a', 'b', 'c']]);
  });
});
