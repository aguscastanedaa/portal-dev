/**
 * Convierte la lista de preguntas del HTML en un cuestionario de una pregunta
 * por vez. Todo lo que se escribe en la página entra como texto, no como HTML.
 */
import {
  alcanceATexto,
  avanzar,
  corregir,
  mezclarOpciones,
  nuevaSemilla,
  nuevoIntento,
  preguntasDelAlcance,
  responder,
  respuestaDe,
  resultadoDe,
  type Alcance,
  type Intento,
  type Pregunta,
  type Resultado,
} from '../lib/cuestionario/logica.ts';
import { fechaLocal, registrarIntento } from '../lib/progreso/acciones.ts';
import { progreso, publicarCambio } from './progreso-compartido.ts';

interface Datos {
  unidad: string;
  preguntas: Pregunta[];
  subtemas: Record<string, { titulo: string; ruta: string }>;
}

function iniciar(app: HTMLElement) {
  const uno = <T extends HTMLElement = HTMLElement>(selector: string, raiz: ParentNode = app): T => {
    const elemento = raiz.querySelector<T>(selector);
    if (!elemento) throw new Error(`Falta ${selector} en el cuestionario`);
    return elemento;
  };

  const datos = JSON.parse(uno('[data-datos]').textContent!) as Datos;
  const { subtemas } = datos;
  // Las preguntas del alcance elegido; hasta elegir, todas.
  let preguntas: Pregunta[] = datos.preguntas;
  let alcance: Alcance = { tipo: 'unidad' };

  const vistaDeAlcance = uno('[data-vista="alcance"]');
  const formularioDeAlcance = uno<HTMLFormElement>('[data-formulario-alcance]');
  const subtemasDelAlcance = uno('[data-subtemas-del-alcance]');
  const vistaDePregunta = uno('[data-vista="pregunta"]');
  const vistaDeResultado = uno('[data-vista="resultado"]');
  const posicion = uno('[data-posicion]', vistaDePregunta);
  const formulario = uno<HTMLFormElement>('[data-formulario]');
  const opciones = uno('[data-opciones]');
  const falta = uno('[data-falta]');
  const confirmar = uno<HTMLButtonElement>('[data-confirmar]');
  const correccion = uno('[data-correccion]');
  const continuar = uno<HTMLButtonElement>('[data-continuar]');
  const anuncio = uno('[data-anuncio]');
  const plantilla = (nombre: string) =>
    uno<HTMLTemplateElement>(`template[data-plantilla="${nombre}"]`).content.firstElementChild!.cloneNode(true) as HTMLElement;

  let intento: Intento = nuevoIntento(nuevaSemilla());

  function mostrarPregunta() {
    const pregunta = preguntas[intento.indice]!;
    const numero = intento.indice + 1;
    posicion.textContent = `Pregunta ${numero} de ${preguntas.length} · opción múltiple · solo repaso`;
    uno('[data-barra]', vistaDePregunta).style.width = `${(numero / preguntas.length) * 100}%`;
    uno('[data-enunciado]', vistaDePregunta).textContent = pregunta.enunciado;
    opciones.replaceChildren(
      ...mezclarOpciones(pregunta.opciones, intento.semilla, pregunta.id).map((opcion) => {
        const item = plantilla('opcion');
        uno<HTMLInputElement>('input', item).value = opcion.id;
        uno('[data-texto]', item).textContent = opcion.texto;
        return item;
      }),
    );
    falta.hidden = true;
    confirmar.hidden = false;
    correccion.hidden = true;
    anuncio.textContent = '';
    vistaDeResultado.hidden = true;
    vistaDeAlcance.hidden = true;
    vistaDePregunta.hidden = false;
  }

  /** Bloquea las opciones, marca la elegida y la correcta y muestra el porqué. */
  function mostrarCorreccion() {
    const pregunta = preguntas[intento.indice]!;
    const { acerto, elegida, correcta, error, explicacion } = corregir(pregunta, respuestaDe(intento, pregunta.id)!);

    for (const input of opciones.querySelectorAll('input')) {
      input.disabled = true;
      const esElegida = input.value === elegida.id;
      const esCorrecta = input.value === correcta.id;
      if (!esElegida && !esCorrecta) continue;
      const etiqueta = input.closest('label')!;
      etiqueta.dataset.estado = esCorrecta ? 'correcta' : 'incorrecta';
      uno('[data-marca]', etiqueta).textContent = esCorrecta
        ? esElegida
          ? '✓ Tu respuesta: correcta'
          : '✓ Respuesta correcta'
        : '✗ Tu respuesta: incorrecta';
    }

    const veredicto = acerto ? 'Respuesta correcta' : 'Respuesta incorrecta';
    uno('[data-veredicto]', correccion).textContent = `${acerto ? '✓' : '✗'} ${veredicto}`;
    uno('[data-bloque-error]', correccion).hidden = error === null;
    uno('[data-error]', correccion).textContent = error ?? '';
    uno('[data-explicacion]', correccion).textContent = explicacion;
    continuar.textContent = intento.indice + 1 < preguntas.length ? 'Siguiente pregunta' : 'Ver el resultado';
    confirmar.hidden = true;
    correccion.hidden = false;
    anuncio.textContent = [
      `${veredicto}.`,
      error === null ? '' : `Error de razonamiento de tu opción: ${error}`,
      `Explicación: ${explicacion}`,
    ]
      .filter(Boolean)
      .join(' ');
    continuar.focus();
  }

  function descripcionDelAlcance(): string {
    return alcance.tipo === 'unidad' ? 'toda la unidad' : `solo ${subtemas[alcance.subtema]!.titulo}`;
  }

  function mostrarResultado(resultado: Resultado) {
    const { aciertos, total, fallas } = resultado;
    uno('[data-puntaje]').textContent = `Resultado: ${aciertos} de ${total} ${total === 1 ? 'acierto' : 'aciertos'}`;
    uno('[data-sin-fallas]').hidden = fallas.length > 0;
    uno('[data-con-fallas]').hidden = fallas.length === 0;
    uno('[data-fallas]').replaceChildren(
      ...fallas.map((falla) => {
        const item = plantilla('falla');
        uno('[data-enunciado]', item).textContent = `${falla.numero}. ${falla.enunciado}`;
        uno('[data-elegida]', item).textContent = falla.elegida.texto;
        uno('[data-error]', item).textContent = falla.error;
        uno('[data-correcta]', item).textContent = falla.correcta.texto;
        uno('[data-explicacion]', item).textContent = falla.explicacion;
        const enlace = uno<HTMLAnchorElement>('[data-subtema]', item);
        const subtema = subtemas[falla.subtema]!;
        enlace.href = subtema.ruta;
        enlace.textContent = `Repasar: ${subtema.titulo}`;
        return item;
      }),
    );
    uno('[data-alcance-elegido]').textContent = `Alcance: ${descripcionDelAlcance()}.`;
    anuncio.textContent = '';
    vistaDePregunta.hidden = true;
    vistaDeResultado.hidden = false;
  }

  /** Solo se guardan los intentos terminados. */
  function guardar({ aciertos, total, fallas }: Resultado) {
    const lectura = progreso.cambiar((documento) =>
      registrarIntento(documento, datos.unidad, {
        fecha: fechaLocal(new Date()),
        aciertos,
        total,
        semilla: intento.semilla,
        alcance: alcanceATexto(alcance),
        falladas: fallas.map((f) => f.pregunta),
      }),
    );
    // Si falla, el aviso de arriba de la página explica por qué.
    publicarCambio(lectura);
    uno('[data-guardado]').textContent = lectura.aviso
      ? 'Este intento no se pudo guardar.'
      : 'Intento guardado en tu historial.';
  }

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const pregunta = preguntas[intento.indice]!;
    if (respuestaDe(intento, pregunta.id) !== undefined) return;
    const elegida = opciones.querySelector<HTMLInputElement>('input:checked');
    if (!elegida) {
      falta.hidden = false;
      opciones.querySelector('input')!.focus();
      return;
    }
    falta.hidden = true;
    intento = responder(intento, pregunta, elegida.value);
    mostrarCorreccion();
  });

  opciones.addEventListener('change', () => (falta.hidden = true));

  continuar.addEventListener('click', () => {
    intento = avanzar(intento, preguntas);
    if (intento.terminado) {
      const resultado = resultadoDe(preguntas, intento);
      guardar(resultado);
      mostrarResultado(resultado);
      uno('[data-puntaje]').focus();
    } else {
      mostrarPregunta();
      posicion.focus();
    }
  });

  /** Vuelve a elegir qué responder. */
  function mostrarAlcance() {
    vistaDePregunta.hidden = true;
    vistaDeResultado.hidden = true;
    vistaDeAlcance.hidden = false;
    anuncio.textContent = '';
    uno('#titulo-alcance').focus();
  }

  /** Muestra u oculta la lista de subtemas según la opción elegida. */
  function actualizarAlcance() {
    const solo = formularioDeAlcance.querySelector<HTMLInputElement>('input[name="alcance"]:checked')?.value === 'subtema';
    subtemasDelAlcance.hidden = !solo;
  }

  formularioDeAlcance.addEventListener('change', actualizarAlcance);
  formularioDeAlcance.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const solo = formularioDeAlcance.querySelector<HTMLInputElement>('input[name="alcance"]:checked')?.value === 'subtema';
    const subtema = formularioDeAlcance.querySelector<HTMLInputElement>('input[name="subtema"]:checked')?.value;
    try {
      alcance = solo && subtema !== undefined ? { tipo: 'subtema', subtema } : { tipo: 'unidad' };
      preguntas = preguntasDelAlcance(datos.preguntas, alcance);
      intento = nuevoIntento(nuevaSemilla());
      mostrarPregunta();
      anuncio.textContent = `Cuestionario de ${descripcionDelAlcance()}: ${preguntas.length} ${preguntas.length === 1 ? 'pregunta' : 'preguntas'}.`;
      posicion.focus();
    } catch (error) {
      // Igual que si falla al iniciar: se vuelve a la lista de preguntas, con el aviso.
      console.error(error);
      volverALaLista(app);
    }
  });

  uno<HTMLButtonElement>('[data-cambiar-alcance]').addEventListener('click', mostrarAlcance);

  uno<HTMLButtonElement>('[data-repetir]').addEventListener('click', () => {
    intento = nuevoIntento(nuevaSemilla());
    mostrarPregunta();
    posicion.focus();
  });

  // Quien llega desde un subtema puede volver a él.
  const desde = new URLSearchParams(location.search).get('desde');
  if (desde !== null && Object.hasOwn(subtemas, desde)) {
    const volver = uno<HTMLAnchorElement>('[data-volver-subtema]');
    volver.href = subtemas[desde]!.ruta;
    volver.textContent = 'Volver al subtema';
    volver.hidden = false;
  }

  uno('[data-lista]').hidden = true;
  actualizarAlcance();
  vistaDeAlcance.hidden = false;
}

/** Si algo falla, el cuestionario deja de ser interactivo y queda la lista completa de preguntas. */
function volverALaLista(app: HTMLElement) {
  for (const vista of app.querySelectorAll<HTMLElement>('[data-vista]')) vista.hidden = true;
  const lista = app.querySelector<HTMLElement>('[data-lista]');
  const aviso = app.querySelector<HTMLElement>('[data-fallo]');
  if (lista) lista.hidden = false;
  if (aviso) aviso.hidden = false;
}

for (const app of document.querySelectorAll<HTMLElement>('[data-cuestionario-app]')) {
  try {
    iniciar(app);
  } catch (error) {
    console.error(error);
    volverALaLista(app);
  }
}
