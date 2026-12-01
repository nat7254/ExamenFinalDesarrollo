import ProductImage from './ProductImage.jsx';
import Icon from './Icon.jsx';
import { formatPrice } from '../utils/products.js';

export default function ProductCard({ product, onSelect }) {
  return <article className="product-card">
    <button className="product-photo" type="button" onClick={() => onSelect(product)} aria-label={`Ver detalles de ${product.title}`}><ProductImage key={product.image} image={product.image} title={product.title} /><span className="photo-arrow"><Icon name="arrow" size={18}/></span></button>
    <div className="product-body"><span className="category-label">{product.category}</span><h3>{product.title}</h3><div className="card-bottom"><strong>{formatPrice(product.price)}</strong><button className="text-button" onClick={() => onSelect(product)}>Detalles <Icon name="right" size={15}/></button></div></div>
  </article>;
}
