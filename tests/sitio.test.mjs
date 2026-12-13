import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const html = (p) => readFileSync(new URL(`../dist/${p}`, import.meta.url), 'utf8');
const cssDe = (h) =>
  [...h.matchAll(/href="(\/_astro\/[^"]+\.css)"/g)].map((m) => html(m[1].slice(1))).join('') + h;

test('portada: idioma, nombre, presentación y lista de notas', () => {
  const h = html('index.html');
  assert.match(h, /<html lang="es"/);
  assert.match(h, /Albert Jesús De la Cruz Silvera/);
  assert.match(h, /Notas sobre IA, cultura, política y realidad\./);
  assert.match(h, /href="\/notas\/bienvenida\/?"/);
  assert.match(h, /12 de diciembre de 2026/);
});

test('los borradores no se publican', () => {
  assert.doesNotMatch(html('index.html'), /Borrador de prueba/);
  assert.equal(existsSync(new URL('../dist/notas/borrador-de-prueba/index.html', import.meta.url)), false);
});

test('la paleta Pizarra está en el CSS y no hay scripts', () => {
  const h = html('index.html');
  assert.doesNotMatch(h, /<script/);
  const css = cssDe(h);
  for (const c of ['#F5F6F7', '#1B2430', '#5A6472', '#0F6B6B', '#D9DDE2']) {
    assert.match(css, new RegExp(c, 'i'));
  }
});

test('página de nota: título, fecha y contenido', () => {
  const h = html('notas/bienvenida/index.html');
  assert.match(h, /<h1[^>]*>Bienvenida<\/h1>/);
  assert.match(h, /12 de diciembre de 2026/);
  assert.match(h, /<title>Bienvenida · Albert Jesús De la Cruz Silvera<\/title>/);
});

test('sobre mí existe', () => {
  assert.match(html('sobre-mi/index.html'), /<h1[^>]*>Sobre mí<\/h1>/);
});

test('RSS: solo notas publicadas, también sin descripción', () => {
  const x = html('rss.xml');
  assert.match(x, /<title>Bienvenida<\/title>/);
  assert.doesNotMatch(x, /Nota de prueba para revisar estilos\./);
  assert.doesNotMatch(x, /Borrador de prueba/);
});

test('contenido ancho no desborda la página', () => {
  const h = html('notas/bienvenida/index.html');
  const css = cssDe(h);
  assert.match(css, /pre[^{]*\{[^}]*overflow-x:\s*auto/);
  assert.match(css, /overflow-wrap:\s*(anywhere|break-word)/);
});
