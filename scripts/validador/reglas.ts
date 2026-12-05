/**
 * Reglas de validación: ESPECIFICACION_v1.1 sección 7 sobre el esquema v0.2.
 * Cada regla es una función pura que recibe el contenido y devuelve problemas.
 */
import { esIdDeEtapaValido, esIdHijoDe, esIdValido } from '../../src/lib/contenido/ids.ts';
import {
  correctaEsLaMasLarga,
  longitudDeOpcion,
  opcionesDesbalanceadas,
  problemasDePregunta,
} from '../../src/lib/contenido/preguntas.ts';
import {
  analizarPresentacion,
  estimarMinutos,
  extraerMarcas,
  MINIMO_DE_DIAPOSITIVAS,
} from '../../src/lib/contenido/presentacion.ts';
import { analizarCuadros } from '../../src/lib/contenido/cuadros.ts';
import { claveDeReferencia } from '../../src/lib/contenido/referencias.ts';
import type {
  Contenido,
  EntradaPresentacion,
  EntradaSubtema,
  EntradaUnidad,
  Problema,
  Regla,
} from './tipos.ts';

export interface OpcionesDeValidacion {
  /** Fecha contra la que se mide la antigüedad de las verificaciones. */
  hoy: Date;
}

export const DIAS_DE_VIGENCIA = 180;
export const MINIMO_DE_PREGUNTAS = 8;
export const MAXIMO_BASE_DE_PREGUNTAS = 12;
export const PREGUNTAS_POR_SUBTEMA = 3;

/** C4 (v1.1.5): máximo de preguntas de una unidad escrita = max(12, 3 × subtemas escritos). */
export function maximoDePreguntas(subtemasEscritos: number): number {
  return Math.max(MAXIMO_BASE_DE_PREGUNTAS, PREGUNTAS_POR_SUBTEMA * subtemasEscritos);
}

const ERROR = 'error';
const AVISO = 'aviso';

function problema(
  gravedad: Problema['gravedad'],
  regla: Regla,
  archivo: string,
  id: string,
  mensaje: string,
): Problema {
  return { gravedad, regla, archivo, id, mensaje };
}

/* ---------- Búsquedas ---------- */

const unidadDeCarpeta = (c: Contenido, carpeta: string): EntradaUnidad | undefined =>
  c.unidades.find((u) => u.carpeta === carpeta);

/** C1: casi todas las reglas sobre el conjunto de la unidad valen solo si está `escrita`. */
const esEscrita = (unidad: EntradaUnidad | undefined) => unidad?.datos.contenido === 'escrita';

/** C1: en unidades `parcial` y `escrita`, cada subtema que exista debe estar completo. */
const exigeSubtemasCompletos = (unidad: EntradaUnidad | undefined) =>
  unidad !== undefined && unidad.datos.contenido !== 'planificada';

const presentacionDe = (c: Contenido, s: EntradaSubtema): EntradaPresentacion | undefined =>
  c.presentaciones.find((p) => p.carpetaUnidad === s.carpetaUnidad && p.carpeta === s.carpeta);

function idsExistentes(c: Contenido) {
  const unir = (validos: string[], conErrores: Set<string>) => new Set([...validos, ...conErrores]);
  return {
    etapas: unir(c.etapas.map((e) => e.datos.id), c.idsConErrores.etapas),
    unidades: unir(c.unidades.map((u) => u.datos.id), c.idsConErrores.unidades),
    subtemas: unir(c.subtemas.map((s) => s.datos.id), c.idsConErrores.subtemas),
    recursos: unir(c.recursos.map((r) => r.datos.id), c.idsConErrores.recursos),
    terminos: unir(c.terminos.map((t) => t.datos.id), c.idsConErrores.terminos),
  };
}

/* ---------- R1: ids únicos y con la convención ---------- */

export function regla1Ids(c: Contenido): Problema[] {
  const p: Problema[] = [];
  const mal = (archivo: string, id: string, mensaje: string) =>
    p.push(problema(ERROR, 'R1', archivo, id, mensaje));

  const unicos = (tipo: string, elementos: { id: string; archivo: string }[]) => {
    const vistos = new Map<string, string>();
    for (const { id, archivo } of elementos) {
      const anterior = vistos.get(id);
      if (anterior) mal(archivo, id, `Id de ${tipo} repetido: ya está usado en ${anterior}.`);
      else vistos.set(id, archivo);
    }
  };
  const ids = (lista: { archivo: string; datos: { id: string } }[]) =>
    lista.map((e) => ({ id: e.datos.id, archivo: e.archivo }));

  unicos('etapa', ids(c.etapas));
  unicos('unidad', ids(c.unidades));
  unicos('subtema', ids(c.subtemas));
  unicos('recurso', ids(c.recursos));
  unicos('término', ids(c.terminos));

  for (const { archivo, nombre, datos } of c.etapas) {
    if (!esIdDeEtapaValido(datos.id)) {
      mal(archivo, datos.id, 'El id de una etapa es "e" más un número, con una letra opcional (ej. e1, e4b).');
    }
    if (nombre !== datos.id) mal(archivo, datos.id, `El archivo se tiene que llamar "${datos.id}.md".`);
  }
  for (const { archivo, carpeta, datos } of c.unidades) {
    if (!esIdHijoDe(datos.id, datos.etapa)) {
      mal(archivo, datos.id, `El id de la unidad debe ser "${datos.etapa}-<nombre>": minúsculas, sin tildes ni espacios.`);
    }
    if (carpeta !== datos.id) mal(archivo, datos.id, `La carpeta "${carpeta}" debe llamarse igual que el id.`);
  }
  for (const { archivo, carpeta, datos } of c.subtemas) {
    if (!esIdHijoDe(datos.id, datos.unidad)) {
      mal(archivo, datos.id, `El id del subtema debe ser "${datos.unidad}-<nombre>": minúsculas, sin tildes ni espacios.`);
    }
    if (carpeta !== datos.id) mal(archivo, datos.id, `La carpeta "${carpeta}" debe llamarse igual que el id.`);
    for (const { id } of datos.referencias) {
      if (id !== undefined && !esIdValido(id)) {
        mal(archivo, datos.id, `El id de referencia "${id}" solo admite minúsculas sin tildes, números y guiones.`);
      }
    }
  }
  for (const { archivo, datos } of [...c.recursos, ...c.terminos]) {
    if (!esIdValido(datos.id)) {
      mal(archivo, datos.id, 'El id solo admite minúsculas sin tildes, números y guiones.');
    }
  }
  for (const { archivo, datos } of c.cuestionarios) {
    unicos('pregunta', datos.preguntas.map((q) => ({ id: q.id, archivo })));
    for (const pregunta of datos.preguntas) {
      for (const id of [pregunta.id, ...pregunta.opciones.map((o) => o.id)]) {
        if (!esIdValido(id)) {
          mal(archivo, pregunta.id, `El id "${id}" solo admite minúsculas sin tildes, números y guiones.`);
        }
      }
    }
  }
  return p;
}

/* ---------- R2: toda referencia existe ---------- */

export function regla2Referencias(c: Contenido): Problema[] {
  const p: Problema[] = [];
  const hay = idsExistentes(c);
  const mal = (archivo: string, id: string, mensaje: string) =>
    p.push(problema(ERROR, 'R2', archivo, id, mensaje));

  const exigir = (
    conjunto: Set<string>,
    referencias: string[],
    descripcion: string,
    archivo: string,
    id: string,
  ) => {
    for (const referencia of referencias) {
      if (!conjunto.has(referencia)) mal(archivo, id, `${descripcion} "${referencia}", que no existe.`);
    }
  };

  /** Marcas de término en textos que no son presentaciones ni el glosario. */
  const revisarTexto = (texto: string, archivo: string, id: string) =>
    exigir(hay.terminos, extraerMarcas(texto).terminos, 'El texto usa el término', archivo, id);

  for (const { archivo, datos, cuerpo } of c.etapas) {
    exigir(hay.etapas, datos.requiere, 'Requiere la etapa', archivo, datos.id);
    revisarTexto(`${cuerpo}\n${datos.pruebaDeEtapa}\n${datos.requisitoPrevioDePrueba ?? ''}`, archivo, datos.id);
  }
  for (const { archivo, datos, cuerpo } of c.unidades) {
    exigir(hay.etapas, [datos.etapa], 'Pertenece a la etapa', archivo, datos.id);
    exigir(hay.terminos, datos.terminos ?? [], 'Declara el término', archivo, datos.id);
    revisarTexto(cuerpo, archivo, datos.id);
  }
  for (const { archivo, carpetaUnidad, datos, cuerpo } of c.subtemas) {
    exigir(hay.unidades, [datos.unidad], 'Pertenece a la unidad', archivo, datos.id);
    if (datos.unidad !== carpetaUnidad) {
      mal(archivo, datos.id, `Declara la unidad "${datos.unidad}" pero está dentro de la carpeta "${carpetaUnidad}".`);
    }
    exigir(hay.subtemas, datos.requiere, 'Requiere el subtema', archivo, datos.id);
    exigir(hay.terminos, datos.terminos, 'Declara el término', archivo, datos.id);
    exigir(hay.recursos, datos.referencias.map((r) => r.recurso), 'Referencia el recurso', archivo, datos.id);
    revisarTexto([cuerpo, ...datos.consignas.map((x) => x.enunciado)].join('\n'), archivo, datos.id);
  }
  for (const { archivo, datos } of c.recursos) {
    exigir(hay.etapas, datos.etapas, 'Se asigna a la etapa', archivo, datos.id);
  }
  for (const { archivo, datos } of c.terminos) {
    exigir(hay.terminos, datos.vease, 'En "vease" figura el término', archivo, datos.id);
    exigir(hay.recursos, datos.fuentes, 'Cita como fuente el recurso', archivo, datos.id);
  }
  for (const { archivo, carpeta, datos } of c.cuestionarios) {
    exigir(hay.unidades, [datos.unidad], 'Es de la unidad', archivo, datos.unidad);
    if (datos.unidad !== carpeta) {
      mal(archivo, datos.unidad, `Declara la unidad "${datos.unidad}" pero está dentro de la carpeta "${carpeta}".`);
    }
    for (const pregunta of datos.preguntas) {
      const subtema = c.subtemas.find((s) => s.datos.id === pregunta.subtema);
      if (!hay.subtemas.has(pregunta.subtema)) {
        mal(archivo, pregunta.id, `La pregunta es del subtema "${pregunta.subtema}", que no existe.`);
      } else if (subtema && subtema.carpetaUnidad !== carpeta) {
        mal(archivo, pregunta.id, `El subtema "${pregunta.subtema}" es de otra unidad.`);
      }
    }
  }
  for (const presentacion of c.presentaciones) {
    const subtema = c.subtemas.find(
      (s) => s.carpetaUnidad === presentacion.carpetaUnidad && s.carpeta === presentacion.carpeta,
    );
    const marcas = extraerMarcas(presentacion.texto);
    exigir(hay.terminos, marcas.terminos, 'Usa el término', presentacion.archivo, presentacion.carpeta);
    if (!subtema) continue;
    const propias = new Set(subtema.datos.referencias.map(claveDeReferencia));
    for (const referencia of marcas.referencias) {
      if (propias.has(referencia)) continue;
      const conId = subtema.datos.referencias.filter((r) => r.recurso === referencia && r.id !== undefined);
      const sugerencia =
        conId.length > 0
          ? ` Ese recurso se cita con id propio: usá ${conId.map((r) => `{{ref:${r.id}}}`).join(' o ')}.`
          : '';
      mal(
        presentacion.archivo,
        subtema.datos.id,
        `Usa {{ref:${referencia}}}, pero "${referencia}" no está en las referencias del subtema.${sugerencia}`,
      );
    }
  }
  return p;
}

/* ---------- R3: prerrequisitos sin ciclos ---------- */

export function regla3Ciclos(c: Contenido): Problema[] {
  const p: Problema[] = [];
  for (const grupo of [c.etapas, c.subtemas] as const) {
    const porId = new Map(grupo.map((e) => [e.datos.id, e]));
    const grafo = new Map(grupo.map((e) => [e.datos.id, e.datos.requiere]));
    for (const ciclo of buscarCiclos(grafo)) {
      const primero = porId.get(ciclo[0]!)!;
      p.push(
        problema(
          ERROR,
          'R3',
          primero.archivo,
          ciclo[0]!,
          `Los prerrequisitos forman un ciclo: ${[...ciclo, ciclo[0]].join(' -> ')}.`,
        ),
      );
    }
  }
  return p;
}

/** Recorrido en profundidad: cada arista que vuelve al camino actual cierra un ciclo. */
export function buscarCiclos(grafo: ReadonlyMap<string, readonly string[]>): string[][] {
  const ciclos: string[][] = [];
  const terminados = new Set<string>();
  const camino: string[] = [];

  const visitar = (nodo: string) => {
    if (terminados.has(nodo)) return;
    const posicion = camino.indexOf(nodo);
    if (posicion !== -1) {
      ciclos.push(camino.slice(posicion));
      return;
    }
    camino.push(nodo);
    for (const siguiente of grafo.get(nodo) ?? []) {
      if (grafo.has(siguiente)) visitar(siguiente);
    }
    camino.pop();
    terminados.add(nodo);
  };

  for (const nodo of grafo.keys()) visitar(nodo);
  return ciclos;
}

/* ---------- R4 (C1): subtemas de unidades parciales y escritas completos ---------- */

export function regla4SubtemasCompletos(c: Contenido): Problema[] {
  const p: Problema[] = [];
  for (const subtema of c.subtemas) {
    const unidad = unidadDeCarpeta(c, subtema.carpetaUnidad);
    if (!exigeSubtemasCompletos(unidad)) continue;
    const { id } = subtema.datos;
    const falta = (mensaje: string) => p.push(problema(ERROR, 'R4', subtema.archivo, id, mensaje));

    if (!presentacionDe(c, subtema)) falta('Falta la presentación (presentacion.md en la misma carpeta).');
    if (subtema.datos.referencias.length === 0) falta('Necesita al menos 1 referencia.');
    if (subtema.datos.consignas.length === 0) falta('Necesita al menos 1 consigna.');

    const cuestionario = c.cuestionarios.find((q) => q.carpeta === subtema.carpetaUnidad);
    // Si el cuestionario existe pero tiene errores de forma, ya se informaron.
    const ilegible = !cuestionario && c.carpetasConCuestionario.has(subtema.carpetaUnidad);
    if (!ilegible && !cuestionario?.datos.preguntas.some((q) => q.subtema === id)) {
      falta('Necesita al menos 1 pregunta en el cuestionario de su unidad.');
    }
  }
  for (const unidad of c.unidades) {
    if (unidad.datos.contenido !== 'planificada') continue;
    if (c.subtemas.some((s) => s.carpetaUnidad === unidad.carpeta)) {
      p.push(
        problema(
          AVISO,
          'R4',
          unidad.archivo,
          unidad.datos.id,
          'La unidad figura como "planificada" pero ya tiene subtemas: no se les exigen las reglas de contenido. ¿Falta pasarla a "parcial" o "escrita"?',
        ),
      );
    }
  }
  return p;
}

/* ---------- R5 (C1): lo que necesita cada unidad según su contenido ---------- */

export function regla5Unidades(c: Contenido): Problema[] {
  const p: Problema[] = [];
  for (const { archivo, carpeta, datos, cuerpo } of c.unidades) {
    if (datos.contenido === 'planificada') continue;
    const falta = (mensaje: string) => p.push(problema(ERROR, 'R5', archivo, datos.id, mensaje));
    if (!cuerpo.trim()) {
      falta(`Una unidad ${datos.contenido} necesita descripción (el texto debajo de los metadatos).`);
    }
    // Los términos y el cuestionario del conjunto recién se exigen a las escritas.
    if (datos.contenido !== 'escrita') continue;
    if (datos.terminos.length === 0) falta('Una unidad escrita necesita al menos un término en "terminos".');
    if (!c.carpetasConCuestionario.has(carpeta)) falta('Una unidad escrita necesita cuestionario.yaml.');
  }
  return p;
}

/* ---------- R6: no citar partes sin verificar ---------- */

export function regla6PartesVerificadas(c: Contenido): Problema[] {
  const p: Problema[] = [];
  for (const { archivo, datos } of c.subtemas) {
    datos.referencias.forEach((referencia, indice) => {
      const donde = `Referencia ${indice + 1} (${referencia.recurso})`;
      if (!referencia.parteVerificada && referencia.parteTipo !== 'completo') {
        p.push(
          problema(
            ERROR,
            'R6',
            archivo,
            datos.id,
            `${donde}: con parteVerificada: false solo se admite parteTipo: completo (tiene "${referencia.parteTipo}"). No se citan partes sin verificar.`,
          ),
        );
      }
      if (referencia.parteTipo !== 'completo' && !referencia.parte) {
        p.push(
          problema(ERROR, 'esquema', archivo, datos.id, `${donde}: falta "parte" (obligatoria salvo con parteTipo: completo).`),
        );
      }
    });
  }
  return p;
}

/* ---------- R7: antigüedad de las verificaciones ---------- */

/** La obligatoriedad de `verificadoEn` la exige el esquema (se informa como R7). */
export function regla7Verificacion(c: Contenido, { hoy }: OpcionesDeValidacion): Problema[] {
  const p: Problema[] = [];
  const hoyEnUtc = Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  for (const { archivo, datos } of c.recursos) {
    const dias = Math.round((hoyEnUtc - Date.parse(`${datos.verificadoEn}T00:00:00Z`)) / 86_400_000);
    if (dias > DIAS_DE_VIGENCIA) {
      p.push(
        problema(
          AVISO,
          'R7',
          archivo,
          datos.id,
          `Se verificó el ${datos.verificadoEn}, hace ${dias} días (más de ${DIAS_DE_VIGENCIA}). Conviene volver a comprobarlo.`,
        ),
      );
    }
  }
  return p;
}

/* ---------- R8 (C6): términos de las presentaciones declarados ---------- */

export function regla8TerminosDeclarados(c: Contenido): Problema[] {
  const p: Problema[] = [];
  for (const subtema of c.subtemas) {
    const presentacion = presentacionDe(c, subtema);
    if (!presentacion) continue;
    const { id, terminos } = subtema.datos;
    const usados = extraerMarcas(presentacion.texto).terminos;
    for (const termino of usados) {
      if (!terminos.includes(termino)) {
        p.push(
          problema(ERROR, 'R8', presentacion.archivo, id, `Usa {{t:${termino}}} pero "${termino}" no está en "terminos" de subtema.md.`),
        );
      }
    }
    for (const termino of terminos) {
      if (!usados.includes(termino)) {
        p.push(
          problema(AVISO, 'R8', subtema.archivo, id, `Declara el término "${termino}" y la presentación no lo usa.`),
        );
      }
    }
  }
  return p;
}

/* ---------- R9 (C7): términos referidos dentro del glosario ---------- */

export function regla9Glosario(c: Contenido): Problema[] {
  const p: Problema[] = [];
  const existentes = idsExistentes(c).terminos;
  for (const { archivo, datos } of c.terminos) {
    for (const termino of extraerMarcas(`${datos.definicion}\n${datos.ejemplo}`).terminos) {
      if (!existentes.has(termino)) {
        p.push(
          problema(ERROR, 'R9', archivo, datos.id, `La definición o el ejemplo usa {{t:${termino}}}, que no está en el glosario.`),
        );
      }
    }
  }
  return p;
}

/* ---------- R10 (C2): una unidad revisada no tiene borradores ---------- */

export function regla10Revision(c: Contenido): Problema[] {
  const p: Problema[] = [];
  for (const { archivo, carpeta, datos } of c.unidades) {
    if (datos.estadoRevision !== 'revisada') continue;
    const borradores = c.subtemas
      .filter((s) => s.carpetaUnidad === carpeta && s.datos.estadoRevision === 'borrador')
      .map((s) => s.datos.id);
    if (borradores.length > 0) {
      p.push(
        problema(ERROR, 'R10', archivo, datos.id, `La unidad está "revisada" pero tiene subtemas en borrador: ${borradores.join(', ')}.`),
      );
    }
  }
  return p;
}

/* ---------- R11 (C3 y C4): calidad de las preguntas ---------- */

export function regla11Preguntas(c: Contenido): Problema[] {
  const p: Problema[] = [];
  for (const { archivo, carpeta, datos } of c.cuestionarios) {
    const { preguntas } = datos;

    for (const pregunta of preguntas) {
      for (const { mensaje } of problemasDePregunta(pregunta)) {
        p.push(problema(ERROR, 'R11', archivo, pregunta.id, mensaje));
      }
      const desbalance = opcionesDesbalanceadas(pregunta);
      if (desbalance) {
        const { corta, larga } = desbalance;
        p.push(
          problema(
            ERROR,
            'R11',
            archivo,
            pregunta.id,
            `La opción "${larga.id}" (${longitudDeOpcion(larga.texto)} caracteres) mide más del doble que la "${corta.id}" (${longitudDeOpcion(corta.texto)}).`,
          ),
        );
      }
      if (pregunta.opciones.some((o) => o.id === pregunta.correcta && o.error)) {
        p.push(problema(AVISO, 'R11', archivo, pregunta.id, 'La opción correcta tiene el campo "error"; sobra.'));
      }
    }

    const unidad = unidadDeCarpeta(c, carpeta);
    if (!exigeSubtemasCompletos(unidad)) continue;
    const escrita = esEscrita(unidad);
    const total = preguntas.length;

    // C4: la regla del 40 % es error en una unidad escrita y aviso en una parcial.
    const largas = preguntas.filter(correctaEsLaMasLarga);
    // Más del 40 %  <=>  largas / total > 2 / 5, sin decimales.
    if (largas.length * 5 > total * 2) {
      const porcentaje = Math.round((largas.length / total) * 100);
      p.push(
        problema(
          escrita ? ERROR : AVISO,
          'R11',
          archivo,
          datos.unidad,
          `La respuesta correcta es la opción más larga en ${largas.length} de ${total} preguntas (${porcentaje} %); el máximo es 40 %. Preguntas: ${largas.map((q) => q.id).join(', ')}.`,
        ),
      );
    }

    // C4 (v1.1.5): cada subtema escrito tiene al menos 3 preguntas (error también en una unidad parcial).
    for (const subtema of c.subtemas.filter((s) => s.carpetaUnidad === carpeta)) {
      const propias = preguntas.filter((q) => q.subtema === subtema.datos.id).length;
      if (propias < PREGUNTAS_POR_SUBTEMA) {
        p.push(
          problema(
            ERROR,
            'R11',
            archivo,
            subtema.datos.id,
            `El subtema tiene ${propias} preguntas asociadas; necesita al menos ${PREGUNTAS_POR_SUBTEMA}.`,
          ),
        );
      }
    }

    // Las demás reglas sobre el conjunto solo valen para unidades `escrita` (C1).
    if (!escrita) continue;

    const subtemasDeLaUnidad = c.subtemas.filter((s) => s.carpetaUnidad === carpeta);
    const maximo = maximoDePreguntas(subtemasDeLaUnidad.length);
    if (total < MINIMO_DE_PREGUNTAS || total > maximo) {
      p.push(
        problema(
          ERROR,
          'R11',
          archivo,
          datos.unidad,
          `El cuestionario tiene ${total} preguntas; deben ser entre ${MINIMO_DE_PREGUNTAS} y ${maximo} (máximo: el mayor entre ${MAXIMO_BASE_DE_PREGUNTAS} y ${PREGUNTAS_POR_SUBTEMA} por subtema escrito; esta unidad tiene ${subtemasDeLaUnidad.length}).`,
        ),
      );
    }

    const deRecuerdo = preguntas.filter((q) => q.tipo === 'recuerdo').length;
    if (deRecuerdo * 3 > total) {
      p.push(
        problema(AVISO, 'R11', archivo, datos.unidad, `${deRecuerdo} de ${total} preguntas son de puro recuerdo (más de un tercio).`),
      );
    }
    const sinTipo = preguntas.filter((q) => !q.tipo).map((q) => q.id);
    if (sinTipo.length > 0) {
      p.push(
        problema(
          AVISO,
          'R11',
          archivo,
          datos.unidad,
          `Sin el campo "tipo" (razonamiento o recuerdo) no se puede controlar la proporción de recuerdo. Preguntas: ${sinTipo.join(', ')}.`,
        ),
      );
    }
  }
  return p;
}

/* ---------- R12 (C11): diapositivas y explicación ampliada ---------- */

export function regla12Presentaciones(c: Contenido): Problema[] {
  const p: Problema[] = [];
  for (const subtema of c.subtemas) {
    const presentacion = presentacionDe(c, subtema);
    if (!presentacion || !exigeSubtemasCompletos(unidadDeCarpeta(c, subtema.carpetaUnidad))) continue;
    const { id, minutosEstimados } = subtema.datos;
    const informar = (gravedad: Problema['gravedad'], mensaje: string) =>
      p.push(problema(gravedad, 'R12', presentacion.archivo, id, mensaje));

    const { diapositivas, lineasVacias } = analizarPresentacion(presentacion.texto);

    if (lineasVacias.length > 0) {
      informar(AVISO, `Hay diapositivas vacías (líneas ${lineasVacias.join(', ')}); no se cuentan.`);
    }
    if (diapositivas.length < MINIMO_DE_DIAPOSITIVAS) {
      informar(ERROR, `Tiene ${diapositivas.length} diapositivas; el mínimo es ${MINIMO_DE_DIAPOSITIVAS}.`);
    }
    // La primera es la portada y la última el cierre.
    const sinNota = diapositivas
      .map((d, indice) => ({ ...d, numero: indice + 1 }))
      .slice(1, -1)
      .filter((d) => d.nota === null);
    if (sinNota.length > 0) {
      const lista = sinNota.map((d) => `${d.numero} (línea ${d.linea})`).join(', ');
      informar(AVISO, `Diapositivas de contenido sin "Note:" (explicación ampliada): ${lista}.`);
    }
    const estimado = estimarMinutos(diapositivas);
    if (estimado > minutosEstimados / 2) {
      informar(
        AVISO,
        `La presentación se estima en ${estimado.toFixed(1)} min y supera la mitad de minutosEstimados (${minutosEstimados / 2} de ${minutosEstimados}). Conviene partir el subtema.`,
      );
    }
  }
  return p;
}

/* ---------- C12: subtemas obligatorios y planificados ---------- */

export function reglaC12Planificados(c: Contenido): Problema[] {
  const p: Problema[] = [];
  for (const { archivo, datos } of c.etapas) {
    if (datos.subtemasPlanificados === null) continue;
    const obligatorios = c.subtemas.filter(
      (s) => !s.datos.opcional && unidadDeCarpeta(c, s.carpetaUnidad)?.datos.etapa === datos.id,
    );
    if (obligatorios.length > datos.subtemasPlanificados) {
      const ids = obligatorios.map((s) => s.datos.id).join(', ');
      p.push(
        problema(
          ERROR,
          'C12',
          archivo,
          datos.id,
          `La etapa tiene ${obligatorios.length} subtemas obligatorios escritos y "subtemasPlanificados" es ${datos.subtemasPlanificados} (${ids}). Corregí la cantidad o marcá alguno con "opcional: true".`,
        ),
      );
    }
  }
  return p;
}

/* ---------- C13: recursos sin verificar ---------- */

export function reglaC13Verificados(c: Contenido): Problema[] {
  const p: Problema[] = [];
  const estados = new Map(c.recursos.map((r) => [r.datos.id, r.datos.estadoVerificacion]));
  for (const { archivo, datos } of c.subtemas) {
    for (const recurso of new Set(datos.referencias.map((r) => r.recurso))) {
      const estado = estados.get(recurso);
      const sinParteVerificada = datos.referencias.some(
        (r) => r.recurso === recurso && (!r.parteVerificada || r.parteTipo === 'completo'),
      );
      if (estado === 'no-verificado') {
        p.push(
          problema(ERROR, 'C13', archivo, datos.id, `Cita el recurso "${recurso}", que está "no-verificado": no se puede citar hasta verificarlo.`),
        );
      } else if (estado === 'parcial' && sinParteVerificada) {
        p.push(
          problema(
            AVISO,
            'C13',
            archivo,
            datos.id,
            `Cita el recurso "${recurso}", verificado solo en parte ("parcial"), sin una parte verificada (parteVerificada: false o parteTipo: completo). Comprobá que lo que se lee esté entre lo verificado.`,
          ),
        );
      }
    }
  }
  return p;
}

/* ---------- C15: acceso de los recursos (ADR 009) ---------- */

/**
 * Una referencia obligatoria no puede ser a un recurso de pago ni de acceso sin verificar.
 * Una opcional a un recurso de pago es válida (la pantalla la marca).
 */
export function reglaC15Acceso(c: Contenido): Problema[] {
  const p: Problema[] = [];
  const accesos = new Map(c.recursos.map((r) => [r.datos.id, r.datos.acceso]));
  for (const { archivo, datos } of c.subtemas) {
    datos.referencias.forEach((referencia, indice) => {
      const acceso = accesos.get(referencia.recurso);
      if (!referencia.obligatoria || acceso === undefined || acceso === 'gratuito') return;
      const motivo = acceso === 'pago' ? 'es de pago' : 'tiene el acceso sin verificar';
      p.push(
        problema(
          ERROR,
          'C15',
          archivo,
          datos.id,
          `Referencia ${indice + 1} (${referencia.recurso}): es obligatoria y el recurso ${motivo}. Una lectura obligatoria tiene que ser gratuita: pasala a opcional o elegí otra fuente.`,
        ),
      );
    });
  }
  return p;
}

/* ---------- C16: plan de subtemas de la unidad (ADR 010) ---------- */

/**
 * (a) Todo subtema escrito figura en el plan de su unidad con el mismo id (y la unidad con subtemas
 *     escritos tiene plan). (b) `requiere` del plan apunta a ids del plan o a subtemas escritos.
 * (c) Si todas las unidades de la etapa tienen plan, `subtemasPlanificados` es la suma de los planes.
 * (d) Ids propios de la unidad y sin repetir en ningún plan; el `orden` de un subtema escrito es su
 *     posición en el plan, sin saltos. (e) Título distinto entre el plan y el subtema escrito: aviso.
 */
export function reglaC16PlanDeSubtemas(c: Contenido): Problema[] {
  const p: Problema[] = [];
  const mal = (archivo: string, id: string, mensaje: string) => p.push(problema(ERROR, 'C16', archivo, id, mensaje));
  const idsEscritos = new Set(c.subtemas.map((s) => s.datos.id));
  const idsDelPlan = new Set(c.unidades.flatMap((u) => (u.datos.subtemasPlan ?? []).map((s) => s.id)));
  const vistos = new Map<string, string>();

  for (const unidad of c.unidades) {
    const { archivo, carpeta, datos } = unidad;
    const plan = datos.subtemasPlan;
    const escritos = c.subtemas.filter((s) => s.carpetaUnidad === carpeta);

    if (!plan) {
      for (const s of escritos) {
        mal(archivo, datos.id, `La unidad tiene el subtema escrito "${s.datos.id}" pero no declara "subtemasPlan": agregá el plan con todos sus subtemas.`);
      }
      continue;
    }

    plan.forEach((item, indice) => {
      if (!esIdHijoDe(item.id, datos.id)) {
        mal(archivo, datos.id, `El id "${item.id}" del plan debe ser "${datos.id}-<nombre>": minúsculas, sin tildes ni espacios.`);
      }
      const anterior = vistos.get(item.id);
      if (anterior) mal(archivo, datos.id, `El id "${item.id}" del plan está repetido (ya figura en ${anterior}).`);
      else vistos.set(item.id, archivo);
      for (const req of item.requiere) {
        if (req === item.id) mal(archivo, datos.id, `El subtema "${item.id}" del plan se requiere a sí mismo.`);
        else if (!idsDelPlan.has(req) && !idsEscritos.has(req)) {
          mal(archivo, datos.id, `El subtema "${item.id}" del plan requiere "${req}", que no está en ningún plan ni está escrito.`);
        }
      }
      const escrito = escritos.find((s) => s.datos.id === item.id);
      if (!escrito) return;
      if (escrito.datos.orden !== indice + 1) {
        mal(escrito.archivo, escrito.datos.id, `Su "orden" es ${escrito.datos.orden} y en el plan de la unidad ocupa el lugar ${indice + 1}: el orden va de 1 a ${plan.length} sin saltos.`);
      }
      if (escrito.datos.titulo !== item.titulo) {
        p.push(
          problema(
            AVISO,
            'C16',
            archivo,
            datos.id,
            `El título del plan ("${item.titulo}") no coincide con el del subtema escrito ("${escrito.datos.titulo}"). Actualizá el del plan: el escrito es el real.`,
          ),
        );
      }
    });

    const idsDeEstaUnidad = new Set(plan.map((s) => s.id));
    for (const s of escritos) {
      if (!idsDeEstaUnidad.has(s.datos.id)) {
        mal(s.archivo, s.datos.id, `El subtema está escrito pero no figura en el "subtemasPlan" de la unidad "${datos.id}" (con el mismo id).`);
      }
    }
  }

  for (const { archivo, datos } of c.etapas) {
    if (datos.subtemasPlanificados === null) continue;
    const unidades = c.unidades.filter((u) => u.datos.etapa === datos.id);
    if (unidades.length === 0 || !unidades.every((u) => u.datos.subtemasPlan)) continue;
    const suma = unidades.reduce((total, u) => total + (u.datos.subtemasPlan?.length ?? 0), 0);
    if (suma !== datos.subtemasPlanificados) {
      const detalle = unidades.map((u) => `${u.datos.id}: ${u.datos.subtemasPlan?.length}`).join(', ');
      mal(archivo, datos.id, `"subtemasPlanificados" es ${datos.subtemasPlanificados} y los planes de sus unidades suman ${suma} (${detalle}). Hacé coincidir los dos números.`);
    }
  }
  return p;
}

/* ---------- C14: ids de las referencias ---------- */

export function reglaC14IdsDeReferencia(c: Contenido): Problema[] {
  const p: Problema[] = [];
  const repetidos = (valores: string[]) => {
    const cuenta = new Map<string, number>();
    for (const valor of valores) cuenta.set(valor, (cuenta.get(valor) ?? 0) + 1);
    return [...cuenta].filter(([, total]) => total > 1);
  };

  for (const { archivo, datos } of c.subtemas) {
    const { referencias } = datos;
    const mal = (mensaje: string) => p.push(problema(ERROR, 'C14', archivo, datos.id, mensaje));

    for (const [recurso, total] of repetidos(referencias.map((r) => r.recurso))) {
      const sinId = referencias.filter((r) => r.recurso === recurso && r.id === undefined).length;
      if (sinId > 0) {
        mal(`Cita "${recurso}" ${total} veces y ${sinId} de esas referencias no ${sinId === 1 ? 'tiene' : 'tienen'} "id": cada una necesita el suyo.`);
      }
    }
    for (const [id, total] of repetidos(referencias.flatMap((r) => r.id ?? []))) {
      mal(`El id de referencia "${id}" está repetido ${total} veces en el subtema.`);
    }
    // Un id igual al recurso de otra referencia sin id haría ambiguo {{ref:...}}.
    for (const referencia of referencias) {
      const { id } = referencia;
      if (id === undefined) continue;
      const choca = referencias.some((o) => o !== referencia && o.id === undefined && o.recurso === id);
      // Si es el mismo recurso, ya lo informa la comprobación de citas repetidas.
      if (choca && referencia.recurso !== id) {
        mal(`El id de referencia "${id}" coincide con el recurso de otra referencia sin id: {{ref:${id}}} sería ambiguo.`);
      }
    }
  }
  return p;
}

/* ---------- Comprobaciones de forma que no tienen número ---------- */

export function reglasDeFormato(c: Contenido): Problema[] {
  const p: Problema[] = [];
  const marcas = (texto: string, archivo: string, id: string) => {
    for (const marca of extraerMarcas(texto).malformadas) {
      p.push(
        problema(ERROR, 'formato', archivo, id, `Marca mal escrita: "${marca}". Se escribe {{t:id}} o {{ref:id}}, sin espacios.`),
      );
    }
  };

  for (const { archivo, datos, cuerpo } of c.etapas) {
    if (!cuerpo.trim()) {
      p.push(problema(ERROR, 'esquema', archivo, datos.id, 'Falta el objetivo (el texto debajo de los metadatos).'));
    }
    marcas(`${cuerpo}\n${datos.pruebaDeEtapa}\n${datos.requisitoPrevioDePrueba ?? ''}`, archivo, datos.id);
  }
  for (const { archivo, datos, cuerpo } of c.unidades) marcas(cuerpo, archivo, datos.id);
  for (const { archivo, datos, cuerpo } of c.subtemas) {
    marcas([cuerpo, ...datos.consignas.map((x) => x.enunciado)].join('\n'), archivo, datos.id);
  }
  for (const { archivo, datos } of c.terminos) {
    marcas(`${datos.definicion}\n${datos.ejemplo}`, archivo, datos.id);
  }
  for (const { archivo, carpeta, texto } of c.presentaciones) {
    marcas(texto, archivo, carpeta);
    const { codigoSinCerrar } = analizarPresentacion(texto);
    if (codigoSinCerrar !== null) {
      p.push(
        problema(ERROR, 'formato', archivo, carpeta, `El bloque de código que empieza en la línea ${codigoSinCerrar} no se cierra.`),
      );
    }
    for (const { linea, mensaje } of analizarCuadros(texto).problemas) {
      p.push(problema(ERROR, 'formato', archivo, carpeta, `Línea ${linea}: ${mensaje}`));
    }
  }
  return p;
}

export function aplicarReglas(c: Contenido, opciones: OpcionesDeValidacion): Problema[] {
  return [
    ...regla1Ids(c),
    ...regla2Referencias(c),
    ...regla3Ciclos(c),
    ...regla4SubtemasCompletos(c),
    ...regla5Unidades(c),
    ...regla6PartesVerificadas(c),
    ...regla7Verificacion(c, opciones),
    ...regla8TerminosDeclarados(c),
    ...regla9Glosario(c),
    ...regla10Revision(c),
    ...regla11Preguntas(c),
    ...regla12Presentaciones(c),
    ...reglaC12Planificados(c),
    ...reglaC13Verificados(c),
    ...reglaC14IdsDeReferencia(c),
    ...reglaC15Acceso(c),
    ...reglaC16PlanDeSubtemas(c),
    ...reglasDeFormato(c),
  ];
}
