import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import {
  esquemaCuestionario,
  esquemaEtapa,
  esquemaPresentacion,
  esquemaRecurso,
  esquemaSubtema,
  esquemaTermino,
  esquemaUnidad,
} from './lib/contenido/esquemas.ts';

/*
 * El contenido vive en content/ (fuera de src/). Las referencias entre
 * colecciones son ids en texto: las comprueba `npm run validate`, que corre
 * antes de cada `npm run build`.
 */

/** El id de la entrada es el nombre de la carpeta que contiene el archivo. */
const idDeCarpeta = ({ entry }: { entry: string }) => entry.split('/').at(-2)!;

/** El id de la entrada es el nombre del archivo, sin extensión. */
const idDeArchivo = ({ entry }: { entry: string }) => entry.replace(/\.md$/, '');

export const collections = {
  etapas: defineCollection({
    loader: glob({ pattern: '*.md', base: './content/etapas', generateId: idDeArchivo }),
    schema: esquemaEtapa,
  }),
  unidades: defineCollection({
    loader: glob({ pattern: '*/unidad.md', base: './content/unidades', generateId: idDeCarpeta }),
    schema: esquemaUnidad,
  }),
  subtemas: defineCollection({
    loader: glob({ pattern: '*/subtemas/*/subtema.md', base: './content/unidades', generateId: idDeCarpeta }),
    schema: esquemaSubtema,
  }),
  presentaciones: defineCollection({
    loader: glob({ pattern: '*/subtemas/*/presentacion.md', base: './content/unidades', generateId: idDeCarpeta }),
    schema: esquemaPresentacion,
  }),
  cuestionarios: defineCollection({
    loader: glob({ pattern: '*/cuestionario.yaml', base: './content/unidades', generateId: idDeCarpeta }),
    schema: esquemaCuestionario,
  }),
  recursos: defineCollection({
    loader: file('content/datos/recursos.yaml'),
    schema: esquemaRecurso,
  }),
  glosario: defineCollection({
    loader: file('content/datos/glosario.yaml'),
    schema: esquemaTermino,
  }),
};
