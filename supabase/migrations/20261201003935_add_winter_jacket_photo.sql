/*
# Add the winter jacket product photo

1. Catalog change
- Updates the existing `Camperas de abrigo` product in `catalog_products`.
- Sets `image_url` to `/images/image.png`, the product photo included in the public website.

2. Data safety
- No products, columns, or tables are deleted.
- The existing product ID and all product details remain unchanged.
- Re-running this migration applies the same image path safely.

3. Security
- The catalog remains public read-only under the existing row-level security rules.
*/

UPDATE public.catalog_products
SET image_url = '/images/image.png',
    updated_at = now()
WHERE id = '8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af008';