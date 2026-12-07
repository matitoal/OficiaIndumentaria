import { useRef } from 'react';
import { ArrowUpRight, Instagram, MessageCircle, PhoneCall, X } from 'lucide-react';
import type { Product } from '@/types';
import { getWhatsappHref, instagramHandle, instagramHref, phoneHref, phoneNumber } from '@/lib/contact';
import { useDialog } from '@/hooks/useDialog';
import { useHistoryLayer } from '@/hooks/useHistoryLayer';

type Props = {
  product: Product | null;
  onClose: () => void;
};

export function ContactModal({ product, onClose }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useHistoryLayer(onClose);
  useDialog(ref, onClose);

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div className="contact-modal" role="dialog" aria-modal="true" aria-labelledby="contact-title" tabIndex={-1} ref={ref} onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Cerrar"><X size={32} strokeWidth={1.5} /></button>
        <PhoneCall className="contact-modal-icon" size={27} />
        <span className="section-label">Contacto directo</span>
        <h2 id="contact-title">Hablemos de tu pedido.</h2>
        {product && <p className="contact-selected">Producto: <strong>{product.name}</strong></p>}
        <p className="contact-modal-text">Llamanos o escribinos para consultar talles, colores, precios y disponibilidad.</p>
        <a className="contact-option" href={phoneHref}><PhoneCall size={19} /><span><small>Teléfono</small><strong>{phoneNumber}</strong></span><ArrowUpRight size={16} /></a>
        <a className="contact-option whatsapp" href={getWhatsappHref(product)} target="_blank" rel="noreferrer"><MessageCircle size={19} /><span><small>WhatsApp</small><strong>Escribir ahora</strong></span><ArrowUpRight size={16} /></a>
        <a className="contact-option" href={instagramHref} target="_blank" rel="noreferrer"><Instagram size={19} /><span><small>Instagram</small><strong>{instagramHandle}</strong></span><ArrowUpRight size={16} /></a>
      </div>
    </div>
  );
}
