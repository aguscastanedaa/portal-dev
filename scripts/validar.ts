/**
 * npm run validate [-- --raiz <carpeta>]
 * Código de salida: 0 sin errores (aunque haya avisos), 1 con errores.
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { escribirInforme } from './validador/informe.ts';
import { leerCarpeta } from './validador/leer-carpeta.ts';
import { validarArchivos } from './validador/validar.ts';

try {
  const { values } = parseArgs({ options: { raiz: { type: 'string' } } });
  const raiz = path.resolve(values.raiz ?? fileURLToPath(new URL('../content', import.meta.url)));
  const prefijo = (path.relative(process.cwd(), raiz) || '.').split(path.sep).join('/');

  const resultado = validarArchivos(await leerCarpeta(raiz), { hoy: new Date(), prefijo });
  console.log(escribirInforme(resultado));
  process.exitCode = resultado.errores.length > 0 ? 1 : 0;
} catch (causa) {
  const error = causa as NodeJS.ErrnoException;
  console.error(
    error.code === 'ENOENT'
      ? `ERROR: no se encontró la carpeta o el archivo "${error.path}".`
      : `ERROR: el validador no pudo terminar. ${error.stack ?? error.message}`,
  );
  process.exitCode = 1;
}
