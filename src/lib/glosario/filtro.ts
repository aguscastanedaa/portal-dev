/**
 * Búsqueda en el glosario (especificación 5.8). Funciones puras: las usan el
 * script del navegador y las pruebas.
 */

/** Minúsculas y sin tildes, para que "grafica" encuentre "gráfica". */
export function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

/** Un texto coincide si contiene todas las palabras de la consulta (en cualquier orden). */
export function coincide(texto: string, consulta: string): boolean {
  const palabras = normalizar(consulta).split(' ').filter(Boolean);
  if (palabras.length === 0) return true;
  const base = normalizar(texto);
  return palabras.every((palabra) => base.includes(palabra));
}

/** Lo que se anuncia a los lectores de pantalla y se muestra junto al buscador. */
export function textoDeResultados(visibles: number, total: number, consulta: string): string {
  if (normalizar(consulta) === '') return `${total} ${total === 1 ? 'término' : 'términos'}.`;
  if (visibles === 0) return 'Ningún término coincide con la búsqueda.';
  if (visibles === 1) return `1 término coincide, de ${total}.`;
  return `${visibles} términos coinciden, de ${total}.`;
}
