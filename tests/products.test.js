import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { normalizeText, safeImage, normalizeProducts, getCategories, filterProducts, paginate, ALL } from '../src/utils/products.js';

const raw = JSON.parse(readFileSync(new URL('../public/products.json', import.meta.url), 'utf8'));
const products = normalizeProducts(raw);

test('El catálogo local incluye doce productos únicos y sus imágenes existen', () => {
  assert.equal(products.length, 12);
  assert.equal(new Set(products.map(p => p.id)).size, 12);
  for (const p of products) assert.ok(existsSync(new URL(`../public/${p.image}`, import.meta.url)));
});
test('Normalización de acentos, espacios y mayúsculas', () => assert.equal(normalizeText('  TECNOLOGÍA '), 'tecnologia'));
test('Imágenes inválidas y protocolos peligrosos son rechazados', () => {
  assert.equal(safeImage('javascript:alert(1)'), null);
  assert.equal(safeImage('no es URL'), null);
  assert.equal(safeImage('images/tee.svg'), 'images/tee.svg');
  assert.equal(safeImage('https://example.com/a.jpg'), 'https://example.com/a.jpg');
});
test('Normalización rechaza registros incorrectos y elimina duplicados', () => {
  assert.equal(normalizeProducts([null, raw[0], raw[0], { id: 9, title: 'Inválido', price: -5 }]).length, 1);
  assert.throws(() => normalizeProducts({ products: [] }));
  assert.deepEqual(normalizeProducts([]), []);
});
test('Categorías únicas y búsqueda sin tildes', () => {
  assert.equal(getCategories(products).length, 5);
  assert.equal(filterProducts(products, { query: 'audifonos' })[0].title, 'Audífonos Wave');
});
test('Los filtros se combinan y el ordenamiento no muta los datos originales', () => {
  const result = filterProducts(products, { query: 'a', category: 'Ropa', sort: 'price-desc' });
  assert.ok(result.length > 1);
  assert.ok(result.every(p => p.category === 'Ropa'));
  assert.ok(result.every((p, i) => i === 0 || result[i-1].price >= p.price));
  assert.equal(products[0].title, 'Camiseta Essential');
});
test('La búsqueda inexistente devuelve lista vacía y el filtro global devuelve todos', () => {
  assert.deepEqual(filterProducts(products, { query: 'xyzxyz' }), []);
  assert.equal(filterProducts(products, { category: ALL }).length, 12);
});
test('La paginación limita la página al rango disponible', () => {
  assert.equal(paginate(products, 1).items.length, 8);
  assert.equal(paginate(products, 99).currentPage, 2);
  assert.equal(paginate(products, 2).items.length, 4);
  assert.equal(paginate([], 9).items.length, 0);
});
