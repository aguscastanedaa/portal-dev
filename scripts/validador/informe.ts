import type { Resultado } from './validar.ts';
import type { Problema } from './tipos.ts';

const contar = (n: number, singular: string, plural: string) => `${n} ${n === 1 ? singular : plural}`;

function bloque(p: Problema): string {
  const etiqueta = p.gravedad === 'error' ? 'ERROR' : 'AVISO';
  const id = p.id ? `  (id: ${p.id})` : '';
  return `${etiqueta} [${p.regla}] ${p.archivo}${id}\n    ${p.mensaje}`;
}

/** Texto que muestra `npm run validate`. Errores primero. */
export function escribirInforme({ contenido: c, errores, avisos }: Resultado): string {
  const resumen = [
    contar(c.etapas.length, 'etapa', 'etapas'),
    contar(c.unidades.length, 'unidad', 'unidades'),
    contar(c.subtemas.length, 'subtema', 'subtemas'),
    contar(c.cuestionarios.length, 'cuestionario', 'cuestionarios'),
    contar(c.recursos.length, 'recurso', 'recursos'),
    contar(c.terminos.length, 'término', 'términos'),
  ].join(', ');

  const porArchivo = (a: Problema, b: Problema) => a.archivo.localeCompare(b.archivo, 'es');
  const detalle = [...[...errores].sort(porArchivo), ...[...avisos].sort(porArchivo)].map(bloque);

  const veredicto =
    errores.length > 0
      ? 'La validación FALLÓ.'
      : avisos.length > 0
        ? 'Validación correcta, con avisos.'
        : 'Validación correcta.';

  return [
    `Contenido revisado: ${resumen}.`,
    ...detalle,
    `${contar(errores.length, 'error', 'errores')}, ${contar(avisos.length, 'aviso', 'avisos')}. ${veredicto}`,
  ].join('\n\n');
}
