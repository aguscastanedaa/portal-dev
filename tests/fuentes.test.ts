import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { enlaceAFuente, enlaceExterno, ICONO_EXTERNO } from '../src/lib/sitio/fuentes.ts';
import { buscarCita } from '../src/lib/sitio/lectura.ts';

describe('enlaces al sitio original', () => {
  test('"Abrir la fuente": otra pestaña, rel seguro, ícono oculto y nombre completo', () => {
    const html = enlaceAFuente({ url: 'https://ejemplo.org/a?x=1&y=2', titulo: 'Libro <de> "prueba"', idioma: 'en' });
    assert.match(html, /^<a class="fuente" href="https:\/\/ejemplo\.org\/a\?x=1&amp;y=2" target="_blank" rel="noopener noreferrer">/);
    assert.match(html, /Abrir la fuente \(en inglés\)<\/span>/);
    assert.match(html, /<span class="solo-lectores"> de «Libro &lt;de&gt; "prueba"»\. Se abre en una pestaña nueva\.<\/span>/);
    assert.ok(html.includes(ICONO_EXTERNO));
    assert.match(ICONO_EXTERNO, /aria-hidden="true"/);
    assert.doesNotMatch(html, /<img|http:\/\/www\.w3\.org/);
  });

  test('sin idioma conocido no se dice nada del idioma', () => {
    assert.doesNotMatch(enlaceAFuente({ url: 'https://a.org', titulo: 'T' }), /inglés/);
    assert.match(enlaceAFuente({ url: 'https://a.org', titulo: 'T', idioma: 'es' }), /Abrir la fuente<\/span>/);
  });

  test('un enlace externo cualquiera puede avisar el idioma en el nombre', () => {
    const html = enlaceExterno({ href: 'https://a.org', visible: 'a.org', idiomaEnNombre: 'en' });
    assert.match(html, /, sitio en inglés\. Se abre en una pestaña nueva\./);
  });

  test('buscarCita trae el sitio original de la referencia', () => {
    const cita = buscarCita(
      'rec',
      new Map([['rec', 'Recurso']]),
      [{ recurso: 'rec', parteTipo: 'completo' } as never],
      new Map([['rec', { url: 'https://a.org', idioma: 'en' as const }]]),
    );
    assert.deepEqual(cita?.fuente, { url: 'https://a.org', idioma: 'en', titulo: 'Recurso' });
    assert.equal(buscarCita('rec', new Map([['rec', 'R']]), [{ recurso: 'rec', parteTipo: 'completo' } as never])?.fuente, undefined);
  });
});
