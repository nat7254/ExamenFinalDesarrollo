import Icon from './Icon.jsx';

export default function StatusPanel({ type, error, onRetry, onLocal, onReset, hasFilters }) {
  if (type === 'loading') return <section className="state-loading" aria-busy="true"><p role="status" className="loading-text"><span className="spinner"/> Cargando productos…</p><div className="product-grid" aria-hidden="true">{Array.from({ length: 8 }, (_, i) => <div key={i} className="skeleton"><div/><span/><span/></div>)}</div></section>;
  const isError = type === 'error';
  return <section className="state-panel" role={isError ? 'alert' : 'status'}>
    <div className="state-icon"><Icon name={isError ? 'alert' : 'box'} size={30}/></div>
    <h3>{isError ? 'No pudimos cargar el catálogo' : hasFilters ? 'No encontramos coincidencias' : 'El catálogo está vacío'}</h3>
    <p>{isError ? error : hasFilters ? 'Prueba con otra búsqueda o elimina los filtros.' : 'La fuente no contiene productos disponibles.'}</p>
    <div className="state-actions">{isError ? <><button className="btn primary" onClick={onRetry}><Icon name="refresh" size={17}/> Reintentar</button>{onLocal && <button className="btn secondary" onClick={onLocal}>Usar catálogo local</button>}</> : <button className="btn secondary" onClick={hasFilters ? onReset : onRetry}>{hasFilters ? 'Limpiar filtros' : 'Volver a cargar'}</button>}</div>
  </section>;
}
