/*
# Add second photo to "Buzo cuello redondo"

1. Purpose
- Adds the new photo `/images/buzo.png` to the "Buzo cuello redondo" gallery.
- Keeps the existing photo `/images/image.png`, so the product now has 2 photos.

2. Modified Tables
- `catalog_products`: updates the stable "Buzo cuello redondo" row with:
  - `image_urls = ['/images/image.png', '/images/buzo.png']`
  - `image_url = NULL`, because the product now uses a gallery.

3. Security
- No changes to RLS, policies, or grants. The catalog remains public read-only.

4. Notes
- Idempotent: re-running applies the same two-photo gallery.
- No files or products are deleted.
*/

UPDATE public.catalog_products
SET image_urls = ARRAY['/images/image.png', '/images/buzo.png'],
    image_url = NULL,
    updated_at = now()
WHERE id = '8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af002';
