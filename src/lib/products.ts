import type { Product } from '@/types';

export function getProductImages(product: Product): string[] {
  if (product.image_urls && product.image_urls.length > 0) {
    return product.image_urls;
  }

  return product.image_url ? [product.image_url] : [];
}

// Quita acentos y mayúsculas para que "cofía" encuentre "cofia".
export function normalizeText(value: string): string {
  return value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}

// Los productos sin datos reales cargan "Consultar" en Supabase: se muestra de forma más prolija.
export function isConsult(values: string[]): boolean {
  return values.length === 0 || values.every((value) => /consultar/i.test(value));
}

export function formatList(values: string[]): string {
  return isConsult(values) ? 'A consultar' : values.join(' · ');
}
