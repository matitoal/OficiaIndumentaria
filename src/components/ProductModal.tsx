import { useRef } from 'react';
import { Check, PhoneCall, X } from 'lucide-react';
import type { Product } from '@/types';
import { formatList } from '@/lib/products';
import { useDialog } from '@/hooks/useDialog';
import { useHistoryLayer } from '@/hooks/useHistoryLayer';
import { ProductCarousel } from './ProductCarousel';

type Props = {
  product: Product;
  onClose: () => void;
  onConsult: (product: Product) => void;
};

export function ProductModal({ product, onClose, onConsult }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useHistoryLayer(onClose);
  useDialog(ref, onClose);

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div className="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-title" tabIndex={-1} ref={ref} onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Cerrar"><X size={32} strokeWidth={1.5} /></button>
        <ProductCarousel key={product.id} product={product} />
        <div className="modal-content">
          <span className="product-category">{product.category}</span>
          <h2 id="product-title">{product.name}</h2>
          <p>{product.description}</p>
          <div className="modal-rule" />
          <div className="detail-list">
            {product.details.map((detail) => <span key={detail}><Check size={14} /> {detail}</span>)}
          </div>
          <div className="modal-meta">
            <div><small>Talles</small><strong>{formatList(product.sizes)}</strong></div>
            <div><small>Colores</small><strong>{formatList(product.colors)}</strong></div>
          </div>
          <button className="button button-dark modal-button" onClick={() => onConsult(product)}>Consultar este producto <PhoneCall size={16} /></button>
        </div>
      </div>
    </div>
  );
}
