/*
# Add photos to "Delantal de mujer"

1. Purpose
- Adds the two attached photos to the "Delantal de mujer" (ponchito) product.
- The gallery order follows the upload order: `ponchito_1.jpg`, then `ponchito_2.jpg`.

2. Modified Tables
- `catalog_products`: updates the stable "Delantal de mujer" row with:
  - `image_urls = ['/images/ponchito_1.jpg', '/images/ponchito_2.jpg']`
  - `image_url = NULL`, because the product uses a multi-photo gallery.

3. Security
- No changes to RLS, policies, or grants. The catalog remains public read-only.

4. Notes
- Idempotent: re-running applies the same two-photo gallery.
- No files or products are deleted.
*/

UPDATE public.catalog_products
SET image_urls = ARRAY['/images/ponchito_1.jpg', '/images/ponchito_2.jpg'],
    image_url = NULL,
    updated_at = now()
WHERE id = '8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af006';
