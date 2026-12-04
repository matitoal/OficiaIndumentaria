/*
# Update the OFICIA product collection

1. Product catalog changes
- Updates the four original placeholder products to the real OFICIA collection:
  - Remeras clásicas.
  - Buzo cuello redondo.
  - Camperas.
  - Delantales.
- Adds four additional catalog products:
  - Pantalones náuticos.
  - Delantal de mujer (ponchito).
  - Cofias.
  - Camperas de abrigo.

2. Product information
- Stores the colors and materials provided by the business.
- Keeps `image_url` empty so real product photos can be added later.
- Keeps the catalog ordered for a clear public presentation.

3. Data safety
- No products, columns, or tables are deleted.
- Existing product IDs are preserved when their product entry is updated.
- New entries use stable IDs and are safe to apply more than once.
*/

UPDATE public.catalog_products
SET name = 'Remeras clásicas',
    category = 'Remeras',
    description = 'Remeras lisas para uso diario y equipos de trabajo.',
    details = ARRAY['Tela cómoda', 'Corte clásico', 'Ideales para uniformar'],
    sizes = ARRAY['S a XXL'],
    colors = ARRAY['Blanco', 'Negro', 'Azul', 'Gris', 'Gris melange', 'Gris topo', 'Verdes', 'Bordo'],
    badge = 'Más elegidas',
    image_url = NULL,
    sort_order = 1,
    updated_at = now()
WHERE id = '8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af001';

UPDATE public.catalog_products
SET name = 'Buzo cuello redondo',
    category = 'Buzos',
    description = 'Buzo de cuello redondo para trabajar cómodo todo el año.',
    details = ARRAY['Algodón y acetato', 'Cuello redondo', 'Abrigo liviano'],
    sizes = ARRAY['S a XXL'],
    colors = ARRAY['Blanco', 'Negro', 'Azul', 'Rojo', 'Verde'],
    badge = 'Infaltable',
    image_url = NULL,
    sort_order = 2,
    updated_at = now()
WHERE id = '8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af002';

UPDATE public.catalog_products
SET name = 'Camperas',
    category = 'Camperas',
    description = 'Camperas prácticas para completar el uniforme de tu equipo.',
    details = ARRAY['Cierre frontal', 'Uso diario', 'Corte cómodo'],
    sizes = ARRAY['S a XXL'],
    colors = ARRAY['Blanco', 'Negro', 'Azul', 'Rojo', 'Verde'],
    badge = NULL,
    image_url = NULL,
    sort_order = 3,
    updated_at = now()
WHERE id = '8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af003';

UPDATE public.catalog_products
SET name = 'Delantales',
    category = 'Delantales',
    description = 'Delantales para carnicerías, panaderías y gastronomía.',
    details = ARRAY['Modelos de trabajo', 'Bolsillos prácticos', 'Colores a consultar'],
    sizes = ARRAY['Consultar'],
    colors = ARRAY['Múltiples colores a consultar'],
    badge = 'Para consultar',
    image_url = NULL,
    sort_order = 4,
    updated_at = now()
WHERE id = '8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af004';

INSERT INTO public.catalog_products (id, name, category, description, details, sizes, colors, badge, image_url, sort_order)
VALUES
  ('8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af005', 'Pantalones náuticos', 'Pantalones', 'Pantalones resistentes y cómodos para acompañar la jornada.', ARRAY['Tela Arsiel en blanco', 'Calce cómodo', 'Uso profesional'], ARRAY['Consultar'], ARRAY['Blanco', 'Negro', 'Azul'], NULL, NULL, 5),
  ('8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af006', 'Delantal de mujer', 'Delantales', 'Ponchito cómodo para trabajar con una presentación prolija.', ARRAY['Modelo ponchito', 'Calce cómodo', 'Varios colores'], ARRAY['Consultar'], ARRAY['Consultar'], NULL, NULL, 6),
  ('8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af007', 'Cofias', 'Accesorios', 'Cofias para completar la indumentaria profesional.', ARRAY['Ajuste cómodo', 'Tela liviana', 'Uso gastronómico'], ARRAY['Talle único'], ARRAY['Consultar'], NULL, NULL, 7),
  ('8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af008', 'Camperas de abrigo', 'Abrigo', 'Abrigo para trabajar cómodo durante los días de frío.', ARRAY['Abrigo para exterior', 'Calce cómodo', 'Ideal para equipos'], ARRAY['Consultar'], ARRAY['Consultar'], 'Temporada', NULL, 8)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  details = EXCLUDED.details,
  sizes = EXCLUDED.sizes,
  colors = EXCLUDED.colors,
  badge = EXCLUDED.badge,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();