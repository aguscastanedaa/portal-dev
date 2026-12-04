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
  unidades: { id: string; etapa: string; contenido: 'planificada' | 'parcial' | 'escrita'; subtemasPlan?: { id: string }[] | undefined }[];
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

/**
 * M6: el índice de subtemas. Cada subtema del plan de una unidad figura en el índice de su etapa y, si la
 * unidad tiene página, en el de la unidad; y cada subtema escrito tiene ahí su enlace. `destino` dice qué falta.
 */
export function indicesIncompletos({ textos }: Sitio, estructura: Estructura): Enlace[] {
  const faltan: Enlace[] = [];
  const escritos = new Set(estructura.subtemas.map((s) => s.id));
  for (const unidad of estructura.unidades) {
    if (!unidad.subtemasPlan) continue;
    const paginas = [`etapas/${unidad.etapa}/index.html`];
    if (unidad.contenido !== 'planificada') paginas.push(`unidades/${unidad.id}/index.html`);
    for (const pagina of paginas) {
      const html = textos.get(pagina);
      if (html === undefined) continue; // La página que falta ya se informa aparte.
      const limpio = soloMarcado(html);
      for (const { id } of unidad.subtemasPlan) {
        const desde = limpio.indexOf(`data-indice-subtema="${id}"`);
        if (desde < 0) {
          faltan.push({ desde: pagina, destino: `el subtema "${id}" en el índice` });
          continue;
        }
        if (!escritos.has(id)) continue;
        const fila = limpio.slice(desde, limpio.indexOf('</li>', desde));
        if (!fila.includes(`href="/unidades/${unidad.id}/${id}"`)) {
          faltan.push({ desde: pagina, destino: `el enlace al subtema escrito "${id}"` });
        }
      }
    }
  }
  return faltan;
}

export interface ProblemaDeAccesibilidad {
  desde: string;
  problema: string;
}

const NOMBRES_VAGOS = new Set(['aqui', 'aquí', 'clic aqui', 'clic aquí', 'click aqui', 'click aquí', 'mas', 'más', 'leer mas', 'leer más', 'ver mas', 'ver más', 'link', 'enlace']);

const sinEtiquetas = (html: string) => decodificar(html.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();

/** Atributos de una etiqueta de apertura, por nombre. */
function atributosDe(abre: string): Map<string, string> {
  const mapa = new Map<string, string>();
  for (const m of abre.matchAll(/([a-z-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) mapa.set(m[1]!.toLowerCase(), decodificar(m[2] ?? m[3]!));
  return mapa;
}

/**
 * Revisión estática de la estructura de cada página: idioma, título, una sola
 * región principal, un solo h1, encabezados sin saltos, enlaces y botones con
 * nombre comprensible, campos con etiqueta, imágenes con texto alternativo,
 * `nav` con nombre y referencias `aria-*` que apuntan a algo que existe.
 * Lo que está dentro de `<template>` (se muestra con script) y de `<dialog>`
 * (contexto aparte) no cuenta para el orden de los encabezados.
 */
export function problemasDeAccesibilidad({ textos }: Sitio): ProblemaDeAccesibilidad[] {
  const problemas: ProblemaDeAccesibilidad[] = [];
  for (const [desde, completo] of textos) {
    if (!desde.endsWith('.html')) continue;
    const marcado = soloMarcado(completo);
    const falla = (problema: string) => problemas.push({ desde, problema });

    if (!/<html\b[^>]*\blang="[a-z]{2}(?:-[A-Za-z]+)?"/i.test(marcado)) falla('<html> sin idioma declarado (lang)');
    const titulo = /<title>([\s\S]*?)<\/title>/i.exec(marcado);
    if (!titulo || sinEtiquetas(titulo[1]!) === '') falla('sin <title> o vacío');
    const principales = (marcado.match(/<main\b/gi) ?? []).length;
    if (principales !== 1) falla(`hay ${principales} regiones <main> (tiene que haber una)`);

    // Sin lo que se muestra con script ni los diálogos.
    const visible = marcado.replace(/<template\b[\s\S]*?<\/template>/gi, '').replace(/<dialog\b[\s\S]*?<\/dialog>/gi, '');
    const niveles = [...visible.matchAll(/<h([1-6])\b/gi)].map((m) => Number(m[1]));
    const h1 = niveles.filter((n) => n === 1).length;
    if (h1 !== 1) falla(`hay ${h1} encabezados h1 (tiene que haber uno)`);
    if (niveles[0] !== undefined && niveles[0] !== 1) falla(`el primer encabezado es h${niveles[0]}, no h1`);
    niveles.forEach((nivel, i) => {
      if (i > 0 && nivel - niveles[i - 1]! > 1) falla(`salto de encabezados: h${niveles[i - 1]} seguido de h${nivel}`);
    });

    for (const [, abre, contenido] of marcado.matchAll(/<a\b((?:"[^"]*"|'[^']*'|[^'">])*)>([\s\S]*?)<\/a>/gi)) {
      const a = atributosDe(abre!);
      if (!a.has('href')) continue;
      const imagen = /<img\b[^>]*\balt="([^"]*)"/i.exec(contenido!)?.[1] ?? '';
      const nombre = (a.get('aria-label') ?? sinEtiquetas(contenido!)) || imagen;
      if (nombre === '') falla(`enlace sin nombre accesible: href="${a.get('href')}"`);
      else if (a.get('target') === '_blank') {
        const rel = (a.get('rel') ?? '').split(/\s+/);
        if (!rel.includes('noopener') || !rel.includes('noreferrer')) falla(`enlace que abre otra pestaña sin rel="noopener noreferrer": href="${a.get('href')}"`);
        if (!/pesta[ñn]a nueva/i.test(nombre)) falla(`enlace externo cuyo nombre no avisa que se abre en una pestaña nueva: "${nombre}"`);
      }
      if (nombre !== '' && NOMBRES_VAGOS.has(nombre.toLowerCase().replace(/[.:!¡¿?]+$/g, ''))) falla(`enlace con nombre poco claro "${nombre}": href="${a.get('href')}"`);
    }

    for (const [, abre, contenido] of marcado.matchAll(/<button\b((?:"[^"]*"|'[^']*'|[^'">])*)>([\s\S]*?)<\/button>/gi)) {
      const a = atributosDe(abre!);
      if ((a.get('aria-label') ?? sinEtiquetas(contenido!)) === '' && !a.has('aria-labelledby')) falla('botón sin nombre accesible');
    }

    const ids = new Set([...completo.matchAll(/\bid="([^"]*)"/g)].map((m) => decodificar(m[1]!)));
    const etiquetasPara = new Set([...marcado.matchAll(/<label\b[^>]*\bfor="([^"]*)"/gi)].map((m) => decodificar(m[1]!)));
    const dentroDeEtiqueta = [...marcado.matchAll(/<label\b[\s\S]*?<\/label>/gi)].map((m) => [m.index!, m.index! + m[0].length] as const);
    for (const m of marcado.matchAll(/<input\b((?:"[^"]*"|'[^']*'|[^'">])*)>/gi)) {
      const a = atributosDe(m[1]!);
      if (['hidden', 'submit', 'button', 'reset'].includes(a.get('type') ?? 'text')) continue;
      const rotulado =
        a.has('aria-label') ||
        a.has('aria-labelledby') ||
        (a.has('id') && etiquetasPara.has(a.get('id')!)) ||
        dentroDeEtiqueta.some(([ini, fin]) => m.index! > ini && m.index! < fin);
      if (!rotulado) falla(`campo sin etiqueta: <input type="${a.get('type') ?? 'text'}" id="${a.get('id') ?? ''}">`);
    }

    for (const m of marcado.matchAll(/<img\b((?:"[^"]*"|'[^']*'|[^'">])*)>/gi)) {
      if (!atributosDe(m[1]!).has('alt')) falla('imagen sin texto alternativo (alt)');
    }

    for (const m of marcado.matchAll(/<nav\b((?:"[^"]*"|'[^']*'|[^'">])*)>/gi)) {
      const a = atributosDe(m[1]!);
      if (!a.has('aria-label') && !a.has('aria-labelledby')) falla('<nav> sin nombre (aria-label)');
    }

    for (const { nombre, valor } of atributos(completo)) {
      if (!['aria-labelledby', 'aria-controls', 'aria-describedby'].includes(nombre)) continue;
      for (const id of valor.split(/\s+/).filter(Boolean)) {
        if (!ids.has(id)) falla(`${nombre} apunta a "${id}", que no existe en la página`);
      }
    }
  }
  return problemas;
}
