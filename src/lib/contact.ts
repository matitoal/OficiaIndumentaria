import type { Product } from '@/types';

export const phoneNumber = '2262 492570';
export const phoneHref = 'tel:+542262492570';
export const instagramHandle = '@oficiaindumentaria';
export const instagramHref = 'https://www.instagram.com/oficiaindumentaria';

const whatsappBase = 'https://wa.me/542262492570';

export type ContactTopic = 'general' | 'logo';

export function getWhatsappHref(product: Product | null = null, topic: ContactTopic = 'general'): string {
  const message = topic === 'logo'
    ? 'Hola! Quería consultar por colocar el logo de mi empresa en las prendas.'
    : product
      ? `Hola! Quería consultar sobre ${product.name}.`
      : 'Hola! Quería hacer una consulta sobre indumentaria.';
  return `${whatsappBase}?text=${encodeURIComponent(message)}`;
}
