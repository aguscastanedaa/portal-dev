import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { TIPOS_DE_RECURSO } from '../src/lib/contenido/esquemas.ts';
import {
  dividirEnlaces,
  FILTRO_DE_TIPO,
  FILTROS,
  NOMBRE_DE_TIPO,
  usosDeRecursos,
} from '../src/lib/sitio/bibliografia.ts';

describe('filtros de Bibliografía', () => {
  test('todo tipo del esquema tiene nombre y un filtro que existe', () => {
    const filtros = FILTROS.map((f) => f.id as string);
    for (const tipo of TIPOS_DE_RECURSO) {
      assert.ok(filtros.includes(FILTRO_DE_TIPO[tipo]), tipo);
      assert.ok(NOMBRE_DE_TIPO[tipo], tipo);
    }
  });

  test('el mapa completo, con rfc y repositorio en Documentación', () => {
    assert.deepEqual(FILTRO_DE_TIPO, {
      libro: 'libros',
      curso: 'cursos',
      documentacion: 'documentacion',
      rfc: 'documentacion',
      repositorio: 'documentacion',
      video: 'videos',
    });
  });
});

describe('"Usado en"', () => {
  const unidades = [{ id: 'e0-a', titulo: 'Unidad A', etapa: 'e0', contenido: 'parcial' }];

  test('junta los subtemas de cada recurso, una vez cada uno, con su enlace', () => {
    const usos = usosDeRecursos(
      [
        { id: 'e0-a-uno', titulo: 'Uno', unidad: 'e0-a', referencias: [{ recurso: 'libro' }, { recurso: 'libro' }] },
        { id: 'e0-a-dos', titulo: 'Dos', unidad: 'e0-a', referencias: [{ recurso: 'libro' }, { recurso: 'curso' }] },
      ],
      unidades,
    );
    assert.deepEqual(usos.get('libro'), [
      { subtema: 'Uno', unidad: 'Unidad A', etapa: 'e0', ruta: '/unidades/e0-a/e0-a-uno', partes: ['Recurso completo', 'Recurso completo'] },
      { subtema: 'Dos', unidad: 'Unidad A', etapa: 'e0', ruta: '/unidades/e0-a/e0-a-dos', partes: ['Recurso completo'] },
    ]);
    assert.equal(usos.get('curso')?.length, 1);
    assert.equal(usos.get('nadie'), undefined);
  });

  test('cada uso trae las partes que cita ese subtema', () => {
    const usos = usosDeRecursos(
      [
        {
          id: 'e0-a-uno',
          titulo: 'Uno',
          unidad: 'e0-a',
          referencias: [
            { recurso: 'libro', parteTipo: 'capitulo', parte: 'Capítulo 2' },
            { recurso: 'libro', parteTipo: 'seccion', parte: 'Sección 3.1' },
            { recurso: 'curso', parteTipo: 'completo' },
          ],
        },
      ],
      unidades,
    );
    assert.deepEqual(usos.get('libro')![0]!.partes, ['Capítulo 2', 'Sección 3.1']);
    assert.deepEqual(usos.get('curso')![0]!.partes, ['Recurso completo']);
  });

  test('un subtema de una unidad planificada figura sin enlace', () => {
    const usos = usosDeRecursos(
      [{ id: 'e1-p-x', titulo: 'X', unidad: 'e1-p', referencias: [{ recurso: 'libro' }] }],
      [{ id: 'e1-p', titulo: 'P', etapa: 'e1', contenido: 'planificada' }],
    );
    assert.equal(usos.get('libro')![0]!.ruta, null);
  });

  test('ordena por unidad, aunque los subtemas lleguen mezclados', () => {
    const de = (titulo: string, unidad: string) => ({
      id: titulo,
      titulo,
      unidad,
      referencias: [{ recurso: 'libro' }],
    });
    const usos = usosDeRecursos(
      [de('B1', 'e1-b'), de('A1', 'e0-a'), de('B2', 'e1-b'), de('A2', 'e0-a')],
      [...unidades, { id: 'e1-b', titulo: 'Unidad B', etapa: 'e1', contenido: 'escrita' }],
    );
    assert.deepEqual(usos.get('libro')!.map((u) => u.subtema), ['A1', 'A2', 'B1', 'B2']);
  });
});

describe('enlaces dentro de las notas', () => {
  test('separa las direcciones sin la puntuación final', () => {
    assert.deepEqual(dividirEnlaces('Ver https://example.com/a . Y (https://example.org/b).'), [
      { texto: 'Ver ', enlace: false },
      { texto: 'https://example.com/a', enlace: true },
      { texto: ' . Y (', enlace: false },
      { texto: 'https://example.org/b', enlace: true },
      { texto: ').', enlace: false },
    ]);
  });

  test('un texto sin direcciones queda entero', () => {
    assert.deepEqual(dividirEnlaces('Sin enlaces.'), [{ texto: 'Sin enlaces.', enlace: false }]);
  });

  test('al juntar los tramos vuelve el texto original', () => {
    const original = 'a https://x.test/1, b https://x.test/2';
    assert.equal(dividirEnlaces(original).map((t) => t.texto).join(''), original);
  });
});
