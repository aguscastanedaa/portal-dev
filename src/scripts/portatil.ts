/**
 * Descarga y carga del progreso. Nada se reemplaza sin que el archivo pase la
 * validación entera y sin confirmar.
 */
import { fechaLocal } from '../lib/progreso/acciones.ts';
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
  /** Con comparación, se pide confirmación. */
  comparacion?: { ahora: Conteo; archivo: Conteo };
  confirmar?: () => void;
}

function iniciar(caja: HTMLElement) {
  const uno = <T extends HTMLElement = HTMLElement>(selector: string): T => caja.querySelector<T>(selector)!;
  const ids = JSON.parse(document.getElementById('ids-del-contenido')!.textContent!) as IdsDelContenido;
  const botonExportar = uno('[data-portatil-accion="exportar"]');
  const botonImportar = uno('[data-portatil-accion="importar"]');
  const archivo = uno<HTMLInputElement>('[data-portatil-archivo]');
  const estado = uno('[data-portatil-estado]');
  const dialogo = uno<HTMLDialogElement>('[data-portatil-dialogo]');
  const cerrar = uno<HTMLButtonElement>('[data-portatil-cerrar]');
  const confirmar = uno<HTMLButtonElement>('[data-portatil-confirmar]');
  let alConfirmar: (() => void) | undefined;
  /** El botón que abrió el diálogo: ahí vuelve el foco al cerrarlo. */
  let origen = botonImportar;

  function mostrar({ titulo, mensaje, notas = [], comparacion, confirmar: accion }: Mensaje) {
    uno('[data-portatil-titulo]').textContent = titulo;
    uno('[data-portatil-mensaje]').textContent = mensaje;
    uno('[data-portatil-notas]').replaceChildren(
      ...notas.map((nota) => Object.assign(document.createElement('li'), { textContent: nota })),
    );
    const tabla = uno('[data-portatil-comparacion]');
    tabla.hidden = !comparacion;
    if (comparacion) {
      for (const fila of tabla.querySelectorAll<HTMLElement>('[data-fila]')) {
        const clave = fila.dataset.fila as keyof Conteo;
        fila.querySelector('[data-columna="ahora"]')!.textContent = String(comparacion.ahora[clave]);
        fila.querySelector('[data-columna="archivo"]')!.textContent = String(comparacion.archivo[clave]);
      }
    }
    alConfirmar = accion;
    confirmar.hidden = !accion;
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

  function aplicar(documento: DocumentoDeProgreso, descartados: number) {
    if (!progreso.reemplazar(documento)) {
      rechazar('No se pudo guardar: el almacenamiento del navegador está bloqueado o lleno.');
      return;
    }
    publicarCambio(progreso.leer());
    mostrar({
      titulo: 'Progreso importado',
      mensaje: `Registros importados: ${totalDeRegistros(contarRegistros(documento))}. Descartados por id inexistente: ${descartados}.`,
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
    notas.push('Si querés conservar lo que tenés ahora, cancelá y exportalo antes.');
    mostrar({
      titulo: '¿Reemplazar tu progreso?',
      mensaje: `Todo tu progreso actual se reemplaza por el del archivo "${elegido.name}".`,
      comparacion: { ahora: contarRegistros(actual), archivo: nuevos },
      notas,
      confirmar: () => aplicar(documento, descartados),
    });
  }

  botonExportar.addEventListener('click', exportar);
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
