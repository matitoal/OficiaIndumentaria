export type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  details: string[];
  sizes: string[];
  colors: string[];
  badge: string | null;
  image_url: string | null;
  image_urls?: string[];
  sort_order: number;
};
