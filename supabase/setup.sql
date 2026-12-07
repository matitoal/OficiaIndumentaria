-- OFICIA: configuración completa para un proyecto Supabase nuevo.
-- Pegar todo en SQL Editor y apretar "Run". Se puede correr más de una vez.

create table if not exists public.catalog_products (
  id uuid primary key,
  name text not null,
  category text not null,
  description text not null,
  details text[] not null default '{}',
  sizes text[] not null default '{}',
  colors text[] not null default '{}',
  badge text,
  image_url text,
  image_urls text[] not null default '{}',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- La web solo puede LEER. Para editar se usa el panel de Supabase.
alter table public.catalog_products enable row level security;
revoke insert, update, delete on public.catalog_products from anon, authenticated;
grant select on public.catalog_products to anon, authenticated;
drop policy if exists "Public can view catalog products" on public.catalog_products;
create policy "Public can view catalog products" on public.catalog_products
  for select to anon, authenticated using (true);

-- Carpeta pública para subir fotos nuevas (Storage > productos).
insert into storage.buckets (id, name, public)
values ('productos', 'productos', true)
on conflict (id) do nothing;

insert into public.catalog_products
  (id, name, category, description, details, sizes, colors, badge, image_url, image_urls, sort_order)
values
  ('8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af001','Remeras clásicas','Remeras','Remeras lisas para uso diario y equipos de trabajo.',
    array['Tela cómoda','Corte clásico','Ideales para uniformar'],array['S a XXL'],
    array['Blanco','Negro','Azul','Gris','Gris melange','Gris topo','Verdes','Bordo'],'Más elegidas',null,
    array['/images/remera.jpg','/images/remeras.jpg'],1),
  ('8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af002','Buzo cuello redondo','Buzos','Buzo de cuello redondo para trabajar cómodo todo el año.',
    array['Algodón y acetato','Cuello redondo','Abrigo liviano'],array['S a XXL'],
    array['Blanco','Negro','Azul','Rojo','Verde'],null,null,
    array['/images/image.png','/images/buzo.png'],2),
  ('8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af003','Camperas','Camperas','Camperas prácticas para completar el uniforme de tu equipo.',
    array['Cierre frontal','Uso diario','Corte cómodo'],array['S a XXL'],
    array['Blanco','Negro','Azul','Rojo','Verde'],null,null,
    array['/images/foto_1_pro_(1).png','/images/foto_3_pro.png'],3),
  ('8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af004','Delantales','Delantales','Delantales para carnicerías, panaderías y gastronomía.',
    array['Modelos de trabajo','Bolsillos prácticos','Colores según pedido'],array['Consultar'],
    array['Múltiples colores según pedido'],null,null,
    array['/images/delantal_rojo.jpg','/images/segunda_delantal_rojo.jpg'],4),
  ('8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af005','Pantalones náuticos','Pantalones','Pantalones resistentes y cómodos para acompañar la jornada.',
    array['Tela Arsiel en blanco','Calce cómodo','Uso profesional'],array['Consultar'],
    array['Blanco','Negro','Azul'],null,null,
    array['/images/pantalon_2.jpg','/images/pantalon_1.jpg'],5),
  ('8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af006','Delantal de mujer','Delantales','Ponchito cómodo para trabajar con una presentación prolija.',
    array['Modelo ponchito','Calce cómodo','Varios colores'],array['Consultar'],
    array['Múltiples colores según pedido'],null,null,
    array['/images/ponchito_1.jpg','/images/ponchito_2.jpg'],6),
  ('8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af007','Cofias','Accesorios','Cofias para completar la indumentaria profesional.',
    array['Ajuste cómodo','Tela liviana','Uso gastronómico'],array['Talle único'],
    array['Consultar'],null,null,
    array['/images/cofia_2.jpg','/images/cofia_1.jpg'],7),
  ('8b7fc4ce-38bc-4cd4-a3f6-0dcf1c5af008','Camperas de abrigo','Abrigo','Abrigo para trabajar cómodo durante los días de frío.',
    array['Abrigo para exterior','Calce cómodo','Ideal para equipos'],array['Consultar'],
    array['Consultar'],null,'/images/campera_de_abrigo.jpg','{}',8)
on conflict (id) do update set
  name=excluded.name, category=excluded.category, description=excluded.description,
  details=excluded.details, sizes=excluded.sizes, colors=excluded.colors, badge=excluded.badge,
  image_url=excluded.image_url, image_urls=excluded.image_urls, sort_order=excluded.sort_order,
  updated_at=now();
