/**
 * Comprobaciones sobre el sitio compilado. Funciones puras: reciben las páginas
 * (ruta relativa a dist/ -> texto) y la lista de todos los archivos.
 */

export interface Sitio {
  /** Texto de los archivos .html y .css, por ruta relativa con "/". */
  textos: ReadonlyMap<string, string>;
  /** Todos los archivos de dist/. */
  archivos: ReadonlySet<string>;
}

/** Lo que hay en content/ y determina qué páginas y enlaces tienen que existir. */
export interface Estructura {
  etapas: string[];
  unidades: { id: string; etapa: string; contenido: 'planificada' | 'parcial' | 'escrita' }[];
  subtemas: { id: string; unidad: string }[];
  /** Ids de las unidades que tienen al menos una pregunta. */
  cuestionarios: string[];
}

export interface Enlace {
  desde: string;
  destino: string;
}

const ENTIDADES: Record<string, string> = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>' };

const decodificar = (valor: string) =>
  valor.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (todo, nombre: string) => {
    if (nombre[0] !== '#') return ENTIDADES[nombre.toLowerCase()] ?? todo;
    const hexadecimal = nombre[1]!.toLowerCase() === 'x';
    return String.fromCodePoint(parseInt(nombre.slice(hexadecimal ? 2 : 1), hexadecimal ? 16 : 10));
  });

/** El HTML sin comentarios ni el contenido de <script> y <style>. */
const soloMarcado = (html: string) =>
  html.replace(/<!--[\s\S]*?-->/g, '').replace(/(<(script|style)\b[^>]*>)[\s\S]*?(<\/\2>)/gi, '$1$3');

function atributos(html: string): { etiqueta: string; nombre: string; valor: string }[] {
  const lista: { etiqueta: string; nombre: string; valor: string }[] = [];
  for (const [, etiqueta, resto] of soloMarcado(html).matchAll(/<([a-z][a-z0-9-]*)\b((?:"[^"]*"|'[^']*'|[^'">])*)>/gi)) {
    for (const m of resto!.matchAll(/([a-z-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) {
      lista.push({ etiqueta: etiqueta!.toLowerCase(), nombre: m[1]!.toLowerCase(), valor: decodificar(m[2] ?? m[3]!) });
    }
    const refresco = /http-equiv="refresh"[^>]*content="\d+;\s*url=([^"]+)"/i.exec(resto!);
    if (refresco) lista.push({ etiqueta: 'meta', nombre: 'href', valor: refresco[1]! });
  }
  return lista;
}

const esExterno = (destino: string) => /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(destino);

/** Archivo que sirve una ruta del sitio, o `undefined` si no existe. */
function archivoDe(ruta: string, archivos: ReadonlySet<string>): string | undefined {
  const limpia = ruta.replace(/^\//, '').replace(/\/$/, '');
  const candidatos = limpia === '' ? ['index.html'] : [limpia, `${limpia}/index.html`, `${limpia}.html`];
  return candidatos.find((c) => archivos.has(c));
}

/** Enlaces internos que apuntan a una página, un ancla o un recurso que no existe. */
export function enlacesRotos({ textos, archivos }: Sitio): (Enlace & { motivo: string })[] {
  const rotos: (Enlace & { motivo: string })[] = [];
  const idsDe = (pagina: string) =>
    new Set(atributos(textos.get(pagina) ?? '').filter((a) => a.nombre === 'id').map((a) => a.valor));
  const recursos = new Set(
    atributos(textos.get('bibliografia/index.html') ?? '')
      .filter((a) => a.nombre === 'data-ficha')
      .map((a) => a.valor),
  );

  for (const [pagina, html] of textos) {
    if (!pagina.endsWith('.html')) continue;
    for (const { nombre, valor: destino } of atributos(html)) {
      if ((nombre !== 'href' && nombre !== 'src') || esExterno(destino)) continue;
      const romper = (motivo: string) => rotos.push({ desde: pagina, destino, motivo });
      const url = new URL(destino, `https://sitio.invalid/${pagina}`);
      const archivo = destino.startsWith('#') ? pagina : archivoDe(decodeURIComponent(url.pathname), archivos);
      if (!archivo) {
        romper('no existe la página o el archivo');
        continue;
      }
      if (url.hash && !idsDe(archivo).has(decodeURIComponent(url.hash.slice(1)))) {
        romper(`no existe el ancla ${url.hash}`);
      }
      const recurso = url.searchParams.get('recurso');
      if (recurso !== null && !recursos.has(recurso)) romper(`no existe el recurso "${recurso}"`);
    }
  }
  return rotos;
}

/** Hojas, scripts, imágenes o fuentes que se cargarían desde internet. */
export function cargasExternas({ textos }: Sitio): Enlace[] {
  const cargas: Enlace[] = [];
  for (const [desde, texto] of textos) {
    if (desde.endsWith('.html')) {
      for (const { etiqueta, nombre, valor } of atributos(texto)) {
        const carga = nombre === 'src' || nombre === 'srcset' || (etiqueta === 'link' && nombre === 'href');
        if (carga && esExterno(valor) && !valor.startsWith('data:')) cargas.push({ desde, destino: valor });
      }
    }
    for (const m of texto.matchAll(/(?:@import\s+|url\(\s*)["']?((?:https?:)?\/\/[^"')\s]+)/gi)) {
      cargas.push({ desde, destino: m[1]! });
    }
  }
  return cargas;
}

/** Ids repetidos dentro de una misma página. */
export function idsRepetidos({ textos }: Sitio): { desde: string; id: string }[] {
  const repetidos: { desde: string; id: string }[] = [];
  for (const [desde, html] of textos) {
    if (!desde.endsWith('.html')) continue;
    const vistos = new Set<string>();
    for (const { nombre, valor } of atributos(html)) {
      if (nombre !== 'id') continue;
      if (vistos.has(valor)) repetidos.push({ desde, id: valor });
      vistos.add(valor);
    }
  }
  return repetidos;
}

/** Las unidades que tienen páginas: todas menos las planificadas. */
const abiertas = ({ unidades }: Estructura) => unidades.filter((u) => u.contenido !== 'planificada');

const subtemasDe = ({ subtemas }: Estructura, unidad: string) => subtemas.filter((s) => s.unidad === unidad);

const tieneCuestionario = ({ cuestionarios }: Estructura, unidad: string) => cuestionarios.includes(unidad);

export function paginasEsperadas(estructura: Estructura): string[] {
  return [
    'index.html',
    'roadmap/index.html',
    'bibliografia/index.html',
    'unidades/index.html',
    'glosario/index.html',
    ...estructura.etapas.map((id) => `etapas/${id}/index.html`),
    ...abiertas(estructura).flatMap((u) => [
      `unidades/${u.id}/index.html`,
      ...subtemasDe(estructura, u.id).map((s) => `unidades/${u.id}/${s.id}/index.html`),
      ...(tieneCuestionario(estructura, u.id) ? [`unidades/${u.id}/cuestionario/index.html`] : []),
    ]),
  ];
}

/** Páginas de unidad o de subtema que no deberían existir (por ejemplo, de una planificada). */
export function paginasSobrantes({ archivos }: Sitio, estructura: Estructura): string[] {
  const esperadas = new Set(paginasEsperadas(estructura));
  return [...archivos].filter((a) => a.startsWith('unidades/') && a.endsWith('.html') && !esperadas.has(a));
}

/** Enlaces que tienen que estar: se llega a cada unidad, subtema y cuestionario navegando. */
export function enlacesFaltantes({ textos }: Sitio, estructura: Estructura): Enlace[] {
  const faltan: Enlace[] = [];
  const exigir = (desde: string, destino: string) => {
    const html = textos.get(desde);
    if (html === undefined) return; // La página que falta ya se informa aparte.
    const enlazada = atributos(html).some(
      // La consulta (?desde=...) no cambia a qué página se llega.
      (a) => a.etiqueta === 'a' && a.nombre === 'href' && a.valor.split('?')[0]!.replace(/\/$/, '') === destino,
    );
    if (!enlazada) faltan.push({ desde, destino });
  };

  for (const unidad of abiertas(estructura)) {
    const ruta = `/unidades/${unidad.id}`;
    exigir('unidades/index.html', ruta);
    exigir(`etapas/${unidad.etapa}/index.html`, ruta);
    const subtemas = subtemasDe(estructura, unidad.id);
    for (const subtema of subtemas) {
      exigir(`unidades/${unidad.id}/index.html`, `${ruta}/${subtema.id}`);
      // Las pestañas: desde cada subtema se llega a todos los de su unidad.
      for (const otro of subtemas) exigir(`unidades/${unidad.id}/${otro.id}/index.html`, `${ruta}/${subtema.id}`);
    }
    if (tieneCuestionario(estructura, unidad.id)) {
      const cuestionario = `${ruta}/cuestionario`;
      exigir(`unidades/${unidad.id}/index.html`, cuestionario);
      for (const subtema of subtemas) exigir(`unidades/${unidad.id}/${subtema.id}/index.html`, cuestionario);
    }
  }
  return faltan;
}
