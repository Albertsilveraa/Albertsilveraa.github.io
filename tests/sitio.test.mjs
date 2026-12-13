import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const html = (p) => readFileSync(new URL(`../dist-test/${p}`, import.meta.url), 'utf8');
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
  assert.equal(existsSync(new URL('../dist-test/notas/borrador-de-prueba/index.html', import.meta.url)), false);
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
  assert.match(x, /Nota de prueba para revisar estilos\./);
  assert.doesNotMatch(x, /Borrador de prueba/);
});

test('contenido ancho no desborda la página', () => {
  const h = html('notas/prueba-de-formato/index.html');
  const css = cssDe(h);
  assert.match(css, /\.prosa pre\{[^}]*overflow-x:\s*auto/);
  assert.match(css, /\.prosa table\{[^}]*overflow-x:\s*auto/);
  assert.match(css, /\.nota-cabecera h1\{[^}]*overflow-wrap:\s*anywhere/);
});

test('una nota en subcarpeta tiene su página y su enlace', () => {
  assert.match(html('index.html'), /href="\/notas\/2027\/nota-anidada\/"/);
  assert.match(html('notas/2027/nota-anidada/index.html'), /<h1[^>]*>Nota anidada<\/h1>/);
});

test('las imágenes de una nota se publican optimizadas, con texto alternativo y pie', () => {
  const h = html('notas/con-imagen/index.html');
  const img = h.match(/<img[^>]*>/)?.[0] ?? '';
  assert.match(img, /alt="Gráfico de prueba"/);
  const src = img.match(/src="(\/_astro\/[^"]+\.webp)"/)?.[1];
  assert.ok(src, `la imagen debería servirse como .webp desde /_astro/: ${img}`);
  assert.ok(existsSync(new URL(`../dist-test${src}`, import.meta.url)));
  assert.match(img, /width="\d+"/);
  assert.match(img, /loading="lazy"/);
  const css = cssDe(h);
  assert.match(css, /\.prosa img\s*\+\s*em\s*\{[^}]*display:\s*block/);
  assert.match(css, /\.prosa img\s*\{[^}]*max-width:\s*100%/);
});

test('una nota con varias secciones tiene índice que enlaza a cada una', () => {
  const h = html('notas/prueba-de-formato/index.html');
  const indice = h.match(/<nav class="indice"[\s\S]*?<\/nav>/)?.[0] ?? '';
  assert.match(indice, /aria-label="Contenido"/);
  const enlaces = [...indice.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
  assert.equal(enlaces.length, 2, 'solo las secciones principales (##)');
  for (const id of enlaces) assert.match(h, new RegExp(`<h2 id="${id}"`));
  assert.match(indice, /Segunda sección, con tildes y más/);
  const css = cssDe(h);
  assert.match(css, /@media[^{]*(min-width:\s*78rem|width\s*>=\s*78rem)[^{]*\{[\s\S]*\.indice\s*\{[^}]*position:\s*absolute/);
  assert.match(css, /\.indice-lista\s*\{[^}]*position:\s*sticky/);
});

test('una nota sin secciones no muestra índice', () => {
  assert.doesNotMatch(html('notas/bienvenida/index.html'), /class="indice"/);
});
