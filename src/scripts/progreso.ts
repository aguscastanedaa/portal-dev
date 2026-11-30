/**
 * Completa en el navegador los valores que dependen del progreso. El HTML ya
 * trae los valores iniciales: si algo falla, la página se sigue leyendo.
 */
import { aprobarPrueba, deshacerAprobacion, fechaLocal } from '../lib/progreso/acciones.ts';
import { almacenDelNavegador, crearProgreso, textoDeAviso, type Lectura } from '../lib/progreso/almacenamiento.ts';
import type { EtapaDeCatalogo } from '../lib/progreso/catalogo.ts';
import {
  avanceDeEtapa,
  avanceGlobal,
  estadoDeEtapa,
  estadoDeUnidad,
  fechaDeAprobacion,
  listaParaLaPrueba,
  requisitosPendientes,
} from '../lib/progreso/derivar.ts';
import {
  fechaLegible,
  NOMBRE_DE_ESTADO_DE_ETAPA,
  porcentaje,
  rotuloDeUnidad,
  textoDeAvance,
} from '../lib/progreso/textos.ts';
import { CLAVE_DE_PROGRESO } from '../lib/progreso/tipos.ts';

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

function mostrar(catalogo: EtapaDeCatalogo[], { documento, aviso }: Lectura) {
  mostrarAviso(aviso ? textoDeAviso(aviso) : '');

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
      escribir(`[data-estado-unidad="${unidad.id}"]`, rotuloDeUnidad(unidad.contenido, estadoDeUnidad(unidad, documento)));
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
  const progreso = crearProgreso(almacenDelNavegador(window));

  const actualizar = () => mostrar(catalogo, progreso.leer());
  actualizar();

  // Al volver con "Atrás" o si el progreso cambia en otra pestaña.
  window.addEventListener('pageshow', actualizar);
  window.addEventListener('storage', (evento) => {
    if (evento.key === null || evento.key === CLAVE_DE_PROGRESO) actualizar();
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
