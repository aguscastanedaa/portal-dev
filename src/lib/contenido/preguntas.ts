/**
 * Reglas de una pregunta de opción múltiple (C3 y C4).
 * Funciones puras: las usan el esquema de Astro y el validador.
 */

export interface OpcionAnalizable {
  id: string;
  texto: string;
  error?: string | undefined;
}

export interface PreguntaAnalizable {
  opciones: OpcionAnalizable[];
  correcta: string;
  explicacion?: string | undefined;
}

export interface ProblemaDePregunta {
  /** Ruta del campo dentro de la pregunta. */
  campo: (string | number)[];
  mensaje: string;
}

export const OPCIONES_POR_PREGUNTA = 4;

/** Cantidad de caracteres visibles, con los espacios repetidos contados una sola vez. */
export function longitudDeOpcion(texto: string): number {
  return [...texto.normalize('NFC').replace(/\s+/g, ' ').trim()].length;
}

/** Requisitos que cada pregunta cumple por sí sola. */
export function problemasDePregunta(pregunta: PreguntaAnalizable): ProblemaDePregunta[] {
  const problemas: ProblemaDePregunta[] = [];
  const { opciones, correcta, explicacion } = pregunta;

  if (opciones.length !== OPCIONES_POR_PREGUNTA) {
    problemas.push({
      campo: ['opciones'],
      mensaje: `Debe tener exactamente ${OPCIONES_POR_PREGUNTA} opciones y tiene ${opciones.length}.`,
    });
  }

  const idsRepetidos = repetidos(opciones.map((o) => o.id));
  if (idsRepetidos.length > 0) {
    problemas.push({
      campo: ['opciones'],
      mensaje: `Hay ids de opción repetidos (${idsRepetidos.join(', ')}): tiene que haber una sola respuesta correcta.`,
    });
  }

  const textosRepetidos = repetidos(opciones.map((o) => o.texto.replace(/\s+/g, ' ').trim()));
  if (textosRepetidos.length > 0) {
    problemas.push({
      campo: ['opciones'],
      mensaje: `Hay dos opciones con el mismo texto ("${textosRepetidos.join('", "')}").`,
    });
  }

  if (!opciones.some((o) => o.id === correcta)) {
    problemas.push({
      campo: ['correcta'],
      mensaje: `"correcta" vale "${correcta}" y no hay ninguna opción con ese id.`,
    });
  }

  if (!explicacion?.trim()) {
    problemas.push({ campo: ['explicacion'], mensaje: 'Falta la explicación (campo "explicacion").' });
  }

  opciones.forEach((opcion, indice) => {
    if (opcion.id !== correcta && !opcion.error?.trim()) {
      problemas.push({
        campo: ['opciones', indice, 'error'],
        mensaje: `La opción incorrecta "${opcion.id}" no tiene el campo "error" (qué error de razonamiento representa).`,
      });
    }
  });

  return problemas;
}

/** La correcta es estrictamente más larga que todas las demás (un empate no la delata). */
export function correctaEsLaMasLarga(pregunta: PreguntaAnalizable): boolean {
  const correcta = pregunta.opciones.find((o) => o.id === pregunta.correcta);
  if (!correcta) return false;
  const largo = longitudDeOpcion(correcta.texto);
  return pregunta.opciones.every((o) => o === correcta || longitudDeOpcion(o.texto) < largo);
}

/** Devuelve el par de opciones si la más larga mide más del doble que la más corta. */
export function opcionesDesbalanceadas(
  pregunta: PreguntaAnalizable,
): { corta: OpcionAnalizable; larga: OpcionAnalizable } | null {
  const ordenadas = [...pregunta.opciones].sort(
    (a, b) => longitudDeOpcion(a.texto) - longitudDeOpcion(b.texto),
  );
  const corta = ordenadas[0];
  const larga = ordenadas.at(-1);
  if (!corta || !larga) return null;
  return longitudDeOpcion(larga.texto) > 2 * longitudDeOpcion(corta.texto) ? { corta, larga } : null;
}

function repetidos(valores: string[]): string[] {
  const vistos = new Set<string>();
  const dobles = new Set<string>();
  for (const valor of valores) {
    if (vistos.has(valor)) dobles.add(valor);
    vistos.add(valor);
  }
  return [...dobles];
}
