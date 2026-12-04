/**
 * Interpreta el texto guardado. Función pura: nunca lanza errores.
 * Lo que no se entiende se descarta y se informa; los ids desconocidos se
 * conservan, porque el contenido puede cambiar.
 */
import { esIdValido } from '../contenido/ids.ts';
import {
  ALCANCE_UNIDAD,
  PREFIJO_ALCANCE_SUBTEMA,
  documentoVacio,
  ESTADOS_DE_PRUEBA,
  ESTADOS_DE_SUBTEMA,
  VERSION_DE_PROGRESO,
  type DocumentoDeProgreso,
  type IntentoDeCuestionario,
  type RegistroDeEtapa,
  type RegistroDeSubtema,
} from './tipos.ts';

export interface Interpretacion {
  documento: DocumentoDeProgreso;
  /**
   * `vacio`: no había nada. `correcto`: se leyó todo. `parcial`: se descartó
   * algo. `ilegible`: no se pudo leer nada (JSON roto u otra versión).
   */
  resultado: 'vacio' | 'correcto' | 'parcial' | 'ilegible';
  /** Cantidad de registros descartados cuando el resultado es `parcial`. */
  descartados: number;
}

const FECHA = /^\d{4}-\d{2}-\d{2}$/;

export const esObjeto = (valor: unknown): valor is Record<string, unknown> =>
  typeof valor === 'object' && valor !== null && !Array.isArray(valor);

const esFecha = (valor: unknown): valor is string => typeof valor === 'string' && FECHA.test(valor);

const esEntero = (valor: unknown): valor is number => Number.isInteger(valor);

/* Los lectores de cada registro: también los usa la importación. */

export function leerSubtema(valor: unknown): RegistroDeSubtema | null {
  if (!esObjeto(valor) || !esFecha(valor.fecha)) return null;
  const estado = ESTADOS_DE_SUBTEMA.find((e) => e === valor.estado);
  return estado ? { estado, fecha: valor.fecha } : null;
}

export function leerEtapa(valor: unknown): RegistroDeEtapa | null {
  if (!esObjeto(valor) || !esFecha(valor.fecha)) return null;
  const pruebaDeEtapa = ESTADOS_DE_PRUEBA.find((e) => e === valor.pruebaDeEtapa);
  return pruebaDeEtapa ? { pruebaDeEtapa, fecha: valor.fecha } : null;
}

/** `unidad` o `subtema:<id>` con un id válido. */
const esAlcance = (valor: unknown): valor is string =>
  typeof valor === 'string' &&
  (valor === ALCANCE_UNIDAD ||
    (valor.startsWith(PREFIJO_ALCANCE_SUBTEMA) && esIdValido(valor.slice(PREFIJO_ALCANCE_SUBTEMA.length))));

/** Ids distintos, no vacíos, y tantos como respuestas incorrectas. */
const sonFalladas = (valor: unknown, cuantas: number): valor is string[] =>
  Array.isArray(valor) &&
  valor.length === cuantas &&
  valor.every((id) => typeof id === 'string' && id !== '') &&
  new Set(valor).size === valor.length;

export function leerIntento(valor: unknown): IntentoDeCuestionario | null {
  if (!esObjeto(valor)) return null;
  const { fecha, aciertos, total, semilla, falladas, alcance } = valor;
  if (!esFecha(fecha) || !esEntero(aciertos) || !esEntero(total) || !esEntero(semilla)) return null;
  if (total < 1 || aciertos < 0 || aciertos > total) return null;
  // Guardado antes de C4: sin alcance (era toda la unidad).
  if (alcance !== undefined && !esAlcance(alcance)) return null;
  const base: IntentoDeCuestionario = { fecha, aciertos, total, semilla, ...(alcance === undefined ? {} : { alcance }) };
  // Guardado antes de M4: sin la lista de falladas.
  if (falladas === undefined) return base;
  return sonFalladas(falladas, total - aciertos) ? { ...base, falladas: [...falladas] } : null;
}

export const leerDiapositiva = (valor: unknown): number | null => (esEntero(valor) && valor >= 1 ? valor : null);

export function interpretarProgreso(texto: string | null): Interpretacion {
  if (texto === null) return { documento: documentoVacio(), resultado: 'vacio', descartados: 0 };

  const ilegible: Interpretacion = { documento: documentoVacio(), resultado: 'ilegible', descartados: 0 };
  let datos: unknown;
  try {
    datos = JSON.parse(texto);
  } catch {
    return ilegible;
  }
  if (!esObjeto(datos) || datos.version !== VERSION_DE_PROGRESO) return ilegible;

  let descartados = 0;

  /** Lee un grupo `id -> registro`, quedándose con los registros válidos. */
  function grupo<T>(valor: unknown, leer: (v: unknown) => T | null): Record<string, T> {
    if (valor === undefined) return {};
    if (!esObjeto(valor)) {
      descartados += 1;
      return {};
    }
    const validos: [string, T][] = [];
    for (const [id, registro] of Object.entries(valor)) {
      const leido = leer(registro);
      if (leido === null) descartados += 1;
      else validos.push([id, leido]);
    }
    // fromEntries define propiedades propias, incluso con claves como "__proto__".
    return Object.fromEntries(validos);
  }

  const documento: DocumentoDeProgreso = {
    version: VERSION_DE_PROGRESO,
    subtemas: grupo(datos.subtemas, leerSubtema),
    cuestionarios: grupo(datos.cuestionarios, (lista) => {
      if (!Array.isArray(lista)) return null;
      const intentos = lista.map(leerIntento).filter((i) => i !== null);
      descartados += lista.length - intentos.length;
      return intentos;
    }),
    etapas: grupo(datos.etapas, leerEtapa),
    // Si falta (guardado antes de M3), queda vacío sin avisar: es la migración.
    diapositivas: grupo(datos.diapositivas, leerDiapositiva),
  };

  const conocidas = new Set(Object.keys(documento));
  descartados += Object.keys(datos).filter((clave) => !conocidas.has(clave)).length;

  return { documento, resultado: descartados > 0 ? 'parcial' : 'correcto', descartados };
}
