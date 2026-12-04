/*
# Add the nautical pants product photos

1. Catalog change
- Assigns `/images/pantalon_2.jpg` and `/images/pantalon_1.jpg` to the existing `Pantalones náuticos` product.

2. Product presentation
- The first pants photo appears in the product card.
- Both pants photos appear in the product detail gallery.

3. Data safety
- No products, columns, or tables are deleted.
- The existing multiple-image field is reused for the pants gallery.
- Re-running this migration applies the same image paths safely.

4. Security
- The catalog remains public read-only under the existing row-level security rules.
*/

UPDATE public.catalog_products
SET image_urls = ARRAY['/images/pantalon_2.jpg', '/images/pantalon_1.jpg'],
    image_url = NULL,
    updated_at = now()
WHERE id = '8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af005';