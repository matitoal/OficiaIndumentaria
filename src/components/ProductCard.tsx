import { ChevronRight } from 'lucide-react';
import type { Product } from '@/types';
import { formatList, isConsult } from '@/lib/products';
import { ProductArtwork } from './ProductArtwork';

type Props = {
  product: Product;
  onOpen: (product: Product) => void;
  onConsult: (product: Product) => void;
};

export function ProductCard({ product, onOpen, onConsult }: Props) {
  return (
    <article className="product-card" onClick={() => onOpen(product)}>
      <button className="product-image-wrap" aria-haspopup="dialog" aria-label={`Ver ${product.name}`}>
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <ProductArtwork product={product} />
      </button>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <span className="product-colors">{isConsult(product.colors) ? 'Colores según pedido' : formatList(product.colors)}</span>
        <div className="product-actions">
          <button className="product-link" aria-haspopup="dialog" aria-label={`Más información sobre ${product.name}`}>Más información <ChevronRight size={14} /></button>
          <button className="product-consult" onClick={(event) => { event.stopPropagation(); onConsult(product); }}>Consultar</button>
        </div>
      </div>
    </article>
  );
}

export function ProductSkeleton() {
  return (
    <div className="product-card skeleton-card" aria-hidden="true">
      <div className="skeleton-block skeleton-image" />
      <div className="product-info">
        <div className="skeleton-block skeleton-line short" />
        <div className="skeleton-block skeleton-line title" />
        <div className="skeleton-block skeleton-line" />
        <div className="skeleton-block skeleton-line" />
      </div>
    </div>
  );
}
