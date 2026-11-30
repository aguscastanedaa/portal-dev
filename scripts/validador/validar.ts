/** Núcleo puro del validador: archivos en memoria -> lista de problemas. */
import { interpretar } from './interpretar.ts';
import { aplicarReglas, type OpcionesDeValidacion } from './reglas.ts';
import type { Contenido, Problema } from './tipos.ts';

export interface Resultado {
  contenido: Contenido;
  problemas: Problema[];
  errores: Problema[];
  avisos: Problema[];
}

export function validarArchivos(
  archivos: ReadonlyMap<string, string>,
  opciones: OpcionesDeValidacion & { prefijo?: string },
): Resultado {
  const carga = interpretar(archivos, opciones.prefijo);
  const problemas = [...carga.problemas, ...aplicarReglas(carga.contenido, opciones)];
  return {
    contenido: carga.contenido,
    problemas,
    errores: problemas.filter((p) => p.gravedad === 'error'),
    avisos: problemas.filter((p) => p.gravedad === 'aviso'),
  };
}
