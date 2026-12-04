/*
# Update remera and winter jacket photos

1. Catalog changes
- Assigns `/images/remera.jpg` and `/images/segunda_remera.jpg` to `Remeras clásicas`.
- Replaces the previous `Camperas de abrigo` image with `/images/campera_de_abrigo.jpg`.

2. Product presentation
- The first remera photo appears in the product card.
- Both remera photos appear in the product detail gallery.
- The winter jacket card and detail view use the newly provided jacket photo.

3. Data safety
- No products, columns, or tables are deleted.
- Existing product IDs and product information remain unchanged.
- The existing multiple-image field is reused for the remera gallery.

4. Security
- The catalog remains public read-only under the existing row-level security rules.
*/

UPDATE public.catalog_products
SET image_urls = ARRAY['/images/remera.jpg', '/images/segunda_remera.jpg'],
    image_url = NULL,
    updated_at = now()
WHERE id = '8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af001';

UPDATE public.catalog_products
SET image_url = '/images/campera_de_abrigo.jpg',
    updated_at = now()
WHERE id = '8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af008';