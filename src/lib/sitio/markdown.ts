/**
 * Convierte a HTML un Markdown que no se muestra con `render()` de Astro (campos
 * de metadatos y diapositivas), con el mismo procesador que Astro usa por
 * defecto (ver ADR 003).
 */
import { satteri } from '@astrojs/markdown-satteri';
import { analizarPresentacion, reemplazarMarcas, type TipoDeMarca } from '../contenido/presentacion.ts';
import { ajustarHtml, type Ajustes } from './html.ts';
import { textoLiteral } from './lectura.ts';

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

export interface DiapositivaLista {
  numero: number;
  html: string;
  /** Explicación ampliada, si la diapositiva la tiene. */
  notaHtml: string | null;
}

export async function prepararDiapositivas(presentacion: string, nombrar: Nombrador): Promise<DiapositivaLista[]> {
  const { diapositivas } = analizarPresentacion(presentacion);
  return Promise.all(
    diapositivas.map(async ({ visible, nota }, indice) => {
      const numero = indice + 1;
      return {
        numero,
        html: await fragmentoAHtml(visible, nombrar, { prefijo: `d${numero}-`, bajar: 1, minimo: 3 }),
        notaHtml:
          nota === null
            ? null
            : await fragmentoAHtml(nota, nombrar, { prefijo: `n${numero}-`, bajar: 2, minimo: 4 }),
      };
    }),
  );
}
