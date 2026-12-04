/**
 * Exportar e importar el progreso (especificación 4 y 5.9). Funciones puras: el
 * navegador solo descarga, lee el archivo y pide la confirmación.
 */
import { esObjeto, leerDiapositiva, leerEtapa, leerIntento, leerSubtema } from './documento.ts';
import { VERSION_DE_PROGRESO, type DocumentoDeProgreso, type IntentoDeCuestionario } from './tipos.ts';

/** Un archivo de progreso real pesa unos pocos KB. */
export const TAMANO_MAXIMO = 5 * 1024 * 1024;

/** Los ids que existen en el contenido: lo demás se descarta al importar. */
export interface IdsDelContenido {
  etapas: string[];
  unidades: string[];
  subtemas: string[];
}

/** Cuántos registros hay de cada tipo. */
export interface Conteo {
  subtemas: number;
  intentos: number;
  etapas: number;
  diapositivas: number;
}

export type Importacion =
  | {
      ok: true;
      documento: DocumentoDeProgreso;
      /** Registros descartados porque su id no existe en el contenido. */
      descartados: number;
      /** Campos del archivo que este portal no usa, como `subtemas → nota`. */
      ignorados: string[];
    }
  | { ok: false; motivo: string };

export const nombreDeArchivo = (fecha: string) => `progreso-formacion-${fecha}.json`;

export const exportarProgreso = (documento: DocumentoDeProgreso) => `${JSON.stringify(documento, null, 2)}\n`;

export function contarRegistros(documento: DocumentoDeProgreso): Conteo {
  return {
    subtemas: Object.keys(documento.subtemas).length,
    intentos: Object.values(documento.cuestionarios).reduce((n, lista) => n + lista.length, 0),
    etapas: Object.keys(documento.etapas).length,
    diapositivas: Object.keys(documento.diapositivas).length,
  };
}

export const totalDeRegistros = (c: Conteo) => c.subtemas + c.intentos + c.etapas + c.diapositivas;

/** Para mostrar texto que viene del archivo sin que ocupe toda la pantalla. */
const corto = (texto: string) => (texto.length > 60 ? `${texto.slice(0, 57)}...` : texto);

class Invalido extends Error {}

const CAMPOS = {
  subtemas: ['estado', 'fecha'],
  cuestionarios: ['fecha', 'aciertos', 'total', 'semilla', 'falladas', 'alcance'],
  etapas: ['pruebaDeEtapa', 'fecha'],
};
const GRUPOS = ['version', 'subtemas', 'cuestionarios', 'etapas', 'diapositivas'];

/**
 * Valida el archivo entero. Si algo no tiene la forma esperada, se rechaza todo.
 * Los ids que no existen se descartan y se cuentan; los campos de más se ignoran
 * y se informan.
 */
export function leerImportacion(texto: string, ids: IdsDelContenido): Importacion {
  try {
    return interpretar(texto, ids);
  } catch (error) {
    if (error instanceof Invalido) return { ok: false, motivo: error.message };
    throw error;
  }
}

function interpretar(texto: string, ids: IdsDelContenido): Importacion {
  // La marca de orden de bytes que agregan algunos editores de Windows.
  const limpio = texto.replace(/^﻿/, '');
  if (limpio.trim() === '') throw new Invalido('El archivo está vacío.');
  let datos: unknown;
  try {
    datos = JSON.parse(limpio);
  } catch {
    throw new Invalido('El archivo no se puede leer como JSON: puede estar dañado o incompleto.');
  }
  if (!esObjeto(datos) || !Object.hasOwn(datos, 'version')) {
    throw new Invalido('El archivo no es un progreso de este portal: le falta el campo "version".');
  }
  if (datos.version !== VERSION_DE_PROGRESO) {
    throw new Invalido(
      `El archivo es de otra versión del formato ("version": ${corto(JSON.stringify(datos.version))}). Este portal solo lee la versión ${VERSION_DE_PROGRESO}.`,
    );
  }

  const ignorados = new Set<string>(Object.keys(datos).filter((c) => !GRUPOS.includes(c)).map(corto));
  let descartados = 0;

  const anotarSobrantes = (grupo: keyof typeof CAMPOS, registro: unknown) => {
    if (!esObjeto(registro)) return;
    for (const campo of Object.keys(registro)) {
      if (!CAMPOS[grupo].includes(campo)) ignorados.add(`${grupo} → ${corto(campo)}`);
    }
  };

  /** Valida un grupo `id -> registro` y descarta los ids que no existen. */
  function grupo<T>(
    nombre: 'subtemas' | 'cuestionarios' | 'etapas' | 'diapositivas',
    existentes: string[],
    leer: (valor: unknown, donde: string) => T,
    cuantos: (valor: T) => number,
  ): Record<string, T> {
    const valor = (datos as Record<string, unknown>)[nombre];
    if (valor === undefined) {
      // Los archivos anteriores a M3 no tienen las diapositivas.
      if (nombre === 'diapositivas') return {};
      throw new Invalido(`Al archivo le falta "${nombre}".`);
    }
    if (!esObjeto(valor)) throw new Invalido(`"${nombre}" no tiene la forma esperada.`);
    const validos: [string, T][] = [];
    for (const [id, registro] of Object.entries(valor)) {
      const leido = leer(registro, `${nombre} → ${corto(id)}`);
      if (existentes.includes(id)) validos.push([id, leido]);
      else descartados += cuantos(leido);
    }
    return Object.fromEntries(validos);
  }

  const exigir = <T>(leido: T | null, donde: string): T => {
    if (leido === null) throw new Invalido(`Hay un registro que no tiene la forma esperada: ${donde}.`);
    return leido;
  };
  const uno = () => 1;

  const documento: DocumentoDeProgreso = {
    version: VERSION_DE_PROGRESO,
    subtemas: grupo(
      'subtemas',
      ids.subtemas,
      (v, donde) => (anotarSobrantes('subtemas', v), exigir(leerSubtema(v), donde)),
      uno,
    ),
    cuestionarios: grupo<IntentoDeCuestionario[]>(
      'cuestionarios',
      ids.unidades,
      (lista, donde) => {
        if (!Array.isArray(lista)) throw new Invalido(`Hay un registro que no tiene la forma esperada: ${donde}.`);
        return lista.map((v, i) => (anotarSobrantes('cuestionarios', v), exigir(leerIntento(v), `${donde}, intento ${i + 1}`)));
      },
      (lista) => lista.length,
    ),
    etapas: grupo(
      'etapas',
      ids.etapas,
      (v, donde) => (anotarSobrantes('etapas', v), exigir(leerEtapa(v), donde)),
      uno,
    ),
    diapositivas: grupo('diapositivas', ids.subtemas, (v, donde) => exigir(leerDiapositiva(v), donde), uno),
  };

  return { ok: true, documento, descartados, ignorados: [...ignorados] };
}
