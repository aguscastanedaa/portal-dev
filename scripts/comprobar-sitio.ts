/**
 * npm run check:site [-- --proyecto <carpeta>]   (después de npm run build)
 * Revisa dist/ contra content/: páginas esperadas y sobrantes, enlaces internos,
 * ids repetidos, que no se cargue nada de internet y la estructura accesible (idioma,
 * un h1, encabezados sin saltos, nombres de enlaces y botones, etiquetas). Código 1 si algo falla.
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import {
  cargasExternas,
  enlacesFaltantes,
  enlacesRotos,
  idsRepetidos,
  indicesIncompletos,
  paginasEsperadas,
  paginasSobrantes,
  problemasDeAccesibilidad,
  type Estructura,
} from './sitio/sitio.ts';
import { interpretar } from './validador/interpretar.ts';
import { leerCarpeta } from './validador/leer-carpeta.ts';

try {
  const { values } = parseArgs({ options: { proyecto: { type: 'string' } } });
  const proyecto = path.resolve(values.proyecto ?? fileURLToPath(new URL('..', import.meta.url)));

  const todo = await leerCarpeta(path.join(proyecto, 'dist'));
  const sitio = {
    textos: new Map([...todo].filter(([ruta]) => /\.(html|css)$/.test(ruta))),
    archivos: new Set(todo.keys()),
  };
  const { contenido } = interpretar(await leerCarpeta(path.join(proyecto, 'content')));
  const estructura: Estructura = {
    etapas: contenido.etapas.map((e) => e.datos.id),
    unidades: contenido.unidades.map((u) => u.datos),
    subtemas: contenido.subtemas.map((s) => s.datos),
    cuestionarios: contenido.cuestionarios.filter((c) => c.datos.preguntas.length > 0).map((c) => c.datos.unidad),
  };

  const esperadas = paginasEsperadas(estructura);
  const faltantes = esperadas.filter((pagina) => !sitio.archivos.has(pagina));
  const sobrantes = paginasSobrantes(sitio, estructura);
  const sinEnlace = enlacesFaltantes(sitio, estructura);
  const rotos = enlacesRotos(sitio);
  const sinIndice = indicesIncompletos(sitio, estructura);
  const repetidos = idsRepetidos(sitio);
  const externas = cargasExternas(sitio);
  const accesibilidad = problemasDeAccesibilidad(sitio);

  const contar = (patron: RegExp) => [
    esperadas.filter((p) => patron.test(p) && sitio.archivos.has(p)).length,
    esperadas.filter((p) => patron.test(p)).length,
  ];
  const [etapas, deEtapas] = contar(/^etapas\//);
  const [unidades, deUnidades] = contar(/^unidades\/[^/]+\/index\.html$/);
  const [subtemas, deSubtemas] = contar(/^unidades\/[^/]+\/(?!cuestionario\/)[^/]+\/index\.html$/);
  const [cuestionarios, deCuestionarios] = contar(/^unidades\/[^/]+\/cuestionario\/index\.html$/);
  const paginas = [...sitio.textos.keys()].filter((r) => r.endsWith('.html')).length;

  console.log(
    `Páginas HTML en dist/: ${paginas}. De etapa: ${etapas} de ${deEtapas}; de unidad: ${unidades} de ${deUnidades}; de subtema: ${subtemas} de ${deSubtemas}; de cuestionario: ${cuestionarios} de ${deCuestionarios}.`,
  );
  for (const pagina of faltantes) console.log(`ERROR falta la página ${pagina}`);
  for (const pagina of sobrantes) console.log(`ERROR página que no debería existir: ${pagina}`);
  for (const f of sinEnlace) console.log(`ERROR en ${f.desde} falta el enlace a ${f.destino}`);
  for (const i of sinIndice) console.log(`ERROR en ${i.desde} falta ${i.destino}`);
  for (const r of rotos) console.log(`ERROR enlace roto en ${r.desde}: ${r.destino} (${r.motivo})`);
  for (const r of repetidos) console.log(`ERROR id repetido en ${r.desde}: ${r.id}`);
  for (const c of externas) console.log(`ERROR carga desde internet en ${c.desde}: ${c.destino}`);
  for (const a of accesibilidad) console.log(`ERROR de accesibilidad en ${a.desde}: ${a.problema}`);
  console.log(
    [
      `Páginas faltantes: ${faltantes.length}. Sobrantes: ${sobrantes.length}.`,
      `Enlaces internos rotos: ${rotos.length}. Enlaces que faltan: ${sinEnlace.length}. Subtemas del plan que faltan en un índice: ${sinIndice.length}.`,
      `Ids repetidos: ${repetidos.length}. Cargas desde internet: ${externas.length}. Problemas de estructura accesible: ${accesibilidad.length}.`,
    ].join(' '),
  );
  const fallas = [faltantes, sobrantes, sinEnlace, sinIndice, rotos, repetidos, externas, accesibilidad].reduce((n, l) => n + l.length, 0);
  process.exitCode = fallas > 0 ? 1 : 0;
} catch (causa) {
  const error = causa as NodeJS.ErrnoException;
  console.error(
    error.code === 'ENOENT'
      ? `ERROR: no se encontró "${error.path}". Ejecutá antes "npm run build".`
      : `ERROR: la comprobación no pudo terminar. ${error.stack ?? error.message}`,
  );
  process.exitCode = 1;
}
