/**
 * Descarga y carga del progreso. Nada se reemplaza sin que el archivo pase la
 * validación entera y sin confirmar.
 */
import { fechaLocal } from '../lib/progreso/acciones.ts';
import { fechaLegible } from '../lib/progreso/textos.ts';
import {
  contarRegistros,
  exportarProgreso,
  leerImportacion,
  nombreDeArchivo,
  TAMANO_MAXIMO,
  totalDeRegistros,
  type Conteo,
  type IdsDelContenido,
} from '../lib/progreso/portatil.ts';
import type { DocumentoDeProgreso } from '../lib/progreso/tipos.ts';
import { progreso, publicarCambio } from './progreso-compartido.ts';

interface Mensaje {
  titulo: string;
  mensaje: string;
  notas?: string[];
  /** Con comparación, se pide confirmación. `origen` es de dónde vienen los registros nuevos. */
  comparacion?: { ahora: Conteo; archivo: Conteo; origen?: 'archivo' | 'copia' };
  /** Texto del botón que confirma (por defecto, reemplazar). */
  textoDeConfirmar?: string;
  confirmar?: () => void;
}

function iniciar(caja: HTMLElement) {
  const uno = <T extends HTMLElement = HTMLElement>(selector: string): T => caja.querySelector<T>(selector)!;
  const ids = JSON.parse(document.getElementById('ids-del-contenido')!.textContent!) as IdsDelContenido;
  const botonExportar = uno('[data-portatil-accion="exportar"]');
  const botonImportar = uno('[data-portatil-accion="importar"]');
  const botonRestaurar = uno('[data-portatil-accion="restaurar"]');
  const archivo = uno<HTMLInputElement>('[data-portatil-archivo]');
  const estado = uno('[data-portatil-estado]');
  const dialogo = uno<HTMLDialogElement>('[data-portatil-dialogo]');
  const cerrar = uno<HTMLButtonElement>('[data-portatil-cerrar]');
  const confirmar = uno<HTMLButtonElement>('[data-portatil-confirmar]');
  let alConfirmar: (() => void) | undefined;
  /** El botón que abrió el diálogo: ahí vuelve el foco al cerrarlo. */
  let origen = botonImportar;

  function mostrar({ titulo, mensaje, notas = [], comparacion, textoDeConfirmar, confirmar: accion }: Mensaje) {
    uno('[data-portatil-titulo]').textContent = titulo;
    uno('[data-portatil-mensaje]').textContent = mensaje;
    uno('[data-portatil-notas]').replaceChildren(
      ...notas.map((nota) => Object.assign(document.createElement('li'), { textContent: nota })),
    );
    const tabla = uno('[data-portatil-comparacion]');
    tabla.hidden = !comparacion;
    if (comparacion) {
      const deCopia = comparacion.origen === 'copia';
      uno('[data-portatil-titulo-archivo]').textContent = deCopia ? 'De la copia' : 'Del archivo';
      uno('[data-portatil-leyenda]').textContent = deCopia
        ? 'Registros que tenés ahora y registros de la copia'
        : 'Registros que tenés ahora y registros del archivo';
      for (const fila of tabla.querySelectorAll<HTMLElement>('[data-fila]')) {
        const clave = fila.dataset.fila as keyof Conteo;
        fila.querySelector('[data-columna="ahora"]')!.textContent = String(comparacion.ahora[clave]);
        fila.querySelector('[data-columna="archivo"]')!.textContent = String(comparacion.archivo[clave]);
      }
    }
    alConfirmar = accion;
    confirmar.hidden = !accion;
    confirmar.textContent = textoDeConfirmar ?? 'Reemplazar mi progreso';
    cerrar.textContent = accion ? 'Cancelar' : 'Cerrar';
    if (!dialogo.open) dialogo.showModal();
    // El foco empieza en la salida que no cambia nada.
    cerrar.focus();
  }

  const rechazar = (motivo: string) =>
    mostrar({ titulo: 'No se importó nada', mensaje: `${motivo} Tu progreso no cambió.` });

  function exportar() {
    origen = botonExportar;
    const { documento, aviso } = progreso.leer();
    estado.textContent = '';
    if (aviso?.tipo === 'ilegible') {
      mostrar({
        titulo: 'No se exportó nada',
        mensaje: 'El progreso guardado está dañado o es de otra versión y no se puede leer: el archivo saldría vacío.',
      });
      return;
    }
    const nombre = nombreDeArchivo(fechaLocal(new Date()));
    const direccion = URL.createObjectURL(new Blob([exportarProgreso(documento)], { type: 'application/json' }));
    Object.assign(document.createElement('a'), { href: direccion, download: nombre }).click();
    // Se libera después: el navegador necesita la dirección para empezar la descarga.
    setTimeout(() => URL.revokeObjectURL(direccion), 10_000);

    const registros = totalDeRegistros(contarRegistros(documento));
    const notas = [`Se descargó ${nombre} (registros: ${registros}).`];
    if (aviso?.tipo === 'parcial') notas.push(`No incluye lo que no se pudo leer (${aviso.descartados}).`);
    if (aviso?.tipo === 'bloqueado') notas.push('El navegador no deja guardar: solo incluye lo hecho en esta página.');
    estado.textContent = notas.join(' ');
  }

  /** Muestra u oculta "Restaurar copia anterior" según haya una copia guardada. */
  function actualizarRestaurar() {
    botonRestaurar.hidden = progreso.copia().tipo === 'ninguna';
  }

  function aplicar(
    documento: DocumentoDeProgreso,
    descartados: number,
    comparacion: Mensaje['comparacion'],
    sinCopia = false,
  ) {
    const { documento: anterior, aviso } = progreso.leer();
    const habiaAlgo = aviso === null && totalDeRegistros(contarRegistros(anterior)) > 0;
    const resultado = progreso.importar(documento, { sinCopia });
    if (resultado === 'sin-lugar-para-copia') {
      // Nada cambió: para seguir sin copia hace falta una confirmación explícita.
      mostrar({
        titulo: 'No hay lugar para la copia',
        mensaje:
          'No se pudo guardar la copia de tu progreso actual: el almacenamiento del navegador está lleno. Todavía no cambió nada. Si seguís sin copia, tu progreso actual se pierde y no vas a poder volver a él.',
        notas: ['Para conservarlo, cancelá y exportalo antes.'],
        ...(comparacion ? { comparacion } : {}),
        textoDeConfirmar: 'Reemplazar sin copia',
        confirmar: () => aplicar(documento, descartados, comparacion, true),
      });
      return;
    }
    if (resultado === 'no-guardado') {
      rechazar('No se pudo guardar: el almacenamiento del navegador está bloqueado o lleno.');
      return;
    }
    publicarCambio(progreso.leer());
    actualizarRestaurar();
    const notas = sinCopia
      ? ['No se guardó copia de tu progreso anterior.']
      : habiaAlgo
        ? ['Se guardó una copia de tu progreso anterior. Podés volver a ella con "Restaurar copia anterior".']
        : ['No había progreso sano para copiar; la copia anterior, si existía, se conserva.'];
    mostrar({
      titulo: 'Progreso importado',
      mensaje: `Registros importados: ${totalDeRegistros(contarRegistros(documento))}. Descartados por id inexistente: ${descartados}.`,
      notas,
    });
  }

  function restaurar() {
    origen = botonRestaurar;
    estado.textContent = '';
    const copia = progreso.copia();
    if (copia.tipo === 'ninguna') {
      actualizarRestaurar();
      rechazar('No hay una copia anterior guardada.');
      return;
    }
    if (copia.tipo === 'ilegible') {
      rechazar('La copia anterior está dañada o es de otra versión y no se puede restaurar.');
      return;
    }
    const { documento: actual, aviso } = progreso.leer();
    const notas = [
      'La copia no se borra: podés restaurarla otra vez. Lo que tenés ahora no se guarda en ningún lado; si querés conservarlo, cancelá y exportalo antes.',
    ];
    if (aviso?.tipo === 'ilegible' || aviso?.tipo === 'parcial') {
      notas.push('Lo guardado que no se pudo leer se copia aparte antes de reemplazarlo; no figura en la columna "Ahora".');
    }
    mostrar({
      titulo: '¿Restaurar la copia anterior?',
      mensaje: `Todo tu progreso actual se reemplaza por la copia guardada el ${fechaLegible(copia.fecha)}.`,
      comparacion: { ahora: contarRegistros(actual), archivo: contarRegistros(copia.documento), origen: 'copia' },
      notas,
      textoDeConfirmar: 'Restaurar la copia',
      confirmar: () => {
        const resultado = progreso.restaurarCopia();
        if (resultado !== 'ok') {
          rechazar(
            resultado === 'no-guardado'
              ? 'No se pudo guardar: el almacenamiento del navegador está bloqueado o lleno.'
              : 'La copia anterior ya no se puede restaurar.',
          );
          return;
        }
        publicarCambio(progreso.leer());
        mostrar({
          titulo: 'Copia restaurada',
          mensaje: `Registros restaurados: ${totalDeRegistros(contarRegistros(copia.documento))}.`,
          notas: ['La copia sigue guardada.'],
        });
      },
    });
  }

  async function importar(elegido: File) {
    if (elegido.size > TAMANO_MAXIMO) {
      rechazar('El archivo es demasiado grande para ser un progreso de este portal.');
      return;
    }
    let texto: string;
    try {
      texto = await elegido.text();
    } catch {
      rechazar('No se pudo leer el archivo.');
      return;
    }
    const leido = leerImportacion(texto, ids);
    if (!leido.ok) {
      rechazar(leido.motivo);
      return;
    }
    const { documento, descartados, ignorados } = leido;
    const { documento: actual, aviso } = progreso.leer();
    const nuevos = contarRegistros(documento);
    const notas = [`Registros a importar: ${totalDeRegistros(nuevos)}. Descartados por id inexistente: ${descartados}.`];
    if (ignorados.length > 0) {
      const resto = ignorados.length > 5 ? ` y ${ignorados.length - 5} más` : '';
      notas.push(`Se ignoran campos que este portal no usa: ${ignorados.slice(0, 5).join(', ')}${resto}.`);
    }
    if (aviso?.tipo === 'ilegible' || aviso?.tipo === 'parcial') {
      notas.push('Lo guardado que no se pudo leer se copia antes de reemplazarlo; no figura en la columna "Ahora".');
    }
    notas.push(
      'Se guarda una copia de tu progreso actual (si está sano) para poder volver con "Restaurar copia anterior". Si querés conservarlo para siempre, cancelá y exportalo antes.',
    );
    const comparacion = { ahora: contarRegistros(actual), archivo: nuevos };
    mostrar({
      titulo: '¿Reemplazar tu progreso?',
      mensaje: `Todo tu progreso actual se reemplaza por el del archivo "${elegido.name}".`,
      comparacion,
      notas,
      confirmar: () => aplicar(documento, descartados, comparacion),
    });
  }

  botonExportar.addEventListener('click', exportar);
  botonRestaurar.addEventListener('click', restaurar);
  botonImportar.addEventListener('click', () => {
    origen = botonImportar;
    estado.textContent = '';
    // Así se puede volver a elegir el mismo archivo.
    archivo.value = '';
    archivo.click();
  });
  archivo.addEventListener('change', () => {
    const elegido = archivo.files?.[0];
    if (elegido) void importar(elegido);
  });
  cerrar.addEventListener('click', () => dialogo.close());
  confirmar.addEventListener('click', () => {
    const accion = alConfirmar;
    alConfirmar = undefined;
    accion?.();
  });
  dialogo.addEventListener('close', () => {
    alConfirmar = undefined;
    origen.focus();
  });

  actualizarRestaurar();
  caja.hidden = false;
}

const caja = document.querySelector<HTMLElement>('[data-portatil]');
if (caja) {
  try {
    iniciar(caja);
  } catch (error) {
    // Sin los botones el resto del portal sigue funcionando.
    console.error(error);
  }
}
