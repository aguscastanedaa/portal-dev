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

/*
 * Bloques de código según el idioma que declaran (```bash, ```salida...): cada
 * clase lleva un rótulo escrito, así la diferencia no depende del color.
 */
const CLASES_DE_BLOQUE: [string, string, string[]][] = [
  ['comando', 'Comandos', ['bash', 'sh', 'shell']],
  ['comando', 'Comandos de PowerShell', ['powershell', 'pwsh', 'ps1']],
  ['salida', 'Salida', ['salida', 'output']],
  ['consola', 'Terminal: comandos y salida', ['consola', 'console']],
];

/** Una línea de una sesión de terminal que empieza con el aviso del shell. El texto ya está escapado. */
const LINEA_CON_PROMPT = /^(?:\$ |[\w.-]+@[\w.-]+:[^$#\n]*[$#](?: |$)|PS [^\n]*?&gt;(?: |$))/;

const marcarComandos = (codigo: string) =>
  codigo
    .split('\n')
    .map((linea) => (LINEA_CON_PROMPT.test(linea) ? `<span class="linea-comando">${linea}</span>` : linea))
    .join('\n');

export function rotularBloques(html: string): string {
  return html.replace(
    /<pre([^>]*)><code class="language-([^"\s]+)">([\s\S]*?)<\/code><\/pre>/g,
    (bloque, atributos: string, idioma: string, codigo: string) => {
      const clase = CLASES_DE_BLOQUE.find(([, , idiomas]) => idiomas.includes(idioma.toLowerCase()));
      if (!clase) return bloque;
      const [nombre, rotulo] = clase;
      const contenido = nombre === 'consola' ? marcarComandos(codigo) : codigo;
      return `<figure class="bloque bloque-${nombre}"><figcaption>${rotulo}</figcaption><pre${atributos}><code class="language-${idioma}">${contenido}</code></pre></figure>`;
    },
  );
}

export function ajustarHtml(html: string, { prefijo, bajar, minimo }: Ajustes): string {
  const nivel = (original: string) => Math.min(6, Math.max(minimo, Number(original) + bajar));
  return rotularBloques(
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
      .replace(/<\/table>/g, '</table></div>'),
  );
}
