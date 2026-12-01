import { useState } from 'react';

export default function ProductImage({ image, title, eager = false }) {
  const [failed, setFailed] = useState(false);
  const base = import.meta.env.BASE_URL;
  const fallback = `${base}images/placeholder.svg`;
  const src = !image || failed ? fallback : image.startsWith('images/') ? `${base}${image}` : image;
  return <img src={src} alt={failed || !image ? `Imagen no disponible: ${title}` : title} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} />;
}
