import Icon from './Icon.jsx';
import { ALL } from '../utils/products.js';

export default function Filters({ query, category, sort, categories, onQuery, onCategory, onSort, onReset }) {
  return <section className="filters" aria-label="Filtros del catálogo">
    <div className="filter-search"><label htmlFor="search">Buscar productos</label><div className="input-wrap"><Icon name="search"/><input id="search" type="search" placeholder="Nombre o descripción…" value={query} onChange={e => onQuery(e.target.value)} /></div></div>
    <div><label htmlFor="category">Categoría</label><select id="category" value={category} onChange={e => onCategory(e.target.value)}><option value={ALL}>Todas las categorías</option>{categories.map(c => <option key={c} value={c}>{c}</option>)}</select></div>
    <div><label htmlFor="sort">Ordenar por</label><select id="sort" value={sort} onChange={e => onSort(e.target.value)}><option value="default">Predeterminado</option><option value="price-asc">Menor precio</option><option value="price-desc">Mayor precio</option><option value="name">Nombre (A-Z)</option></select></div>
    <button className="btn secondary reset" type="button" onClick={onReset}>Limpiar filtros</button>
  </section>;
}
