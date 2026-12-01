import { useMemo, useState } from 'react';
import { useProducts } from '../hooks/useProducts.js';
import { ALL, PAGE_SIZE, filterProducts, getCategories, paginate } from '../utils/products.js';
import Filters from '../components/Filters.jsx';
import ProductCard from '../components/ProductCard.jsx';
import ProductModal from '../components/ProductModal.jsx';
import StatusPanel from '../components/StatusPanel.jsx';
import Pagination from '../components/Pagination.jsx';
import Icon from '../components/Icon.jsx';

export default function CatalogPage() {
  const [source, setSource] = useState('api');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(ALL);
  const [sort, setSort] = useState('default');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const { products, status, error, reload } = useProducts(source);
  const categories = useMemo(() => getCategories(products), [products]);
  const filtered = useMemo(() => filterProducts(products, { query, category, sort }), [products, query, category, sort]);
  const { items, currentPage, totalPages } = paginate(filtered, page);
  const hasFilters = !!query.trim() || category !== ALL;

  function reset() { setQuery(''); setCategory(ALL); setSort('default'); setPage(1); }
  function changeSource(next) { if (next === source) return; reset(); setSelected(null); setSource(next); }
  function refresh() { reset(); setSelected(null); reload(); }
  function changeFilter(setter, value) { setter(value); setPage(1); }

  return <>
    <section className="hero"><div className="hero-copy"><span className="eyebrow"><span className="dot"/> EXPLORA / DESCUBRE</span><h1>Todo lo que buscas,<br/><em>en un solo lugar.</em></h1><p>Descubre productos, encuentra tus favoritos y explora cada detalle en un catálogo conectado a datos reales de una API de demostración.</p></div><div className="hero-art" aria-hidden="true"><span className="orbit orbit-one"/><span className="orbit orbit-two"/><span className="hero-tile tile-one">N</span><span className="hero-tile tile-two"><Icon name="box" size={54}/></span><span className="hero-index">01 — COLLECTION</span></div></section>
    <section className="source-bar" aria-label="Fuente de datos"><div className="source-info"><span className={`status-dot ${status}`}/><div><strong>{source === 'api' ? 'API pública de Platzi' : 'Archivo JSON local'}</strong><small>{status === 'loading' ? 'Conectando…' : status === 'error' ? 'Error de carga' : `${products.length} productos disponibles · USD`}</small></div></div><div className="source-controls"><label className="sr-only" htmlFor="source">Fuente de datos</label><select id="source" value={source} onChange={e => changeSource(e.target.value)}><option value="api">API en línea</option><option value="local">Catálogo local</option></select><button className="btn secondary" onClick={refresh} disabled={status === 'loading'}><Icon name="refresh" size={18}/> Actualizar</button></div></section>
    <section className="catalog" aria-labelledby="catalog-title"><div className="section-head"><div><span className="eyebrow">LA COLECCIÓN</span><h2 id="catalog-title">Explora el catálogo</h2></div><span className="count" role="status"><Icon name="grid" size={17}/> {status === 'success' ? `${filtered.length} resultados` : 'Productos'}</span></div>
      <Filters query={query} category={category} sort={sort} categories={categories} onQuery={v => changeFilter(setQuery, v)} onCategory={v => changeFilter(setCategory, v)} onSort={v => changeFilter(setSort, v)} onReset={reset}/>
      {status !== 'success' ? <StatusPanel type={status} error={error} onRetry={refresh} onLocal={source === 'api' ? () => changeSource('local') : null}/> : filtered.length === 0 ? <StatusPanel type="empty" onReset={reset} onRetry={refresh} hasFilters={hasFilters}/> : <><div className="results-info"><span>Mostrando {(currentPage - 1) * PAGE_SIZE + 1}–{Math.min(currentPage * PAGE_SIZE, filtered.length)} de {filtered.length} productos</span><span>Precios de referencia en USD</span></div><div className="product-grid">{items.map(product => <ProductCard key={product.id} product={product} onSelect={setSelected}/>)}</div><Pagination page={currentPage} total={totalPages} onChange={setPage}/></>}
    </section>
    {selected && <ProductModal product={selected} onClose={() => setSelected(null)}/>}
  </>;
}
