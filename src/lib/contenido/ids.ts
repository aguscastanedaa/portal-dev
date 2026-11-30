/**
 * Convención de identificadores (esquema de contenido, sección 3):
 * minúsculas, sin tildes ni espacios. Un id no cambia una vez usado.
 */

/** Palabras en minúsculas separadas por guiones: `pro-git`, `e0-terminal`. */
export const PATRON_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** `e` + número, con una letra opcional: `e0`, `e4b`. */
export const PATRON_ID_ETAPA = /^e(?:0|[1-9][0-9]*)[a-z]?$/;

export function esIdValido(id: string): boolean {
  return PATRON_ID.test(id);
}

export function esIdDeEtapaValido(id: string): boolean {
  return PATRON_ID_ETAPA.test(id);
}

/** `<padre>-<nombre>`, por ejemplo la unidad `e1-http` dentro de la etapa `e1`. */
export function esIdHijoDe(id: string, padre: string): boolean {
  return esIdValido(id) && id.startsWith(`${padre}-`) && id.length > padre.length + 1;
}
