/**
 * Un intento de cuestionario (especificación 5.7): mezcla de opciones,
 * corrección y resultado. Funciones puras; el navegador solo las muestra.
 */
export interface Opcion {
  id: string;
  texto: string;
  /** El error de razonamiento que representa (solo en las incorrectas). */
  error?: string | undefined;
}

export interface Pregunta {
  id: string;
  subtema: string;
  enunciado: string;
  opciones: Opcion[];
  correcta: string;
  explicacion: string;
}

export interface Intento {
  /** Reproduce el orden de las opciones; se guarda con el intento. */
  semilla: number;
  /** Pregunta a la vista, desde 0. */
  indice: number;
  /** Opción elegida, por id de pregunta. Una vez confirmada no cambia. */
  respuestas: Record<string, string>;
  terminado: boolean;
}

/** Lo que se muestra después de confirmar. No incluye errores de otras opciones. */
export interface Correccion {
  acerto: boolean;
  elegida: { id: string; texto: string };
  correcta: { id: string; texto: string };
  /** El error de la opción elegida, o `null` si acertó. */
  error: string | null;
  explicacion: string;
}

export interface Falla extends Correccion {
  /** Posición de la pregunta, desde 1. */
  numero: number;
  pregunta: string;
  enunciado: string;
  subtema: string;
}

export interface Resultado {
  aciertos: number;
  total: number;
  fallas: Falla[];
}

/* ---------- Alcance: toda la unidad o un solo subtema (C4) ---------- */

/** `unidad` o `subtema:<id>`: es lo que se guarda en el historial. */
export type Alcance = { tipo: 'unidad' } | { tipo: 'subtema'; subtema: string };

export const alcanceATexto = (alcance: Alcance): string =>
  alcance.tipo === 'unidad' ? 'unidad' : `subtema:${alcance.subtema}`;

/** Las preguntas del alcance elegido, en el orden del cuestionario. */
export function preguntasDelAlcance<T extends { subtema: string }>(preguntas: readonly T[], alcance: Alcance): T[] {
  return alcance.tipo === 'unidad' ? [...preguntas] : preguntas.filter((p) => p.subtema === alcance.subtema);
}

/** Cantidad de preguntas de cada subtema, en el orden en que aparecen. */
export function contarPorSubtema(preguntas: readonly { subtema: string }[]): Map<string, number> {
  const cuenta = new Map<string, number>();
  for (const { subtema } of preguntas) cuenta.set(subtema, (cuenta.get(subtema) ?? 0) + 1);
  return cuenta;
}

/* ---------- Azar reproducible ---------- */

/** FNV-1a de 32 bits. */
function huella(texto: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < texto.length; i++) h = Math.imul(h ^ texto.charCodeAt(i), 0x01000193);
  return h >>> 0;
}

/** Generador mulberry32: números en [0, 1) a partir de un entero de 32 bits. */
function generador(inicio: number): () => number {
  let a = inicio >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Un entero de 32 bits al azar, para un intento nuevo. */
export function nuevaSemilla(rellenar: (destino: Uint32Array<ArrayBuffer>) => unknown = (d) => crypto.getRandomValues(d)): number {
  const destino = new Uint32Array(1);
  rellenar(destino);
  return destino[0]!;
}

/**
 * Las opciones en el orden de este intento (Fisher-Yates). El orden depende de
 * la semilla y del id de la pregunta: siempre el mismo dentro de un intento.
 */
export function mezclarOpciones<T>(opciones: readonly T[], semilla: number, pregunta: string): T[] {
  const azar = generador(huella(`${semilla}:${pregunta}`));
  const mezcladas = [...opciones];
  for (let i = mezcladas.length - 1; i > 0; i--) {
    const j = Math.floor(azar() * (i + 1));
    [mezcladas[i], mezcladas[j]] = [mezcladas[j]!, mezcladas[i]!];
  }
  return mezcladas;
}

/* ---------- El intento ---------- */

export const nuevoIntento = (semilla: number): Intento => ({ semilla, indice: 0, respuestas: {}, terminado: false });

export const respuestaDe = (intento: Intento, pregunta: string): string | undefined =>
  Object.hasOwn(intento.respuestas, pregunta) ? intento.respuestas[pregunta] : undefined;

/** Confirma una respuesta. Si ya estaba respondida o la opción no existe, no cambia nada. */
export function responder(intento: Intento, pregunta: Pregunta, opcion: string): Intento {
  if (intento.terminado || respuestaDe(intento, pregunta.id) !== undefined) return intento;
  if (!pregunta.opciones.some((o) => o.id === opcion)) return intento;
  const respuestas = Object.fromEntries([...Object.entries(intento.respuestas), [pregunta.id, opcion]]);
  return { ...intento, respuestas };
}

/** Pasa a la pregunta siguiente, o termina. Solo si la actual está respondida. */
export function avanzar(intento: Intento, preguntas: readonly Pregunta[]): Intento {
  const actual = preguntas[intento.indice];
  if (intento.terminado || !actual || respuestaDe(intento, actual.id) === undefined) return intento;
  return intento.indice + 1 < preguntas.length
    ? { ...intento, indice: intento.indice + 1 }
    : { ...intento, terminado: true };
}

export function corregir(pregunta: Pregunta, opcion: string): Correccion {
  const elegida = pregunta.opciones.find((o) => o.id === opcion)!;
  const correcta = pregunta.opciones.find((o) => o.id === pregunta.correcta)!;
  const acerto = elegida.id === correcta.id;
  return {
    acerto,
    elegida: { id: elegida.id, texto: elegida.texto },
    correcta: { id: correcta.id, texto: correcta.texto },
    error: acerto ? null : (elegida.error ?? null),
    explicacion: pregunta.explicacion,
  };
}

export function resultadoDe(preguntas: readonly Pregunta[], intento: Intento): Resultado {
  const corregidas = preguntas.map((pregunta, indice) => ({
    numero: indice + 1,
    pregunta: pregunta.id,
    enunciado: pregunta.enunciado,
    subtema: pregunta.subtema,
    ...corregir(pregunta, respuestaDe(intento, pregunta.id)!),
  }));
  const fallas = corregidas.filter((c) => !c.acerto);
  return { aciertos: corregidas.length - fallas.length, total: corregidas.length, fallas };
}
