/*
# Remove second photo from "Remeras clásicas"

1. Purpose
- The user asked to remove the second photo (`/images/segunda_remera.jpg`) from the "Remeras clásicas" gallery.
- The remaining photos are `/images/remera.jpg` (first) and `/images/remeras.jpg` (newest), keeping 2 photos in total.

2. Modified Tables
- `catalog_products`: updates the row for "Remeras clásicas" (stable seed id `8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af001`) setting:
  - `image_urls` = `['/images/remera.jpg', '/images/remeras.jpg']`
  - `image_url` = NULL (multi-image products use `image_urls` only)

3. Security
- No changes to RLS, policies, or grants. The table remains public read-only.

4. Notes
- Idempotent: re-running sets the same 2-photo array.
- No file is deleted from storage; only the product's image list changes.
*/

UPDATE catalog_products
SET image_urls = ARRAY['/images/remera.jpg', '/images/remeras.jpg'],
    image_url = NULL
WHERE id = '8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af001';
