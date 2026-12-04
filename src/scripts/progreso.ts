/**
 * Completa en el navegador los valores que dependen del progreso. El HTML ya
 * trae los valores iniciales: si algo falla, la página se sigue leyendo.
 */
import {
  aprobarPrueba,
  cambiarEstadoDeSubtema,
  deshacerAprobacion,
  fechaLocal,
} from '../lib/progreso/acciones.ts';
import { textoDeAviso, type Lectura } from '../lib/progreso/almacenamiento.ts';
import type { EtapaDeCatalogo } from '../lib/progreso/catalogo.ts';
import {
  avanceDeEtapa,
  avanceGlobal,
  estadoDeEtapa,
  estadoDeSubtema,
  fechaDeAprobacion,
  fechaDeEstadoDeSubtema,
  intentosDe,
  listaParaLaPrueba,
  mejoresPorAlcance,
  requisitosPendientes,
} from '../lib/progreso/derivar.ts';
import {
  fechaLegible,
  NOMBRE_DE_ESTADO_DE_ETAPA,
  NOMBRE_DE_ESTADO_DE_SUBTEMA,
  porcentaje,
  rotuloDeUnidad,
  textoDeMejor,
  textoDeAvance,
  textoDeIntento,
} from '../lib/progreso/textos.ts';
import { CLAVE_DE_PROGRESO, ESTADOS_DE_SUBTEMA, type DocumentoDeProgreso } from '../lib/progreso/tipos.ts';
import { CAMBIO_DE_PROGRESO, progreso } from './progreso-compartido.ts';

const todos = (selector: string, raiz: ParentNode = document) => [...raiz.querySelectorAll<HTMLElement>(selector)];

const escribir = (selector: string, texto: string, raiz: ParentNode = document) => {
  // Solo si cambia, para que los lectores de pantalla no repitan lo mismo.
  for (const elemento of todos(selector, raiz)) {
    if (elemento.textContent !== texto) elemento.textContent = texto;
  }
};

const mostrarSi = (selector: string, visible: boolean, raiz: ParentNode = document) => {
  for (const elemento of todos(selector, raiz)) elemento.hidden = !visible;
};

const llenar = (selector: string, fraccion: number, raiz: ParentNode = document) => {
  for (const elemento of todos(selector, raiz)) elemento.style.width = `${fraccion * 100}%`;
};

function mostrarAviso(texto: string) {
  mostrarSi('[data-aviso-progreso]', texto !== '');
  escribir('[data-aviso-progreso] p', texto);
}

/** Estado de cada subtema en tarjetas y requisitos, y el selector de su página. */
function mostrarSubtemas(documento: DocumentoDeProgreso) {
  for (const elemento of todos('[data-estado-subtema]')) {
    const texto = NOMBRE_DE_ESTADO_DE_SUBTEMA[estadoDeSubtema(documento, elemento.dataset.estadoSubtema!)];
    if (elemento.textContent !== texto) elemento.textContent = texto;
  }
  for (const caja of todos('[data-selector-subtema]')) {
    const id = caja.dataset.selectorSubtema!;
    const estado = estadoDeSubtema(documento, id);
    for (const opcion of caja.querySelectorAll<HTMLInputElement>('input[type="radio"]')) {
      opcion.checked = opcion.value === estado;
    }
    mostrarSi('fieldset', true, caja);
    const fecha = fechaDeEstadoDeSubtema(documento, id);
    mostrarSi('[data-fecha-subtema]', fecha !== null, caja);
    escribir('[data-fecha-subtema]', fecha ? `Marcado el ${fechaLegible(fecha)}.` : '', caja);
  }
}

/** Mejor, último e historial del cuestionario de una unidad (especificación 5.5). */
function mostrarCuestionarios(documento: DocumentoDeProgreso) {
  for (const caja of todos('[data-historial]')) {
    const intentos = intentosDe(documento, caja.dataset.historial!);
    const titulos = JSON.parse(caja.dataset.subtemas ?? '{}') as Record<string, string>;
    const hay = intentos.length > 0;
    mostrarSi('[data-sin-intentos]', !hay, caja);
    mostrarSi('[data-con-intentos]', hay, caja);
    // Un mejor resultado por alcance: toda la unidad y cada subtema por separado.
    caja.querySelector('[data-mejores]')?.replaceChildren(
      ...mejoresPorAlcance(intentos, Object.keys(titulos)).map((m) =>
        Object.assign(document.createElement('li'), { textContent: textoDeMejor(m, titulos) }),
      ),
    );
    escribir('[data-ultimo]', hay ? textoDeIntento(intentos.at(-1)!, titulos) : '', caja);
    escribir('[data-cantidad]', String(intentos.length), caja);
    // Del más nuevo al más viejo.
    caja.querySelector('[data-intentos]')?.replaceChildren(
      ...[...intentos]
        .reverse()
        .map((intento) => Object.assign(document.createElement('li'), { textContent: textoDeIntento(intento, titulos) })),
    );
  }
}

function mostrar(catalogo: EtapaDeCatalogo[], { documento, aviso }: Lectura) {
  mostrarAviso(aviso ? textoDeAviso(aviso) : '');
  mostrarSubtemas(documento);
  mostrarCuestionarios(documento);

  const global = avanceGlobal(catalogo, documento);
  escribir('[data-global="porcentaje"]', porcentaje(global.fraccion));
  llenar('[data-global="barra"]', global.fraccion);

  for (const etapa of catalogo) {
    escribir(`[data-estado-etapa="${etapa.id}"]`, NOMBRE_DE_ESTADO_DE_ETAPA[estadoDeEtapa(etapa, documento)]);

    const avance = avanceDeEtapa(etapa, documento);
    for (const caja of todos(`[data-avance="${etapa.id}"]`)) {
      escribir('[data-campo="texto"]', textoDeAvance(avance), caja);
      llenar('[data-campo="barra"]', avance.fraccion, caja);
    }

    for (const unidad of etapa.unidades) {
      escribir(`[data-estado-unidad="${unidad.id}"]`, rotuloDeUnidad(unidad, documento));
    }

    const pendientes = requisitosPendientes(etapa, documento);
    for (const caja of todos(`[data-requisitos-de="${etapa.id}"]`)) {
      for (const requisito of etapa.requiere) {
        const falta = pendientes.includes(requisito);
        mostrarSi(`[data-requisito="${requisito}"] [data-si="pendiente"]`, falta, caja);
        mostrarSi(`[data-requisito="${requisito}"] [data-si="aprobada"]`, !falta, caja);
      }
      mostrarSi('[data-si="alguno-pendiente"]', pendientes.length > 0, caja);
    }

    const fecha = fechaDeAprobacion(documento, etapa.id);
    for (const caja of todos(`[data-prueba="${etapa.id}"]`)) {
      escribir('[data-campo="estado"]', fecha ? `Aprobada el ${fechaLegible(fecha)}` : 'Pendiente', caja);
      mostrarSi('[data-accion="aprobar"]', fecha === null, caja);
      mostrarSi('[data-accion="deshacer"]', fecha !== null, caja);
      mostrarSi('[data-campo="lista"]', listaParaLaPrueba(etapa, documento), caja);
    }
  }
}

function iniciar() {
  const catalogo = JSON.parse(document.getElementById('catalogo')!.textContent!) as EtapaDeCatalogo[];

  const actualizar = () => mostrar(catalogo, progreso.leer());
  actualizar();

  // Al volver con "Atrás" o si el progreso cambia en otra pestaña.
  window.addEventListener('pageshow', actualizar);
  window.addEventListener('storage', (evento) => {
    if (evento.key === null || evento.key === CLAVE_DE_PROGRESO) actualizar();
  });

  // Cambios hechos por otro script de la página (la diapositiva vista).
  document.addEventListener(CAMBIO_DE_PROGRESO, (evento) => mostrar(catalogo, (evento as CustomEvent<Lectura>).detail));

  // Selector de estado de un subtema: se guarda al elegir.
  document.addEventListener('change', (evento) => {
    const opcion = evento.target as HTMLInputElement;
    const caja = opcion.closest<HTMLElement>('[data-selector-subtema]');
    const estado = ESTADOS_DE_SUBTEMA.find((e) => e === opcion.value);
    if (!caja || !estado) return;
    const id = caja.dataset.selectorSubtema!;
    mostrar(
      catalogo,
      progreso.cambiar((documento) => cambiarEstadoDeSubtema(documento, id, estado, fechaLocal(new Date()))),
    );
  });

  document.addEventListener('click', (evento) => {
    const boton = (evento.target as Element).closest<HTMLButtonElement>('button[data-accion]');
    const caja = boton?.closest<HTMLElement>('[data-prueba]');
    if (!boton || !caja) return;
    const etapa = caja.dataset.prueba!;
    const aprobar = boton.dataset.accion === 'aprobar';
    mostrar(
      catalogo,
      progreso.cambiar((documento) =>
        aprobar ? aprobarPrueba(documento, etapa, fechaLocal(new Date())) : deshacerAprobacion(documento, etapa),
      ),
    );
    // El botón usado se oculta: el foco pasa al que lo reemplaza.
    caja.querySelector<HTMLElement>(`button[data-accion="${aprobar ? 'deshacer' : 'aprobar'}"]`)?.focus();
  });
}

try {
  iniciar();
} catch (error) {
  console.error(error);
  mostrarAviso('No se pudo mostrar tu progreso. Ves los valores iniciales; el contenido se puede leer igual.');
}
