/**
 * npm run check:site   (después de npm run build)
 * Revisa dist/: páginas esperadas, enlaces internos y que no se cargue nada de
 * internet. Termina con código 1 si algo falla.
 */
import { readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { cargasExternas, enlacesRotos, paginasEsperadas } from './sitio/sitio.ts';
import { leerCarpeta } from './validador/leer-carpeta.ts';

try {
  const dist = fileURLToPath(new URL('../dist', import.meta.url));
  const todo = await leerCarpeta(dist);
  const sitio = {
    textos: new Map([...todo].filter(([ruta]) => /\.(html|css)$/.test(ruta))),
    archivos: new Set(todo.keys()),
  };

  const etapas = (await readdir(new URL('../content/etapas', import.meta.url)))
    .filter((nombre) => nombre.endsWith('.md'))
    .map((nombre) => nombre.replace(/\.md$/, ''));

  const faltantes = paginasEsperadas(etapas).filter((pagina) => !sitio.archivos.has(pagina));
  const rotos = enlacesRotos(sitio);
  const externas = cargasExternas(sitio);
  const paginas = [...sitio.textos.keys()].filter((r) => r.endsWith('.html')).length;
  const paginasDeEtapa = [...sitio.archivos].filter((r) => /^etapas\/[^/]+\/index\.html$/.test(r)).length;

  console.log(`Páginas HTML en dist/: ${paginas}. Páginas de etapa: ${paginasDeEtapa} de ${etapas.length}.`);
  for (const pagina of faltantes) console.log(`ERROR falta la página ${pagina}`);
  for (const r of rotos) console.log(`ERROR enlace roto en ${r.desde}: ${r.destino} (${r.motivo})`);
  for (const c of externas) console.log(`ERROR carga desde internet en ${c.desde}: ${c.destino}`);
  console.log(
    `Páginas faltantes: ${faltantes.length}. Enlaces internos rotos: ${rotos.length}. Cargas desde internet: ${externas.length}.`,
  );
  process.exitCode = faltantes.length + rotos.length + externas.length > 0 ? 1 : 0;
} catch (causa) {
  const error = causa as NodeJS.ErrnoException;
  console.error(
    error.code === 'ENOENT'
      ? `ERROR: no se encontró "${error.path}". Ejecutá antes "npm run build".`
      : `ERROR: la comprobación no pudo terminar. ${error.stack ?? error.message}`,
  );
  process.exitCode = 1;
}
