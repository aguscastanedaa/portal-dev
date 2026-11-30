/** Funciones puras de `npm run check:links` (C9). */

export interface EnlaceEncontrado {
  url: string;
  /** Archivos donde aparece. */
  archivos: string[];
}

const URL_EN_TEXTO = /https?:\/\/[^\s"'`<>()[\]{}|]+/g;

export function extraerEnlaces(archivos: ReadonlyMap<string, string>): EnlaceEncontrado[] {
  const enlaces = new Map<string, Set<string>>();
  for (const [archivo, texto] of archivos) {
    for (const [coincidencia] of texto.matchAll(URL_EN_TEXTO)) {
      const url = coincidencia.replace(/[.,;:!?*]+$/, '');
      if (!enlaces.has(url)) enlaces.set(url, new Set());
      enlaces.get(url)!.add(archivo);
    }
  }
  return [...enlaces].map(([url, en]) => ({ url, archivos: [...en] }));
}

export type Respuesta = { estado: number; urlFinal: string } | { falla: string };

/** Devuelve `null` si el enlace respondió bien; si no, el texto del aviso. */
export function avisoDe(url: string, respuesta: Respuesta): string | null {
  if ('falla' in respuesta) return `No se pudo conectar: ${respuesta.falla}`;
  const { estado, urlFinal } = respuesta;
  if (estado >= 200 && estado < 300) {
    return sinBarraFinal(urlFinal) === sinBarraFinal(url) ? null : `Redirige a ${urlFinal}`;
  }
  if ([401, 403, 429].includes(estado)) {
    return `Respondió ${estado}: el sitio puede estar bloqueando comprobaciones automáticas. Abrilo en el navegador.`;
  }
  return `Respondió ${estado}.`;
}

function sinBarraFinal(url: string): string {
  return url.split('#')[0]!.replace(/\/$/, '');
}
