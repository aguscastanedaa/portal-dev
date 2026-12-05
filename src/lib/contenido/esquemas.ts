/**
 * Esquemas Zod del contenido: esquema-de-contenido.md v0.2, sección 4,
 * con las modificaciones C1 a C11 de la ESPECIFICACION_v1.1 (que prevalecen).
 *
 * Los usan `src/content.config.ts` (Astro) y `scripts/validar.ts`.
 * Acá se define la FORMA de los datos; las reglas que cruzan archivos
 * (referencias, ciclos, calidad) están en `scripts/validador/reglas.ts`.
 */
import { z } from 'astro/zod';
import { problemasDePregunta } from './preguntas.ts';

export const PROFUNDIDADES = ['P', 'F', 'C'] as const;
export const ESTADOS_REVISION_UNIDAD = ['borrador', 'revisada'] as const;
export const ESTADOS_REVISION_SUBTEMA = ['borrador', 'revisado'] as const;
/** C1. `parcial`: se está escribiendo; se exige completo cada subtema que ya exista. */
export const CONTENIDOS_DE_UNIDAD = ['planificada', 'parcial', 'escrita'] as const;
export const TIPOS_DE_PARTE = ['capitulo', 'seccion', 'paginas', 'minutos', 'clase', 'completo'] as const;
export const TIPOS_DE_CONSIGNA = ['explicar', 'dibujar', 'predecir', 'romper', 'implementar'] as const;
export const TIPOS_DE_RECURSO = ['libro', 'curso', 'documentacion', 'video', 'rfc', 'repositorio'] as const;
export const IDIOMAS = ['es', 'en'] as const;
export const ESTADOS_DE_VERIFICACION = ['verificado', 'parcial', 'no-verificado'] as const;
/** ADR 009: lo que se vio al abrir la fuente (reemplaza al campo `costo`, eliminado en M6 parte A5). */
export const ACCESOS = ['gratuito', 'pago', 'no-verificado'] as const;
export const TIPOS_DE_PREGUNTA = ['razonamiento', 'recuerdo'] as const;

/** Valor que admite `pruebaDeEtapa` mientras la prueba no esté escrita. */
export const PRUEBA_PENDIENTE = 'Pendiente de definir';

const texto = z.string().trim().min(1);
const listaDeIds = z.array(texto);
const listaDeTextos = z.array(texto);
const orden = z.number().int().nonnegative();

/** YAML convierte `2026-11-28` en fecha: se normaliza a texto AAAA-MM-DD. */
const fecha = z.preprocess(
  (valor) =>
    valor instanceof Date && !Number.isNaN(valor.getTime()) ? valor.toISOString().slice(0, 10) : valor,
  z.iso.date(),
);

export const esquemaEtapa = z.strictObject({
  id: texto,
  titulo: texto,
  orden,
  profundidad: z.enum(PROFUNDIDADES),
  requiere: listaDeIds,
  /** `null` significa "aún sin estimar". El campo es obligatorio. */
  horasEstimadas: z.number().positive().nullable(),
  /** C12: cantidad de subtemas obligatorios previstos, o `null` si no se definió. */
  subtemasPlanificados: z.number().int().positive().nullable(),
  /** Texto de la columna "Contenido" del Roadmap. */
  contenidoBreve: texto,
  pruebaDeEtapa: z.union([z.literal(PRUEBA_PENDIENTE), texto]),
  /**
   * C6 (ADR 012): lo que hay que tener hecho antes de empezar el reloj de la prueba (cuentas, claves, repositorios).
   * Markdown, opcional. La página lo muestra antes del texto de la prueba.
   */
  requisitoPrevioDePrueba: texto.optional(),
});

/**
 * M6 (ADR 010): un subtema del plan de la unidad, escrito o no. El orden de la lista es el orden del índice.
 * `requiere` son ids de otros subtemas del plan (o ya escritos). `minutos` es una estimación hasta que se escribe.
 */
export const esquemaSubtemaPlan = z.strictObject({
  id: texto,
  titulo: texto,
  /** Una o dos frases: qué se aprende. */
  alcance: texto,
  /** Lectura prevista (de la tabla de referencias), como línea aparte; opcional. */
  lectura: texto.optional(),
  nivel: z.enum(PROFUNDIDADES),
  minutos: z.number().int().positive(),
  requiere: listaDeIds,
});

const camposBaseDeUnidad = {
  id: texto,
  etapa: texto,
  titulo: texto,
  orden,
  /** Opcional: sin plan, la unidad muestra «Subtemas por definir». */
  subtemasPlan: z.array(esquemaSubtemaPlan).min(1).optional(),
};

/** C1: una unidad planificada solo exige id, etapa, título y orden. */
export const esquemaUnidad = z.discriminatedUnion('contenido', [
  z.strictObject({
    ...camposBaseDeUnidad,
    contenido: z.literal('planificada'),
    terminos: listaDeIds.optional(),
    estadoRevision: z.enum(ESTADOS_REVISION_UNIDAD).optional(),
  }),
  z.strictObject({
    ...camposBaseDeUnidad,
    contenido: z.literal('parcial'),
    /** Los términos de la unidad recién se exigen cuando pasa a `escrita`. */
    terminos: listaDeIds.optional(),
    estadoRevision: z.enum(ESTADOS_REVISION_UNIDAD),
  }),
  z.strictObject({
    ...camposBaseDeUnidad,
    contenido: z.literal('escrita'),
    terminos: listaDeIds,
    estadoRevision: z.enum(ESTADOS_REVISION_UNIDAD),
  }),
]);

export const esquemaReferencia = z.strictObject({
  /** C14: obligatorio si el subtema cita el mismo recurso más de una vez. */
  id: texto.optional(),
  recurso: texto,
  parteTipo: z.enum(TIPOS_DE_PARTE),
  /** Obligatoria salvo con `parteTipo: completo` (lo comprueba el validador). */
  parte: texto.optional(),
  parteVerificada: z.boolean(),
  obligatoria: z.boolean(),
  motivo: texto,
});

export const esquemaConsigna = z.strictObject({
  tipo: z.enum(TIPOS_DE_CONSIGNA),
  enunciado: texto,
});

export const esquemaSubtema = z.strictObject({
  id: texto,
  unidad: texto,
  titulo: texto,
  /** Lo muestra la tarjeta del subtema (especificación 5.5). */
  resumen: texto,
  orden,
  nivel: z.enum(PROFUNDIDADES),
  /** C12: los subtemas de profundización no cuentan para el avance. */
  opcional: z.boolean().default(false),
  requiere: listaDeIds,
  terminos: listaDeIds,
  minutosEstimados: z.number().int().positive(),
  referencias: z.array(esquemaReferencia),
  consignas: z.array(esquemaConsigna),
  estadoRevision: z.enum(ESTADOS_REVISION_SUBTEMA),
});

/** `presentacion.md` no lleva metadatos: todo es contenido de las diapositivas. */
export const esquemaPresentacion = z.strictObject({});

export const esquemaRecurso = z.strictObject({
  id: texto,
  titulo: texto,
  autor: texto,
  tipo: z.enum(TIPOS_DE_RECURSO),
  url: z.url({ protocol: /^https?$/ }),
  /** Idioma del sitio de la fuente, si se comprobó; se muestra junto al enlace. */
  idioma: z.enum(IDIOMAS).optional(),
  /** ADR 009: acceso comprobado al abrir la fuente. Obligatorio. */
  acceso: z.enum(ACCESOS),
  /** Solo texto comprobado, por ejemplo «gratis con registro». */
  accesoNota: texto.optional(),
  licencia: texto.optional(),
  /** Texto libre; si no se comprobó, `no-verificado`. */
  nivel: texto,
  cubre: listaDeTextos.optional(),
  noCubre: listaDeTextos.optional(),
  etapas: listaDeIds,
  estadoVerificacion: z.enum(ESTADOS_DE_VERIFICACION),
  verificadoEn: fecha,
  notas: texto.optional(),
});

export const esquemaTermino = z.strictObject({
  id: texto,
  termino: texto,
  definicion: texto,
  ejemplo: texto,
  vease: listaDeIds.default([]),
  alias: listaDeTextos.default([]),
  fuentes: listaDeIds.default([]),
});

export const esquemaOpcion = z.strictObject({
  id: texto,
  texto,
  /** C3: obligatorio en las opciones incorrectas. */
  error: texto.optional(),
});

export const esquemaPregunta = z.strictObject({
  id: texto,
  subtema: texto,
  enunciado: texto,
  /** Permite el aviso de C4 sobre preguntas de puro recuerdo. */
  tipo: z.enum(TIPOS_DE_PREGUNTA).optional(),
  opciones: z.array(esquemaOpcion),
  correcta: texto,
  explicacion: texto.optional(),
});

/** Solo la forma. El validador aplica las reglas aparte para informar todos los errores juntos. */
export const esquemaCuestionarioBase = z.strictObject({
  unidad: texto,
  preguntas: z.array(esquemaPregunta),
});

/** Forma más reglas por pregunta (4 opciones, una correcta, explicación y C3). */
export const esquemaCuestionario = esquemaCuestionarioBase.superRefine((cuestionario, contexto) => {
  cuestionario.preguntas.forEach((pregunta, indice) => {
    for (const problema of problemasDePregunta(pregunta)) {
      contexto.addIssue({
        code: 'custom',
        path: ['preguntas', indice, ...problema.campo],
        message: `Pregunta "${pregunta.id}": ${problema.mensaje}`,
      });
    }
  });
});

export type Etapa = z.infer<typeof esquemaEtapa>;
export type Unidad = z.infer<typeof esquemaUnidad>;
export type SubtemaPlan = z.infer<typeof esquemaSubtemaPlan>;
export type Referencia = z.infer<typeof esquemaReferencia>;
export type Subtema = z.infer<typeof esquemaSubtema>;
export type Recurso = z.infer<typeof esquemaRecurso>;
export type Termino = z.infer<typeof esquemaTermino>;
export type Pregunta = z.infer<typeof esquemaPregunta>;
export type Cuestionario = z.infer<typeof esquemaCuestionarioBase>;
