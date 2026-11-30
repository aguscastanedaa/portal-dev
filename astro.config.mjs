// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Desde Astro 7 el valor por defecto es 'jsx', que quita espacios entre
  // elementos y puede pegar palabras. `true` comprime sin cambiar lo que se ve.
  compressHTML: true,
  // El coloreado por defecto (tema oscuro) no llega a contraste AA (ADR 004).
  markdown: { syntaxHighlight: false },
});
