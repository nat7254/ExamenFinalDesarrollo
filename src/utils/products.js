export const PAGE_SIZE = 8;
export const ALL = '__all__';

export function normalizeText(value) {
  return String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

export function safeImage(value) {
  if (typeof value !== 'string') return null;
  const candidate = value.trim();
  if (/^images\/[a-z0-9_-]+\.svg$/i.test(candidate)) return candidate;
  try {
    const url = new URL(candidate);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch { return null; }
}

export function normalizeProducts(data) {
  if (!Array.isArray(data)) throw new Error('La fuente no devolvió una lista de productos.');
  const ids = new Set();
  return data.flatMap((item) => {
    if (!item || item.id == null || typeof item.title !== 'string' || !item.title.trim() || item.price == null || item.price === '') return [];
    const id = String(item.id);
    const price = Number(item.price);
    if (!Number.isFinite(price) || price < 0 || ids.has(id)) return [];
    ids.add(id);
    const category = typeof item.category === 'string' ? item.category : item.category?.name;
    const images = (Array.isArray(item.images) ? item.images : [item.image]).map(safeImage).filter(Boolean);
    return [{ id, title: item.title.trim(), price, category: typeof category === 'string' && category.trim() ? category.trim() : 'Sin categoría', description: typeof item.description === 'string' && item.description.trim() ? item.description : 'No hay descripción disponible.', image: images[0] ?? null }];
  });
}

export function getCategories(products) {
  return [...new Set(products.map(p => p.category))].sort((a, b) => a.localeCompare(b, 'es'));
}

export function filterProducts(products, { query = '', category = ALL, sort = 'default' } = {}) {
  const term = normalizeText(query);
  const result = products.filter(p => (category === ALL || p.category === category) && normalizeText(`${p.title} ${p.description}`).includes(term));
  if (sort === 'price-asc') result.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') result.sort((a, b) => b.price - a.price);
  if (sort === 'name') result.sort((a, b) => a.title.localeCompare(b.title, 'es'));
  return result;
}

export function paginate(products, page, size = PAGE_SIZE) {
  const totalPages = Math.max(1, Math.ceil(products.length / size));
  const currentPage = Math.min(totalPages, Math.max(1, page));
  return { totalPages, currentPage, items: products.slice((currentPage - 1) * size, currentPage * size) };
}

export function formatPrice(price) {
  return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'USD', currencyDisplay: 'code', maximumFractionDigits: 2 }).format(price);
}
