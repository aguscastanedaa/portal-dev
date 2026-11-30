/**
 * C14: con qué nombre se cita una referencia desde una presentación.
 * `{{ref:clave}}` usa el `id` de la referencia o, si no tiene, el id del recurso.
 */
export function claveDeReferencia(referencia: { id?: string | undefined; recurso: string }): string {
  return referencia.id ?? referencia.recurso;
}
