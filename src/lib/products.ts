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

// Solo es "consultar" cuando el valor es exactamente "Consultar" (o no hay datos).
// Textos como "Múltiples colores a consultar" se respetan y se muestran completos.
export function isConsult(values: string[]): boolean {
  return values.length === 0 || values.every((value) => /^\s*consultar\s*$/i.test(value));
}

export function formatList(values: string[]): string {
  if (isConsult(values)) return 'Según pedido';
  return values.map((value) => value.replace(/a consultar/gi, 'según pedido')).join(' · ');
}
