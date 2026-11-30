/** Carga el contenido para las páginas (solo se ejecuta al compilar o en `dev`). */
import { getCollection } from 'astro:content';
import { construirCatalogo } from '../progreso/catalogo.ts';

async function cargar() {
  const [etapas, unidades, subtemas] = await Promise.all([
    getCollection('etapas'),
    getCollection('unidades'),
    getCollection('subtemas'),
  ]);
  const porOrden = (a: { data: { orden: number } }, b: { data: { orden: number } }) => a.data.orden - b.data.orden;
  return {
    etapas: etapas.sort(porOrden),
    unidades: unidades.sort(porOrden),
    subtemas: subtemas.sort(porOrden),
    catalogo: construirCatalogo(
      etapas.map((e) => e.data),
      unidades.map((u) => u.data),
      subtemas.map((s) => s.data),
    ),
  };
}

let memoria: ReturnType<typeof cargar> | undefined;

/** En el build se lee una sola vez; en `dev` se relee para ver los cambios. */
export const leerContenido = () => (import.meta.env.PROD ? (memoria ??= cargar()) : cargar());
