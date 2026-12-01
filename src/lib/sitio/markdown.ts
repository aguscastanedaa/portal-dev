/**
 * Convierte a HTML un Markdown que no se muestra con `render()` de Astro (campos
 * de metadatos y diapositivas), con el mismo procesador que Astro usa por
 * defecto (ver ADR 003). Todo ocurre al compilar, no en el navegador.
 */
import { satteri } from '@astrojs/markdown-satteri';
import { analizarCuadros, convertirCuadros } from '../contenido/cuadros.ts';
import { analizarPresentacion, reemplazarMarcas, type TipoDeMarca } from '../contenido/presentacion.ts';
import { ajustarHtml, type Ajustes } from './html.ts';
import { textoLiteral } from './lectura.ts';
import { apartarMarcas, colocarMarcas, type Colocadas, type Resolutor } from './marcas.ts';

// Sin coloreado de código: el tema por defecto no llega a contraste AA (ADR 004).
const procesador = satteri().createRenderer({ syntaxHighlight: false });

export async function markdownAHtml(markdown: string): Promise<string> {
  return (await (await procesador).render(markdown)).code;
}

type Nombrador = (tipo: TipoDeMarca, id: string) => string;

/** Markdown con marcas -> HTML listo para insertar. Los nombres se ven como texto simple. */
export async function fragmentoAHtml(markdown: string, nombrar: Nombrador, ajustes: Ajustes): Promise<string> {
  const conNombres = reemplazarMarcas(markdown, (tipo, id) => textoLiteral(nombrar(tipo, id)));
  return ajustarHtml(await markdownAHtml(conNombres), ajustes);
}

/** Como `fragmentoAHtml`, pero los términos abren su definición y las referencias enlazan a su ficha. */
export async function fragmentoConMarcas(markdown: string, resolutor: Resolutor, ajustes: Ajustes): Promise<Colocadas> {
  const { problemas } = analizarCuadros(markdown);
  if (problemas.length > 0) {
    const detalle = problemas.map(({ linea, mensaje }) => `línea ${linea} de ese texto: ${mensaje}`).join(' ');
    throw new Error(`${resolutor.origen}: cuadro destacado mal formado. ${detalle}`);
  }
  const { markdown: conHuecos, marcas } = apartarMarcas(markdown);
  return colocarMarcas(convertirCuadros(ajustarHtml(await markdownAHtml(conHuecos), ajustes)), marcas, resolutor);
}

export interface Diapositiva {
  /** HTML visible en la diapositiva. */
  html: string;
  /** HTML de la explicación ampliada, o `null` si no tiene `Note:`. */
  nota: string | null;
}

export interface PresentacionLista {
  diapositivas: Diapositiva[];
  /** Términos con botón, sin repetir, en orden de aparición. */
  terminos: string[];
}

/* El visor usa <section> para cada diapositiva: las de adentro (notas al pie) pasan a <div>. */
const sinSecciones = (html: string) => html.replace(/<(\/?)section(?=[\s>])/g, '<$1div');

export async function prepararDiapositivas(presentacion: string, resolutor: Resolutor): Promise<PresentacionLista> {
  const { diapositivas } = analizarPresentacion(presentacion);
  const listas = await Promise.all(
    diapositivas.map(async ({ visible, nota }, indice) => {
      const numero = indice + 1;
      const en = { ...resolutor, origen: `${resolutor.origen}, diapositiva ${numero}` };
      return {
        visible: await fragmentoConMarcas(visible, en, { prefijo: `d${numero}-`, bajar: 1, minimo: 3 }),
        nota:
          nota === null
            ? null
            : await fragmentoConMarcas(nota, en, { prefijo: `n${numero}-`, bajar: 2, minimo: 4 }),
      };
    }),
  );
  return {
    diapositivas: listas.map(({ visible, nota }) => ({
      html: sinSecciones(visible.html),
      nota: nota === null ? null : sinSecciones(nota.html),
    })),
    terminos: [...new Set(listas.flatMap(({ visible, nota }) => [...visible.terminos, ...(nota?.terminos ?? [])]))],
  };
}
