import test from 'node:test';
import assert from 'node:assert/strict';
import { talleres, filtrarTalleres } from '../src/catalogo.js';

test('el catálogo conserva los tres talleres', () => {
  assert.equal(talleres.length, 3);
});

test('la búsqueda ignora tildes y mayúsculas', () => {
  const resultado = filtrarTalleres(talleres, 'DISENO');

  assert.equal(resultado.length, 1);
  assert.equal(resultado[0].id, 'responsivo');
});

test('combina la búsqueda con el nivel', () => {
  const resultado = filtrarTalleres(talleres, 'acceso', 'Intermedio');

  assert.equal(resultado.length, 1);
  assert.equal(resultado[0].id, 'acceso');
});

test('devuelve una lista vacía cuando no hay coincidencias', () => {
  const resultado = filtrarTalleres(talleres, 'Python');

  assert.equal(resultado.length, 0);
});
