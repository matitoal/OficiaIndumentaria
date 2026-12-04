/*
# Add photos for Camperas and Buzo cuello redondo

1. Purpose
- Assigns the two first attached photos to the "Camperas" product.
- Assigns the third attached photo to "Buzo cuello redondo".
- Keeps all previously assigned product photos unchanged.

2. Modified Tables
- `catalog_products`: updates the stable product row for "Camperas" with two gallery photos:
  - `/images/foto_1_pro_(1).png`
  - `/images/foto_3_pro.png`
- `catalog_products`: updates the stable product row for "Buzo cuello redondo" with:
  - `image_url = /images/image.png`
  - `image_urls = {}` so the single-photo product uses the singular field.

3. Security
- No changes to RLS, policies, or grants. The catalog remains public read-only.

4. Notes
- Idempotent: re-running applies the same photo assignments.
- No files or products are deleted.
*/

UPDATE public.catalog_products
SET image_urls = ARRAY['/images/foto_1_pro_(1).png', '/images/foto_3_pro.png'],
    image_url = NULL,
    updated_at = now()
WHERE id = '8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af003';

UPDATE public.catalog_products
SET image_urls = ARRAY[]::text[],
    image_url = '/images/image.png',
    updated_at = now()
WHERE id = '8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af002';
