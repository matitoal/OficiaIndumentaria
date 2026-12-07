import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Product } from '@/types';
import { getProductImages } from '@/lib/products';
import { useDialog } from '@/hooks/useDialog';
import { useHistoryLayer } from '@/hooks/useHistoryLayer';
import { Placeholder } from './ProductArtwork';

type LightboxProps = {
  product: Product;
  images: string[];
  index: number;
  go: (step: number) => void;
  onClose: () => void;
  onTouchStart: (clientX: number) => void;
  onTouchEnd: (clientX: number) => void;
};

function Lightbox({ product, images, index, go, onClose, onTouchStart, onTouchEnd }: LightboxProps) {
  const ref = useRef<HTMLDivElement>(null);
  useHistoryLayer(onClose);
  useDialog(ref, onClose);

  return createPortal(
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={`Fotos de ${product.name}`} tabIndex={-1} ref={ref} onClick={onClose}>
      <button className="modal-close" onClick={onClose} aria-label="Cerrar foto"><X size={32} strokeWidth={1.5} /></button>
      <img
        src={images[index]}
        alt={`${product.name} ${index + 1}`}
        onClick={(event) => event.stopPropagation()}
        onTouchStart={(event) => onTouchStart(event.touches[0].clientX)}
        onTouchEnd={(event) => onTouchEnd(event.changedTouches[0].clientX)}
      />
      {images.length > 1 && (
        <>
          <button className="carousel-arrow prev" onClick={(event) => { event.stopPropagation(); go(-1); }} aria-label="Foto anterior"><ChevronLeft size={26} /></button>
          <button className="carousel-arrow next" onClick={(event) => { event.stopPropagation(); go(1); }} aria-label="Foto siguiente"><ChevronRight size={26} /></button>
        </>
      )}
    </div>,
    document.body,
  );
}

export function ProductCarousel({ product }: { product: Product }) {
  const images = getProductImages(product);
  const [index, setIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [failed, setFailed] = useState<Set<string>>(new Set());
  const count = images.length;

  // Flechas del teclado para pasar de foto, tanto en el detalle como ampliada.
  useEffect(() => {
    if (count < 2) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') setIndex((current) => (current - 1 + count) % count);
      if (event.key === 'ArrowRight') setIndex((current) => (current + 1) % count);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [count]);

  if (count === 0) {
    return <div className="modal-visual"><Placeholder /></div>;
  }

  const go = (step: number) => setIndex((current) => (current + step + count) % count);

  const handleTouchEnd = (clientX: number) => {
    if (touchStart === null) return;
    const delta = clientX - touchStart;
    if (Math.abs(delta) > 40) go(delta < 0 ? 1 : -1);
    setTouchStart(null);
  };

  return (
    <div
      className="modal-visual carousel"
      onTouchStart={(event) => setTouchStart(event.touches[0].clientX)}
      onTouchEnd={(event) => handleTouchEnd(event.changedTouches[0].clientX)}
    >
      <div className="carousel-track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {images.map((image, i) => (
          <div className="carousel-slide" key={`${image}-${i}`}>
            {failed.has(image) ? (
              <Placeholder />
            ) : (
              <img
                src={image}
                alt={`${product.name} ${i + 1}`}
                draggable={false}
                loading={i === 0 ? 'eager' : 'lazy'}
                decoding="async"
                onClick={() => setZoomed(true)}
                onError={() => setFailed((current) => new Set(current).add(image))}
              />
            )}
          </div>
        ))}
      </div>
      {count > 1 && (
        <>
          <button className="carousel-arrow prev" onClick={() => go(-1)} aria-label="Foto anterior"><ChevronLeft size={26} /></button>
          <button className="carousel-arrow next" onClick={() => go(1)} aria-label="Foto siguiente"><ChevronRight size={26} /></button>
          <div className="carousel-dots">
            {images.map((image, i) => (
              <button key={`${image}-${i}`} className={i === index ? 'carousel-dot active' : 'carousel-dot'} onClick={() => setIndex(i)} aria-label={`Ver foto ${i + 1}`} aria-current={i === index} />
            ))}
          </div>
        </>
      )}
      {zoomed && !failed.has(images[index]) && (
        <Lightbox
          product={product}
          images={images}
          index={index}
          go={go}
          onClose={() => setZoomed(false)}
          onTouchStart={setTouchStart}
          onTouchEnd={handleTouchEnd}
        />
      )}
    </div>
  );
}
