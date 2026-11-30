/** Herramientas para romper a propósito, en memoria, los datos de prueba. */
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { parse, stringify } from 'yaml';
import { separarMetadatos } from '../scripts/validador/interpretar.ts';
import { leerCarpeta } from '../scripts/validador/leer-carpeta.ts';
import type { Problema, Regla } from '../scripts/validador/tipos.ts';
import { validarArchivos, type Resultado } from '../scripts/validador/validar.ts';

export const CARPETA_VALIDA = fileURLToPath(new URL('./datos/contenido-valido', import.meta.url));
export const HOY = new Date(2026, 10, 30);

export const RUTA = {
  e0: 'etapas/e0.md',
  e1: 'etapas/e1.md',
  unidad: 'unidades/e0-demo/unidad.md',
  futura: 'unidades/e1-futura/unidad.md',
  cuestionario: 'unidades/e0-demo/cuestionario.yaml',
  subtemaUno: 'unidades/e0-demo/subtemas/e0-demo-uno/subtema.md',
  subtemaDos: 'unidades/e0-demo/subtemas/e0-demo-dos/subtema.md',
  presentacionUno: 'unidades/e0-demo/subtemas/e0-demo-uno/presentacion.md',
  recursos: 'datos/recursos.yaml',
  glosario: 'datos/glosario.yaml',
};

const base = await leerCarpeta(CARPETA_VALIDA);

/** Copia independiente de los datos válidos. */
export const datosValidos = () => new Map(base);

export const validar = (archivos: Map<string, string>, hoy = HOY): Resultado =>
  validarArchivos(archivos, { hoy });

function leer(archivos: Map<string, string>, ruta: string): string {
  const texto = archivos.get(ruta);
  assert.ok(texto !== undefined, `No existe ${ruta} en los datos de prueba`);
  return texto;
}

export function reemplazar(archivos: Map<string, string>, ruta: string, buscar: string, nuevo: string) {
  const texto = leer(archivos, ruta);
  assert.ok(texto.includes(buscar), `"${buscar}" no está en ${ruta}`);
  archivos.set(ruta, texto.replace(buscar, () => nuevo));
}

/* eslint-disable @typescript-eslint/no-explicit-any */
export function editarMetadatos(archivos: Map<string, string>, ruta: string, cambiar: (d: any) => void) {
  const partes = separarMetadatos(leer(archivos, ruta));
  assert.ok(partes, `${ruta} no tiene metadatos`);
  const datos = parse(partes.metadatos);
  cambiar(datos);
  archivos.set(ruta, `---\n${stringify(datos)}---\n\n${partes.cuerpo}\n`);
}

export function editarYaml(archivos: Map<string, string>, ruta: string, cambiar: (d: any) => void) {
  const datos = parse(leer(archivos, ruta));
  cambiar(datos);
  archivos.set(ruta, stringify(datos));
}

const describir = (lista: Problema[]) =>
  lista.map((p) => `${p.gravedad} ${p.regla} ${p.archivo} ${p.id}: ${p.mensaje}`).join('\n') || '(ninguno)';

function buscar(lista: Problema[], regla: Regla, mensaje: RegExp, id?: string): Problema {
  const hallado = lista.find((p) => p.regla === regla && mensaje.test(p.mensaje) && (!id || p.id === id));
  assert.ok(hallado, `Se esperaba [${regla}] ${mensaje}${id ? ` en ${id}` : ''}. Hubo:\n${describir(lista)}`);
  assert.ok(hallado.archivo.startsWith('content/'), 'El problema debe indicar el archivo');
  return hallado;
}

export const esperarError = (r: Resultado, regla: Regla, mensaje: RegExp, id?: string) =>
  buscar(r.errores, regla, mensaje, id);

export const esperarAviso = (r: Resultado, regla: Regla, mensaje: RegExp, id?: string) =>
  buscar(r.avisos, regla, mensaje, id);

export function sinErrores(r: Resultado) {
  assert.equal(r.errores.length, 0, describir(r.errores));
}

export function sinProblemas(r: Resultado) {
  assert.equal(r.problemas.length, 0, describir(r.problemas));
}

/** Todos los errores son de las reglas indicadas: el dato roto no arrastra otros. */
export function soloErroresDe(r: Resultado, ...reglas: Regla[]) {
  const ajenos = r.errores.filter((p) => !reglas.includes(p.regla));
  assert.equal(ajenos.length, 0, describir(ajenos));
}
