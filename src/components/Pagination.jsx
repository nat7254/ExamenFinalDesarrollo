import Icon from './Icon.jsx';
export default function Pagination({ page, total, onChange }) {
  if (total <= 1) return null;
  return <nav className="pagination" aria-label="Paginación de productos">
    <button className="btn secondary" disabled={page <= 1} onClick={() => onChange(page - 1)}><Icon name="left" size={18}/> Anterior</button>
    <span aria-live="polite">Página <strong>{page}</strong> de {total}</span>
    <button className="btn secondary" disabled={page >= total} onClick={() => onChange(page + 1)}>Siguiente <Icon name="right" size={18}/></button>
  </nav>;
}
