import type { Product } from '@/types';

export const phoneNumber = '2262 492570';
export const phoneHref = 'tel:+542262492570';
export const instagramHandle = '@oficiaindumentaria';
export const instagramHref = 'https://www.instagram.com/oficiaindumentaria';

const whatsappBase = 'https://wa.me/542262492570';

export function getWhatsappHref(product: Product | null = null): string {
  const message = product
    ? `Hola! Quería consultar sobre ${product.name}.`
    : 'Hola! Quería hacer una consulta sobre indumentaria.';
  return `${whatsappBase}?text=${encodeURIComponent(message)}`;
}
