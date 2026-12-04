/*
# Create OFICIA catalog products

1. New Tables
- `catalog_products` stores the products shown in the public OFICIA workwear catalog.
- `id` is a stable UUID primary key.
- `name`, `category`, `description`, `details`, `sizes`, `colors`, `badge`, `image_url`, and `sort_order` describe each product and its presentation.
- `created_at` and `updated_at` track record timestamps.

2. Security
- Row Level Security is enabled on `catalog_products`.
- The catalog is intentionally public and single-tenant, so anonymous and authenticated visitors may read the catalog.
- Anonymous and authenticated users may manage catalog rows so the catalog can be updated before an administration area exists.
- Access is granted only for the CRUD operations used by this catalog.

3. Seed data
- Adds four representative OFICIA products with empty image URLs, ready to be replaced with the final product photos.

4. Important notes
- Product images remain optional until real photography is added.
- The seed rows use fixed IDs so this migration can be replayed safely.
*/

CREATE TABLE IF NOT EXISTS public.catalog_products (
  id uuid PRIMARY KEY,
  name text NOT NULL,
  category text NOT NULL,
  description text NOT NULL,
  details text[] NOT NULL DEFAULT '{}',
  sizes text[] NOT NULL DEFAULT '{}',
  colors text[] NOT NULL DEFAULT '{}',
  badge text,
  image_url text,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.catalog_products ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.catalog_products TO anon, authenticated;

DROP POLICY IF EXISTS "Public can view catalog products" ON public.catalog_products;
CREATE POLICY "Public can view catalog products"
ON public.catalog_products FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Public can add catalog products" ON public.catalog_products;
CREATE POLICY "Public can add catalog products"
ON public.catalog_products FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Public can update catalog products" ON public.catalog_products;
CREATE POLICY "Public can update catalog products"
ON public.catalog_products FOR UPDATE
TO anon, authenticated
USING (true)
WITH CHECK (true);

DROP POLICY IF EXISTS "Public can delete catalog products" ON public.catalog_products;
CREATE POLICY "Public can delete catalog products"
ON public.catalog_products FOR DELETE
TO anon, authenticated
USING (true);

INSERT INTO public.catalog_products (id, name, category, description, details, sizes, colors, badge, image_url, sort_order)
VALUES
  ('8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af001', 'Delantal Maestro', 'Carnicería', 'Delantal de trabajo con presencia, pensado para acompañar cada jornada.', ARRAY['Gabardina reforzada', 'Bolsillo frontal amplio', 'Tirillas regulables'], ARRAY['S a XXL'], ARRAY['Verde oliva', 'Negro', 'Crudo'], 'Infaltable', NULL, 1),
  ('8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af002', 'Chaqueta Panadera', 'Panadería', 'Una prenda cómoda y prolija para trabajar con libertad de movimiento.', ARRAY['Corte recto', 'Cierre frontal', 'Puños cómodos'], ARRAY['S a XL'], ARRAY['Blanco', 'Negro'], 'Más elegido', NULL, 2),
  ('8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af003', 'Pantalón Cargo', 'Indumentaria', 'Resistencia y practicidad para quienes no paran durante la jornada.', ARRAY['Tela durable', 'Bolsillos laterales', 'Calce cómodo'], ARRAY['36 a 54'], ARRAY['Negro', 'Gris topo', 'Azul marino'], NULL, NULL, 3),
  ('8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af004', 'Gorro Clásico', 'Accesorios', 'El detalle que completa un uniforme cuidado y profesional.', ARRAY['Ajuste posterior', 'Tela liviana', 'Fácil de lavar'], ARRAY['Talle único'], ARRAY['Blanco', 'Negro', 'Verde oliva'], 'Nuevo', NULL, 4)
ON CONFLICT (id) DO NOTHING;