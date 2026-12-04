/*
# Add the apron product photos

1. Schema change
- Adds the nullable `image_urls` text array to `catalog_products`.
- This allows one product to show more than one product photo while preserving the existing `image_url` field for products with a single image.

2. Catalog change
- Assigns `/images/delantal_rojo.jpg` and `/images/segunda_delantal_rojo.jpg` to the existing `Delantales` product.
- The first photo is used in the product card and both photos appear in the product detail view.

3. Data safety
- No existing products, columns, or tables are deleted.
- The existing single-image field remains available for the other products.
- The new column defaults to an empty array for existing and future products without multiple photos.

4. Security
- The catalog remains public read-only under the existing row-level security rules.
*/

ALTER TABLE public.catalog_products
ADD COLUMN IF NOT EXISTS image_urls text[] NOT NULL DEFAULT '{}';

UPDATE public.catalog_products
SET image_urls = ARRAY['/images/delantal_rojo.jpg', '/images/segunda_delantal_rojo.jpg'],
    updated_at = now()
WHERE id = '8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af004';