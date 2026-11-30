/** Decisiones del visor: teclado, posición de la definición y anuncio (M3). */
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import {
  accionDeTecla,
  anuncioDeDiapositiva,
  ubicarVentana,
  type Contexto,
  type DatosDeVentana,
} from '../src/lib/visor/logica.ts';

const libre: Contexto = { enCampo: false, enZonaDesplazable: false, ventanaAbierta: false, maximizado: false };
const con = (cambios: Partial<Contexto>): Contexto => ({ ...libre, ...cambios });

describe('atajos de teclado', () => {
  test('flechas, N y Esc', () => {
    assert.equal(accionDeTecla({ key: 'ArrowLeft' }, libre), 'anterior');
    assert.equal(accionDeTecla({ key: 'ArrowRight' }, libre), 'siguiente');
    assert.equal(accionDeTecla({ key: 'n' }, libre), 'explicacion');
    assert.equal(accionDeTecla({ key: 'N', shiftKey: true }, libre), 'explicacion');
    assert.equal(accionDeTecla({ key: 'Escape' }, con({ maximizado: true })), 'salir');
  });

  test('Esc sin maximizar no hace nada', () => {
    assert.equal(accionDeTecla({ key: 'Escape' }, libre), null);
  });

  test('en un campo no actúan las flechas ni N', () => {
    for (const key of ['ArrowLeft', 'ArrowRight', 'n']) {
      assert.equal(accionDeTecla({ key }, con({ enCampo: true })), null, key);
    }
  });

  test('con Ctrl, Alt o la tecla del sistema no interviene', () => {
    for (const modificador of ['ctrlKey', 'altKey', 'metaKey']) {
      for (const key of ['ArrowLeft', 'ArrowRight', 'n', 'Escape']) {
        assert.equal(accionDeTecla({ key, [modificador]: true }, con({ maximizado: true })), null, `${modificador} ${key}`);
      }
    }
  });

  test('en un bloque que se desplaza, las flechas lo desplazan; N sigue andando', () => {
    const c = con({ enZonaDesplazable: true });
    assert.equal(accionDeTecla({ key: 'ArrowRight' }, c), null);
    assert.equal(accionDeTecla({ key: 'n' }, c), 'explicacion');
  });

  test('Shift+flecha queda para seleccionar texto', () => {
    assert.equal(accionDeTecla({ key: 'ArrowRight', shiftKey: true }, libre), null);
  });

  test('con una definición abierta, Esc no sale de maximizar', () => {
    const c = con({ ventanaAbierta: true, maximizado: true });
    for (const key of ['Escape', 'ArrowRight', 'n']) assert.equal(accionDeTecla({ key }, c), null, key);
  });

  test('otras teclas no hacen nada', () => {
    for (const key of ['a', ' ', 'Enter', 'ArrowDown', 'Tab', 'f']) assert.equal(accionDeTecla({ key }, libre), null, key);
  });
});

describe('dónde se muestra la definición', () => {
  const pantalla = { ancho: 390, alto: 780 };
  const ventana = { ancho: 358, alto: 200 };
  const ubicar = (datos: Partial<DatosDeVentana> & Pick<DatosDeVentana, 'boton'>) =>
    ubicarVentana({ controles: null, pantalla, ventana, ...datos });
  /** Alto que ocupa de verdad. */
  const ocupa = (u: { top: number; maxHeight: number }, alto = ventana.alto) => ({
    top: u.top,
    bottom: u.top + Math.min(alto, u.maxHeight),
  });
  const seSuperponen = (a: { top: number; bottom: number }, b: { top: number; bottom: number }) =>
    a.top < b.bottom && b.top < a.bottom;

  test('debajo del término cuando entra', () => {
    const u = ubicar({ boton: { top: 100, bottom: 120, left: 40 } });
    assert.equal(u.top, 128);
    assert.equal(u.left, 24, 'no se sale por la derecha');
  });

  test('arriba cuando abajo están los controles', () => {
    const controles = { top: 500, bottom: 620 };
    const boton = { top: 440, bottom: 460, left: 20 };
    const u = ubicar({ boton, controles });
    assert.equal(ocupa(u).bottom, boton.top - 8);
    assert.ok(!seSuperponen(ocupa(u), controles));
  });

  test('debajo del término si está después de los controles', () => {
    const controles = { top: 100, bottom: 220 };
    const u = ubicar({ boton: { top: 240, bottom: 260, left: 20 }, controles });
    assert.equal(u.top, 268);
  });

  test('con poco alto, se achica y se desplaza por dentro', () => {
    const controles = { top: 330, bottom: 450 };
    const u = ubicar({ boton: { top: 200, bottom: 220, left: 20 }, controles, ventana: { ancho: 358, alto: 600 } });
    assert.ok(u.maxHeight >= 160);
    assert.ok(!seSuperponen(ocupa(u, 600), controles), JSON.stringify(u));
    assert.ok(u.top >= 8 && ocupa(u, 600).bottom <= pantalla.alto - 8);
  });

  test('nunca tapa los controles ni se sale de la pantalla, esté donde esté el término', () => {
    for (const altoDeVentana of [120, 300, 900]) {
      for (let controlesEn = 0; controlesEn <= 660; controlesEn += 30) {
        const controles = { top: controlesEn, bottom: controlesEn + 120 };
        for (let botonEn = 0; botonEn <= 760; botonEn += 20) {
          const boton = { top: botonEn, bottom: botonEn + 20, left: 300 };
          // Un término no puede estar encima de los controles.
          if (seSuperponen(boton, controles)) continue;
          const u = ubicarVentana({ boton, controles, pantalla, ventana: { ancho: 358, alto: altoDeVentana } });
          const caso = `ventana ${altoDeVentana}, controles ${controlesEn}, término ${botonEn}: ${JSON.stringify(u)}`;
          const lugar = ocupa(u, altoDeVentana);
          assert.ok(!seSuperponen(lugar, controles), caso);
          assert.ok(lugar.top >= 8 && lugar.bottom <= pantalla.alto - 8, caso);
          assert.ok(u.maxHeight >= Math.min(altoDeVentana, 160), caso);
          assert.ok(u.left >= 8 && u.left + 358 <= pantalla.ancho - 8, caso);
        }
      }
    }
  });
});

test('el anuncio dice la posición y el título', () => {
  assert.equal(anuncioDeDiapositiva(3, 12, '  Una\n tabla '), 'Diapositiva 3 de 12: Una tabla');
  assert.equal(anuncioDeDiapositiva(1, 12, ''), 'Diapositiva 1 de 12');
});
