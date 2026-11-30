import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

/**
 * Lee la carpeta de contenido y devuelve ruta relativa (siempre con "/") -> texto.
 * Se saltean los archivos y carpetas ocultos.
 */
export async function leerCarpeta(raiz: string): Promise<Map<string, string>> {
  const entradas = await readdir(raiz, { recursive: true, withFileTypes: true });
  const archivos = new Map<string, string>();
  for (const entrada of entradas) {
    if (!entrada.isFile()) continue;
    const completa = path.join(entrada.parentPath, entrada.name);
    const relativa = path.relative(raiz, completa).split(path.sep).join('/');
    if (relativa.split('/').some((parte) => parte.startsWith('.'))) continue;
    archivos.set(relativa, await readFile(completa, 'utf8'));
  }
  return archivos;
}
