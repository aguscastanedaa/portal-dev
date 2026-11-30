/**
 * Convierte a HTML un Markdown que está en un campo de los metadatos, con el
 * mismo procesador que usa Astro por defecto (ver ADR 003).
 */
import { satteri } from '@astrojs/markdown-satteri';

const procesador = satteri().createRenderer({});

export async function markdownAHtml(markdown: string): Promise<string> {
  return (await (await procesador).render(markdown)).code;
}
