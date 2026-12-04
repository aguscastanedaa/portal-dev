/** Carga el contenido para las páginas (solo se ejecuta al compilar o en `dev`). */
import { getCollection } from 'astro:content';
import { construirCatalogo } from '../progreso/catalogo.ts';
import { construirIndices } from './plan.ts';

async function cargar() {
  const [etapas, unidades, subtemas] = await Promise.all([
    getCollection('etapas'),
    getCollection('unidades'),
    getCollection('subtemas'),
  ]);
  const porOrden = (a: { data: { orden: number } }, b: { data: { orden: number } }) => a.data.orden - b.data.orden;
  const catalogo = construirCatalogo(
    etapas.map((e) => e.data),
    unidades.map((u) => u.data),
    subtemas.map((s) => s.data),
  );
  return {
    etapas: etapas.sort(porOrden),
    unidades: unidades.sort(porOrden),
    subtemas: subtemas.sort(porOrden),
    catalogo,
    /** Las unidades en el orden del recorrido: etapa y, dentro de ella, unidad. */
    recorrido: catalogo.flatMap((e) => e.unidades.map((u) => unidades.find((x) => x.data.id === u.id)!)),
  };
}

let memoria: ReturnType<typeof cargar> | undefined;

/** En el build se lee una sola vez; en `dev` se relee para ver los cambios. */
export const leerContenido = () => (import.meta.env.PROD ? (memoria ??= cargar()) : cargar());

/** Las preguntas de cada unidad que tiene alguna, por id de unidad. */
export async function leerCuestionarios() {
  const cuestionarios = await getCollection('cuestionarios');
  return new Map(cuestionarios.filter((c) => c.data.preguntas.length > 0).map((c) => [c.id, c.data.preguntas]));
}

/** Lo que además necesitan las páginas de unidad y de subtema. */
export async function leerMaterial() {
  const [presentaciones, recursos, glosario] = await Promise.all([
    getCollection('presentaciones'),
    getCollection('recursos'),
    getCollection('glosario'),
  ]);
  return {
    /** Markdown de cada presentación, por id de subtema. */
    presentaciones: new Map(presentaciones.map((p) => [p.id, p.body ?? ''])),
    recursos: new Map(recursos.map((r) => [r.data.id, r.data])),
    titulosDeRecursos: new Map(recursos.map((r) => [r.data.id, r.data.titulo])),
    /** Sitio original de cada recurso, por id. */
    fuentes: new Map(recursos.map((r) => [r.data.id, { url: r.data.url, idioma: r.data.idioma, acceso: r.data.acceso }])),
    terminos: new Map(glosario.map((t) => [t.data.id, t.data.termino])),
    definiciones: new Map(glosario.map((t) => [t.data.id, t.data.definicion])),
  };
}

/** Los términos del glosario completos, en orden alfabético (sin distinguir tildes ni mayúsculas). */
export async function leerGlosario() {
  const glosario = await getCollection('glosario');
  return glosario.map((t) => t.data).sort((a, b) => a.termino.localeCompare(b.termino, 'es', { sensitivity: 'base' }));
}

/** El índice de subtemas (plan + lo escrito) de cada unidad que tiene plan, por id de unidad. */
export async function leerIndices() {
  const { unidades, subtemas } = await leerContenido();
  return construirIndices(
    unidades.map((u) => u.data),
    subtemas.map((s) => s.data),
  );
}
