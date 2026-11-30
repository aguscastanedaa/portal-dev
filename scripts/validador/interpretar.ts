/**
 * Convierte los archivos de `content/` (ruta relativa -> texto) en datos tipados.
 * Función pura: no lee el disco.
 */
import type { z } from 'astro/zod';
import { parseDocument } from 'yaml';
import {
  esquemaCuestionarioBase,
  esquemaEtapa,
  esquemaRecurso,
  esquemaSubtema,
  esquemaTermino,
  esquemaUnidad,
} from '../../src/lib/contenido/esquemas.ts';
import { traducirErrores } from './errores-esquema.ts';
import type { Coleccion, Contenido, Problema, Regla } from './tipos.ts';

export interface Carga {
  contenido: Contenido;
  problemas: Problema[];
}

const RUTAS = {
  etapa: /^etapas\/([^/]+)\.md$/,
  unidad: /^unidades\/([^/]+)\/unidad\.md$/,
  cuestionario: /^unidades\/([^/]+)\/cuestionario\.yaml$/,
  subtema: /^unidades\/([^/]+)\/subtemas\/([^/]+)\/subtema\.md$/,
  presentacion: /^unidades\/([^/]+)\/subtemas\/([^/]+)\/presentacion\.md$/,
};

const ARCHIVOS_DE_DATOS = {
  'datos/recursos.yaml': 'recursos',
  'datos/glosario.yaml': 'terminos',
} as const;

export function interpretar(archivos: ReadonlyMap<string, string>, prefijo = 'content'): Carga {
  const problemas: Problema[] = [];
  const contenido: Contenido = {
    etapas: [],
    unidades: [],
    subtemas: [],
    presentaciones: [],
    cuestionarios: [],
    recursos: [],
    terminos: [],
    idsConErrores: {
      etapas: new Set(),
      unidades: new Set(),
      subtemas: new Set(),
      recursos: new Set(),
      terminos: new Set(),
      cuestionarios: new Set(),
    },
    carpetasConCuestionario: new Set(),
  };

  const nombrar = (ruta: string) => (prefijo ? `${prefijo}/${ruta}` : ruta);

  const error = (regla: Regla, archivo: string, id: string, mensaje: string) =>
    problemas.push({ gravedad: 'error', regla, archivo, id, mensaje });

  /** Valida la forma de un dato; si falla, anota los errores y devuelve `null`. */
  function validar<T>(
    coleccion: Coleccion,
    esquema: z.ZodType<T>,
    datos: unknown,
    archivo: string,
    idPorDefecto: string,
  ): T | null {
    const resultado = esquema.safeParse(datos);
    if (resultado.success) return resultado.data;
    const declarado = (datos as { id?: unknown } | null)?.id;
    const id = typeof declarado === 'string' ? declarado : idPorDefecto;
    if (id) contenido.idsConErrores[coleccion].add(id);
    for (const e of traducirErrores(coleccion, resultado.error.issues, datos)) {
      error(e.regla, archivo, id, e.mensaje);
    }
    return null;
  }

  function leerYaml(texto: string, archivo: string, lineaInicial: number): { valor: unknown } | null {
    // Mismas opciones que usa Astro para leer YAML.
    const documento = parseDocument(texto, { customTags: ['timestamp'], merge: true, schema: 'core' });
    try {
      const primero = documento.errors[0];
      if (primero) throw primero;
      return { valor: documento.toJS() };
    } catch (causa) {
      const posicion = (causa as { linePos?: { line: number; col: number }[] }).linePos?.[0];
      const donde = posicion ? ` (línea ${posicion.line + lineaInicial}, columna ${posicion.col})` : '';
      const detalle = (causa as Error).message.split('\n')[0];
      error(
        'formato',
        archivo,
        '',
        `El YAML no se puede leer${donde}. Revisá la sangría, las comillas y los dos puntos. Detalle del analizador: ${detalle}`,
      );
      return null;
    }
  }

  function leerMarkdown<T>(
    coleccion: Coleccion,
    esquema: z.ZodType<T>,
    texto: string,
    archivo: string,
    idPorDefecto: string,
  ): { datos: T; cuerpo: string } | null {
    const partes = separarMetadatos(texto);
    if (!partes) {
      contenido.idsConErrores[coleccion].add(idPorDefecto);
      error('formato', archivo, idPorDefecto, 'Falta el bloque de metadatos YAML entre líneas "---" al comienzo.');
      return null;
    }
    const yaml = leerYaml(partes.metadatos, archivo, 1);
    if (!yaml) {
      contenido.idsConErrores[coleccion].add(idPorDefecto);
      return null;
    }
    const datos = validar(coleccion, esquema, yaml.valor ?? {}, archivo, idPorDefecto);
    return datos === null ? null : { datos, cuerpo: partes.cuerpo };
  }

  const rutas = [...archivos.keys()].sort();

  for (const ruta of rutas) {
    const texto = archivos.get(ruta)!;
    const archivo = nombrar(ruta);
    let partes: RegExpExecArray | null;

    if ((partes = RUTAS.etapa.exec(ruta))) {
      const nombre = partes[1]!;
      const leido = leerMarkdown('etapas', esquemaEtapa, texto, archivo, nombre);
      if (leido) contenido.etapas.push({ archivo, nombre, ...leido });
    } else if ((partes = RUTAS.unidad.exec(ruta))) {
      const carpeta = partes[1]!;
      const leido = leerMarkdown('unidades', esquemaUnidad, texto, archivo, carpeta);
      if (leido) contenido.unidades.push({ archivo, carpeta, ...leido });
    } else if ((partes = RUTAS.subtema.exec(ruta))) {
      const [, carpetaUnidad, carpeta] = partes as unknown as [string, string, string];
      const leido = leerMarkdown('subtemas', esquemaSubtema, texto, archivo, carpeta);
      if (leido) contenido.subtemas.push({ archivo, carpetaUnidad, carpeta, ...leido });
    } else if ((partes = RUTAS.presentacion.exec(ruta))) {
      const [, carpetaUnidad, carpeta] = partes as unknown as [string, string, string];
      if (/^﻿?\s*---/.test(texto)) {
        error(
          'formato',
          archivo,
          carpeta,
          'La presentación no puede empezar con "---": Astro lo tomaría como metadatos y se perdería la primera diapositiva.',
        );
      }
      contenido.presentaciones.push({ archivo, carpetaUnidad, carpeta, texto });
    } else if ((partes = RUTAS.cuestionario.exec(ruta))) {
      const carpeta = partes[1]!;
      contenido.carpetasConCuestionario.add(carpeta);
      const yaml = leerYaml(texto, archivo, 0);
      if (!yaml) continue;
      const datos = validar('cuestionarios', esquemaCuestionarioBase, yaml.valor, archivo, carpeta);
      if (datos) contenido.cuestionarios.push({ archivo, carpeta, datos });
    } else if (ruta in ARCHIVOS_DE_DATOS) {
      const coleccion = ARCHIVOS_DE_DATOS[ruta as keyof typeof ARCHIVOS_DE_DATOS];
      const yaml = leerYaml(texto, archivo, 0);
      if (!yaml) continue;
      const lista = yaml.valor ?? [];
      if (!Array.isArray(lista)) {
        error('formato', archivo, '', 'El archivo debe contener una lista (cada elemento empieza con "- id:").');
        continue;
      }
      lista.forEach((elemento, indice) => {
        const posicion = `elemento ${indice + 1}`;
        if (coleccion === 'recursos') {
          const datos = validar(coleccion, esquemaRecurso, elemento, archivo, posicion);
          if (datos) contenido.recursos.push({ archivo, datos });
        } else {
          const datos = validar(coleccion, esquemaTermino, elemento, archivo, posicion);
          if (datos) contenido.terminos.push({ archivo, datos });
        }
      });
    } else {
      problemas.push({
        gravedad: 'aviso',
        regla: 'formato',
        archivo,
        id: '',
        mensaje: 'Archivo no reconocido: la app lo ignora. Revisá su nombre y su carpeta.',
      });
    }
  }

  // Archivos y carpetas que faltan.
  for (const ruta of Object.keys(ARCHIVOS_DE_DATOS)) {
    if (!archivos.has(ruta)) error('formato', nombrar(ruta), '', 'Falta el archivo (puede estar vacío: []).');
  }
  if (!rutas.some((ruta) => RUTAS.etapa.test(ruta))) {
    error('formato', nombrar('etapas'), '', 'No se encontró ninguna etapa. ¿Es esta la carpeta de contenido?');
  }

  const faltantes = new Map<string, string>();
  for (const ruta of rutas) {
    const dentroDeUnidad = /^unidades\/([^/]+)\//.exec(ruta);
    if (dentroDeUnidad) {
      const esperado = `unidades/${dentroDeUnidad[1]}/unidad.md`;
      if (!archivos.has(esperado)) faltantes.set(esperado, dentroDeUnidad[1]!);
    }
    const dentroDeSubtema = /^(unidades\/[^/]+\/subtemas\/([^/]+))\//.exec(ruta);
    if (dentroDeSubtema) {
      const esperado = `${dentroDeSubtema[1]}/subtema.md`;
      if (!archivos.has(esperado)) faltantes.set(esperado, dentroDeSubtema[2]!);
    }
  }
  for (const [ruta, id] of faltantes) {
    error('formato', nombrar(ruta), id, 'La carpeta tiene archivos pero falta este.');
  }

  return { contenido, problemas };
}

/** Separa el bloque `---` inicial (metadatos) del resto del Markdown. */
export function separarMetadatos(texto: string): { metadatos: string; cuerpo: string } | null {
  const lineas = texto.replace(/^﻿/, '').split(/\r?\n/);
  if (!/^---[ \t]*$/.test(lineas[0] ?? '')) return null;
  const fin = lineas.findIndex((linea, i) => i > 0 && /^---[ \t]*$/.test(linea));
  if (fin === -1) return null;
  return {
    metadatos: lineas.slice(1, fin).join('\n'),
    cuerpo: lineas.slice(fin + 1).join('\n').trim(),
  };
}
