import { useEffect, useRef } from 'react';
import ProductImage from './ProductImage.jsx';
import Icon from './Icon.jsx';
import { formatPrice } from '../utils/products.js';

export default function ProductModal({ product, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
    return () => { if (dialog.open) dialog.close(); };
  }, []);
  return <dialog ref={ref} className="modal" aria-labelledby="modal-title" onCancel={e => { e.preventDefault(); onClose(); }} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
    <div className="modal-inner"><button className="modal-close" onClick={onClose} aria-label="Cerrar detalles" autoFocus><Icon name="close"/></button>
      <div className="modal-photo"><ProductImage key={product.image} image={product.image} title={product.title} eager/></div>
      <div className="modal-info"><span className="category-label">{product.category}</span><h2 id="modal-title">{product.title}</h2><strong className="modal-price">{formatPrice(product.price)}</strong><div className="rule"/><h3>Descripción</h3><p>{product.description}</p><span className="muted">Referencia #{product.id} · Precio ilustrativo</span><button className="btn primary" onClick={onClose}>Volver al catálogo</button></div>
    </div>
  </dialog>;
}
