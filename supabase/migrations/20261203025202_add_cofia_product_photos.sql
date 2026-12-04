/*
# Add the cofia product photos

1. Catalog change
- Assigns `/images/cofia_2.jpg` and `/images/cofia_1.jpg` to the existing `Cofias` product.

2. Product presentation
- The first cofia photo appears in the product card.
- Both cofia photos appear in the product detail gallery.

3. Data safety
- No products, columns, or tables are deleted.
- The existing multiple-image field is reused for the cofia gallery.
- The migration is safe to apply again because it sets the same product photo paths.

4. Security
- The catalog remains public read-only under the existing row-level security rules.
*/

UPDATE public.catalog_products
SET image_urls = ARRAY['/images/cofia_2.jpg', '/images/cofia_1.jpg'],
    image_url = NULL,
    updated_at = now()
WHERE id = '8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af007';