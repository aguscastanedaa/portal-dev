/**
 * Ajusta el HTML de un fragmento de Markdown para insertarlo dentro de una
 * página. Funciones puras sobre el HTML que genera el conversor.
 */
export interface Ajustes {
  /** Se antepone a cada `id` para que no se repitan entre fragmentos. */
  prefijo: string;
  /** Cuántos niveles bajar los títulos. */
  bajar: number;
  /** Nivel de título más alto permitido en ese lugar. */
  minimo: number;
}

export function ajustarHtml(html: string, { prefijo, bajar, minimo }: Ajustes): string {
  const nivel = (original: string) => Math.min(6, Math.max(minimo, Number(original) + bajar));
  return (
    html
      // Solo dentro de las etiquetas: en el código "<" ya está escapado.
      .replace(/<[a-z][^<>]*>/gi, (etiqueta) =>
        etiqueta
          .replace(/(\s)id="([^"]*)"/g, `$1id="${prefijo}$2"`)
          .replace(/(\s)href="#([^"]*)"/g, `$1href="#${prefijo}$2"`)
          .replace(/(\s)aria-describedby="([^"]*)"/g, `$1aria-describedby="${prefijo}$2"`)
          // Textos que el conversor agrega en inglés para las notas al pie.
          .replace('class="sr-only"', 'class="solo-lectores"')
          .replace(/aria-label="Back to reference ([^"]*)"/, 'aria-label="Volver a la referencia $1"'),
      )
      .replace(/(id="[^"]*footnote-label">)Footnotes(<)/g, '$1Notas al pie$2')
      .replace(/<(\/?)h([1-6])(?=[\s>])/g, (_, cierre: string, n: string) => `<${cierre}h${nivel(n)}`)
      // Lo que se desplaza en horizontal tiene que poder recorrerse con teclado.
      .replace(/<pre(?![^>]*\btabindex=)/g, '<pre tabindex="0"')
      .replace(/<table>/g, '<div class="desplazable" tabindex="0" role="region" aria-label="Tabla"><table>')
      .replace(/<\/table>/g, '</table></div>')
  );
}
