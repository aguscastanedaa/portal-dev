/** Traduce los errores de Zod a mensajes en español y les asigna una regla. */
import type { z } from 'astro/zod';
import type { Coleccion, Regla } from './tipos.ts';

type Incidencia = z.core.$ZodIssue;

export interface ErrorDeForma {
  regla: Regla;
  mensaje: string;
}

const NOMBRES_DE_TIPO: Record<string, string> = {
  string: 'texto',
  number: 'número',
  int: 'número entero',
  boolean: 'true o false',
  array: 'lista',
  object: 'grupo de campos',
};

export function traducirErrores(
  coleccion: Coleccion,
  incidencias: Incidencia[],
  datos: unknown,
): ErrorDeForma[] {
  return incidencias.map((incidencia) => ({
    regla: reglaDe(coleccion, incidencia.path),
    mensaje: mensajeDe(incidencia, datos),
  }));
}

function reglaDe(coleccion: Coleccion, ruta: PropertyKey[]): Regla {
  if (coleccion === 'recursos' && ruta[0] === 'verificadoEn') return 'R7';
  const deCalidad = ['opciones', 'correcta', 'explicacion'];
  if (coleccion === 'cuestionarios' && ruta.some((p) => deCalidad.includes(String(p)))) return 'R11';
  return 'esquema';
}

function mensajeDe(incidencia: Incidencia, datos: unknown): string {
  const campo = nombreDeRuta(incidencia.path, datos);
  const valor = valorEn(datos, incidencia.path);

  if (incidencia.code === 'unrecognized_keys') {
    const donde = campo ? ` en "${campo}"` : '';
    return `Campo no reconocido${donde}: ${incidencia.keys.map((k) => `"${k}"`).join(', ')}. Revisá si está mal escrito.`;
  }
  if (valor === undefined && incidencia.path.length > 0) {
    return `Falta el campo obligatorio "${campo}".`;
  }
  const recibido = JSON.stringify(valor) ?? String(valor);

  switch (incidencia.code) {
    case 'invalid_type': {
      if (!campo) return 'El contenido debe ser un grupo de campos (clave: valor).';
      const esperado = NOMBRES_DE_TIPO[incidencia.expected] ?? incidencia.expected;
      return `El campo "${campo}" debe ser de tipo ${esperado} y vale ${recibido}.`;
    }
    case 'invalid_value':
      return `El campo "${campo}" vale ${recibido}; los valores admitidos son: ${incidencia.values.join(', ')}.`;
    case 'invalid_union':
      if (campo === 'contenido') {
        return `El campo "contenido" vale ${recibido}; los valores admitidos son: planificada, parcial, escrita.`;
      }
      return `El campo "${campo}" tiene un valor no admitido: ${recibido}.`;
    case 'too_small':
      return incidencia.origin === 'string'
        ? `El campo "${campo}" no puede estar vacío.`
        : `El campo "${campo}" es demasiado chico: vale ${recibido} y el límite es ${incidencia.minimum}.`;
    case 'invalid_format':
      if (incidencia.format === 'date') {
        return `El campo "${campo}" debe ser una fecha AAAA-MM-DD válida y vale ${recibido}.`;
      }
      if (incidencia.format === 'url') {
        return `El campo "${campo}" debe ser una dirección http o https y vale ${recibido}.`;
      }
      return `El campo "${campo}" tiene un formato inválido: ${recibido}.`;
    default:
      return `El campo "${campo}" es inválido: ${incidencia.message}`;
  }
}

function valorEn(datos: unknown, ruta: PropertyKey[]): unknown {
  let actual: unknown = datos;
  for (const parte of ruta) {
    if (actual === null || typeof actual !== 'object') return undefined;
    actual = (actual as Record<PropertyKey, unknown>)[parte];
  }
  return actual;
}

/** `preguntas[2] (q3).opciones[1].texto` */
function nombreDeRuta(ruta: PropertyKey[], datos: unknown): string {
  let nombre = '';
  ruta.forEach((parte, indice) => {
    if (typeof parte !== 'number') {
      nombre += nombre ? `.${String(parte)}` : String(parte);
      return;
    }
    nombre += `[${parte}]`;
    const id = valorEn(datos, [...ruta.slice(0, indice + 1), 'id']);
    if (typeof id === 'string') nombre += ` (${id})`;
  });
  return nombre;
}
