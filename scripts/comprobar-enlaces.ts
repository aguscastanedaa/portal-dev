/**
 * npm run check:links
 * Manual y solo informativo (C9): no forma parte del build y los enlaces caídos
 * son avisos, así que termina con código 0.
 */
import { fileURLToPath } from 'node:url';
import { avisoDe, extraerEnlaces, type Respuesta } from './enlaces/enlaces.ts';
import { leerCarpeta } from './validador/leer-carpeta.ts';

const ESPERA_MS = 20_000;

async function consultar(url: string): Promise<Respuesta> {
  try {
    const respuesta = await fetch(url, {
      redirect: 'follow',
      signal: AbortSignal.timeout(ESPERA_MS),
      headers: { 'user-agent': 'comprobador-de-enlaces/1.0', accept: 'text/html,*/*' },
    });
    await respuesta.body?.cancel();
    return { estado: respuesta.status, urlFinal: respuesta.url };
  } catch (causa) {
    const error = causa as Error & { cause?: { code?: string; message?: string } };
    return { falla: error.cause?.code ?? error.cause?.message ?? error.message };
  }
}

const enlaces = extraerEnlaces(await leerCarpeta(fileURLToPath(new URL('../content', import.meta.url))));
console.log(`Comprobando ${enlaces.length} enlaces de content/ ...\n`);

let avisos = 0;
for (const { url, archivos } of enlaces) {
  const aviso = avisoDe(url, await consultar(url));
  if (aviso === null) {
    console.log(`OK    ${url}`);
  } else {
    avisos += 1;
    console.log(`AVISO ${url}\n      ${aviso}\n      En: ${archivos.join(', ')}`);
  }
}
console.log(`\n${enlaces.length - avisos} correctos, ${avisos} con aviso.`);
