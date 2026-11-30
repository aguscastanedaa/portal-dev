/** Relación de contraste según WCAG 2.x. Funciones puras. */

export function luminancia(color: string): number {
  const partes = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(color);
  if (!partes) throw new Error(`Color no reconocido: ${color}`);
  const [r, g, b] = partes.slice(1).map((par) => {
    const canal = parseInt(par, 16) / 255;
    return canal <= 0.04045 ? canal / 12.92 : ((canal + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contraste(uno: string, otro: string): number {
  const [clara, oscura] = [luminancia(uno), luminancia(otro)].sort((a, b) => b - a) as [number, number];
  return (clara + 0.05) / (oscura + 0.05);
}

/** Lee las variables `--nombre: #rrggbb;` de una hoja de estilos. */
export function leerColores(css: string): Map<string, string> {
  return new Map([...css.matchAll(/--([a-z0-9-]+):\s*(#[0-9a-f]{6})\s*;/gi)].map((m) => [m[1]!, m[2]!]));
}
