import { useState } from 'react';
import { Shirt } from 'lucide-react';
import type { Product } from '@/types';
import { getProductImages } from '@/lib/products';

export function Placeholder() {
  return (
    <div className="product-placeholder">
      <Shirt size={28} strokeWidth={1.3} />
      <span>Foto pendiente</span>
    </div>
  );
}

// Imagen de la tarjeta. Si la foto no carga (URL rota) se muestra el cartel de "Foto pendiente".
export function ProductArtwork({ product }: { product: Product }) {
  const image = getProductImages(product)[0];
  const [failed, setFailed] = useState(false);

  if (!image || failed) return <Placeholder />;

  return (
    <img
      src={image}
      alt={product.name}
      className="product-image"
      width={560}
      height={500}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
