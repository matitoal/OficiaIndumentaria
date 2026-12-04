/*
# Restrict catalog products to public read access

1. Change
- Keeps the `catalog_products` table and its product data unchanged.
- Removes anonymous and authenticated INSERT, UPDATE, and DELETE access from the public catalog.
- Keeps SELECT access so anyone can browse the catalog.

2. Security
- The public website is a viewing experience, not an administration panel.
- Product content and future image URLs cannot be changed through crafted browser requests.
- Future catalog management should be added behind an authenticated management flow or a controlled server-side operation.

3. Important notes
- No product rows or columns are removed.
- This migration only tightens permissions for existing public access.
*/

REVOKE INSERT, UPDATE, DELETE ON public.catalog_products FROM anon, authenticated;

DROP POLICY IF EXISTS "Public can add catalog products" ON public.catalog_products;
DROP POLICY IF EXISTS "Public can update catalog products" ON public.catalog_products;
DROP POLICY IF EXISTS "Public can delete catalog products" ON public.catalog_products;