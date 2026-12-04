/*
# Add third photo to "Remeras clásicas"

1. Purpose
- The user sent a new real product photo (`/images/remeras.jpg`) for the "Remeras clásicas" product.
- The two existing photos (`/images/remera.jpg`, `/images/segunda_remera.jpg`) are kept, so the gallery now shows 3 photos in total.

2. Modified Tables
- `catalog_products`: updates the row for "Remeras clásicas" (stable seed id `8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af001`) setting:
  - `image_urls` = `['/images/remera.jpg', '/images/segunda_remera.jpg', '/images/remeras.jpg']`
  - `image_url` = NULL (multi-image products use `image_urls` only)

3. Security
- No changes to RLS, policies, or grants. The table remains public read-only.

4. Notes
- Idempotent: re-running sets the same 3-photo array.
- No destructive operations.
*/

UPDATE catalog_products
SET image_urls = ARRAY['/images/remera.jpg', '/images/segunda_remera.jpg', '/images/remeras.jpg'],
    image_url = NULL
WHERE id = '8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af001';
