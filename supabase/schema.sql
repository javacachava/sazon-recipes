-- ============================================================================
--  Sazón · Recetario — Esquema + RLS + datos de ejemplo (Supabase / PostgreSQL)
-- ----------------------------------------------------------------------------
--  Cómo usarlo:
--    1. Abre tu proyecto en https://supabase.com/dashboard
--    2. Menú lateral  ->  SQL Editor  ->  New query
--    3. Pega TODO este archivo y pulsa "Run"
--
--  El script es idempotente: puedes ejecutarlo varias veces sin problema.
-- ============================================================================

-- Necesario para gen_random_uuid()
create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
--  Limpieza previa (para re-ejecuciones)
-- ---------------------------------------------------------------------------
drop table if exists public.recetas cascade;
drop table if exists public.categorias cascade;

-- ---------------------------------------------------------------------------
--  Tabla: categorias
-- ---------------------------------------------------------------------------
create table public.categorias (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  nombre      text not null,
  descripcion text,
  emoji       text default '🍽️',
  created_at  timestamptz not null default now()
);

comment on table public.categorias is 'Categorías de recetas (desayunos, postres, etc.)';

-- ---------------------------------------------------------------------------
--  Tabla: recetas
-- ---------------------------------------------------------------------------
create table public.recetas (
  id             uuid primary key default gen_random_uuid(),
  slug           text not null unique,
  titulo         text not null,
  descripcion    text not null,
  ingredientes   text[] not null default '{}',
  pasos          text[] not null default '{}',
  tiempo_minutos integer not null check (tiempo_minutos > 0),
  porciones      integer not null default 2 check (porciones > 0),
  dificultad     text not null default 'Fácil'
                 check (dificultad in ('Fácil', 'Media', 'Difícil')),
  imagen_url     text,
  destacada      boolean not null default false,
  categoria_id   uuid references public.categorias (id) on delete set null,
  created_at     timestamptz not null default now()
);

comment on table public.recetas is 'Recetas del recetario, cada una asociada a una categoría.';

create index recetas_categoria_id_idx on public.recetas (categoria_id);
create index recetas_destacada_idx    on public.recetas (destacada);
create index recetas_dificultad_idx   on public.recetas (dificultad);

-- ============================================================================
--  Row Level Security (RLS)
-- ----------------------------------------------------------------------------
--  La landing page es 100% pública y SOLO LEE datos usando la clave `anon`.
--  Por eso habilitamos RLS y creamos únicamente políticas de SELECT para los
--  roles `anon` y `authenticated`. No se exponen INSERT / UPDATE / DELETE:
--  cualquier escritura desde el cliente queda bloqueada por defecto.
-- ============================================================================
alter table public.categorias enable row level security;
alter table public.recetas    enable row level security;

drop policy if exists "Lectura pública de categorias" on public.categorias;
create policy "Lectura pública de categorias"
  on public.categorias
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Lectura pública de recetas" on public.recetas;
create policy "Lectura pública de recetas"
  on public.recetas
  for select
  to anon, authenticated
  using (true);

-- ============================================================================
--  Datos de ejemplo — 6 categorías
-- ============================================================================
insert into public.categorias (slug, nombre, descripcion, emoji) values
  ('desayunos',      'Desayunos',      'Para empezar el día con energía.',     '🥞'),
  ('ensaladas',      'Ensaladas',      'Frescas, rápidas y llenas de color.',  '🥗'),
  ('platos-fuertes', 'Platos fuertes', 'Recetas para la comida principal.',    '🍝'),
  ('sopas',          'Sopas',          'Reconfortantes en cualquier época.',   '🍜'),
  ('postres',        'Postres',        'El broche dulce de cualquier comida.', '🍫'),
  ('vegetariano',    'Vegetariano',    'Sin carne y sin renunciar al sabor.',  '🌱');

-- ============================================================================
--  Datos de ejemplo — 12 recetas
-- ============================================================================
insert into public.recetas
  (slug, titulo, descripcion, ingredientes, pasos, tiempo_minutos, porciones, dificultad, imagen_url, destacada, categoria_id)
values
  (
    'pancakes-esponjosos',
    'Pancakes esponjosos',
    'Panqueques altos y suaves, ideales con miel de maple y fruta fresca.',
    ARRAY['200 g de harina', '2 cdtas de polvo de hornear', '1 cda de azúcar', '1 pizca de sal', '250 ml de leche', '1 huevo', '30 g de mantequilla derretida'],
    ARRAY['Mezcla la harina, el polvo de hornear, el azúcar y la sal en un bol.', 'En otro bol bate la leche, el huevo y la mantequilla.', 'Une ambas mezclas sin batir de más y deja reposar 5 minutos.', 'Cocina porciones en una sartén a fuego medio hasta que salgan burbujas y voltea.', 'Sirve caliente con miel de maple y fruta.'],
    20, 3, 'Fácil',
    'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=1200&q=70',
    true,
    (select id from public.categorias where slug = 'desayunos')
  ),
  (
    'tostadas-de-aguacate',
    'Tostadas de aguacate y huevo',
    'Pan crujiente, aguacate cremoso y huevo pochado. Desayuno completo en 15 minutos.',
    ARRAY['2 rebanadas de pan de masa madre', '1 aguacate maduro', '2 huevos', 'Jugo de medio limón', 'Sal y pimienta', 'Hojuelas de chile (opcional)'],
    ARRAY['Tuesta el pan hasta que esté dorado.', 'Machaca el aguacate con el jugo de limón, sal y pimienta.', 'Pocha los huevos en agua a fuego suave durante 3 minutos.', 'Unta el aguacate sobre el pan y coloca el huevo encima.', 'Termina con hojuelas de chile al gusto.'],
    15, 2, 'Fácil',
    'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=1200&q=70',
    true,
    (select id from public.categorias where slug = 'desayunos')
  ),
  (
    'bowl-de-yogur-y-frutos-rojos',
    'Bowl de yogur y frutos rojos',
    'Yogur natural, granola casera y una mezcla de frutos rojos. Fresco y sin cocción.',
    ARRAY['300 g de yogur natural', '80 g de granola', '150 g de frutos rojos', '1 cda de miel', '1 cda de semillas de chía'],
    ARRAY['Reparte el yogur en dos boles.', 'Añade la granola por encima.', 'Distribuye los frutos rojos y las semillas de chía.', 'Termina con un hilo de miel y sirve de inmediato.'],
    10, 2, 'Fácil',
    'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=70',
    false,
    (select id from public.categorias where slug = 'desayunos')
  ),
  (
    'ensalada-cesar-clasica',
    'Ensalada César clásica',
    'Lechuga romana crujiente, aderezo cremoso, crotones y queso parmesano.',
    ARRAY['1 lechuga romana', '50 g de queso parmesano', '2 tazas de crotones', '4 cdas de mayonesa', '1 cdta de mostaza Dijon', '1 diente de ajo', 'Jugo de medio limón', 'Sal y pimienta'],
    ARRAY['Trocea la lechuga y lávala bien.', 'Mezcla la mayonesa, la mostaza, el ajo rallado y el jugo de limón para el aderezo.', 'Salpimienta el aderezo al gusto.', 'Combina la lechuga con el aderezo.', 'Añade los crotones y el parmesano en lascas antes de servir.'],
    15, 2, 'Fácil',
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=70',
    false,
    (select id from public.categorias where slug = 'ensaladas')
  ),
  (
    'ensalada-de-quinoa-y-aguacate',
    'Ensalada de quinoa y aguacate',
    'Quinoa, aguacate, tomate cherry y un aderezo de limón. Nutritiva y saciante.',
    ARRAY['1 taza de quinoa', '2 tazas de agua', '1 aguacate', '200 g de tomate cherry', '1/4 de cebolla morada', 'Cilantro fresco', '3 cdas de aceite de oliva', 'Jugo de 1 limón', 'Sal'],
    ARRAY['Enjuaga la quinoa y cuécela en el agua con sal durante 15 minutos.', 'Deja enfriar la quinoa y pásala a un bol grande.', 'Corta el aguacate, el tomate cherry y la cebolla en cubos.', 'Mezcla el aceite, el jugo de limón y sal para el aderezo.', 'Integra todo, añade cilantro picado y sirve frío.'],
    20, 3, 'Fácil',
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=70',
    true,
    (select id from public.categorias where slug = 'ensaladas')
  ),
  (
    'pasta-al-pesto',
    'Pasta al pesto de albahaca',
    'Pesto casero de albahaca, piñones y parmesano sobre pasta al dente.',
    ARRAY['320 g de pasta larga', '60 g de hojas de albahaca', '30 g de piñones', '40 g de queso parmesano', '1 diente de ajo', '80 ml de aceite de oliva', 'Sal'],
    ARRAY['Cuece la pasta en abundante agua con sal.', 'Tritura la albahaca, los piñones, el ajo y el parmesano.', 'Añade el aceite en hilo hasta lograr una salsa homogénea.', 'Escurre la pasta y reserva un poco del agua de cocción.', 'Mezcla la pasta con el pesto y ajusta con el agua reservada.'],
    25, 4, 'Fácil',
    'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=70',
    true,
    (select id from public.categorias where slug = 'platos-fuertes')
  ),
  (
    'tacos-de-pollo-al-pastor',
    'Tacos de pollo al pastor',
    'Pollo marinado con achiote y piña, servido en tortilla de maíz con cebolla y cilantro.',
    ARRAY['600 g de pechuga de pollo', '2 cdas de pasta de achiote', '1/2 taza de jugo de piña', '2 chiles guajillo', '1 diente de ajo', '12 tortillas de maíz', '1/2 cebolla', 'Cilantro', 'Piña en cubos'],
    ARRAY['Licúa el achiote, el jugo de piña, los chiles hidratados y el ajo.', 'Marina el pollo en la mezcla durante al menos 30 minutos.', 'Asa el pollo a fuego alto hasta que esté dorado y cocido.', 'Pica el pollo en trozos pequeños.', 'Calienta las tortillas y arma los tacos con cebolla, cilantro y piña.'],
    40, 4, 'Media',
    'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=1200&q=70',
    false,
    (select id from public.categorias where slug = 'platos-fuertes')
  ),
  (
    'salmon-al-horno-con-limon',
    'Salmón al horno con limón',
    'Lomo de salmón al horno con rodajas de limón, ajo y eneldo. Listo en media hora.',
    ARRAY['2 lomos de salmón', '1 limón', '2 dientes de ajo', '2 cdas de aceite de oliva', 'Eneldo fresco', 'Sal y pimienta'],
    ARRAY['Precalienta el horno a 200 °C.', 'Coloca el salmón en una bandeja con papel para hornear.', 'Adereza con aceite, ajo picado, sal y pimienta.', 'Cubre con rodajas de limón y eneldo.', 'Hornea 15 minutos hasta que el salmón se desmenuce con facilidad.'],
    30, 2, 'Media',
    'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1200&q=70',
    false,
    (select id from public.categorias where slug = 'platos-fuertes')
  ),
  (
    'curry-de-garbanzos',
    'Curry de garbanzos y espinacas',
    'Garbanzos en salsa de tomate y leche de coco con especias. Vegano y reconfortante.',
    ARRAY['2 latas de garbanzos', '400 ml de leche de coco', '400 g de tomate triturado', '1 cebolla', '2 dientes de ajo', '1 cda de curry en polvo', '1 cdta de comino', '100 g de espinacas', 'Aceite y sal'],
    ARRAY['Sofríe la cebolla y el ajo picados en un poco de aceite.', 'Añade el curry y el comino y cocina 1 minuto.', 'Incorpora el tomate triturado y cocina 5 minutos.', 'Agrega los garbanzos escurridos y la leche de coco; hierve 15 minutos.', 'Añade las espinacas, ajusta de sal y sirve con arroz.'],
    35, 4, 'Media',
    'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=1200&q=70',
    true,
    (select id from public.categorias where slug = 'vegetariano')
  ),
  (
    'sopa-de-tomate-asado',
    'Sopa de tomate asado',
    'Tomates asados al horno con ajo y albahaca, licuados en una sopa aterciopelada.',
    ARRAY['1 kg de tomates maduros', '1 cabeza de ajo', '1 cebolla', '4 cdas de aceite de oliva', '500 ml de caldo de verduras', 'Albahaca fresca', 'Sal y pimienta'],
    ARRAY['Precalienta el horno a 200 °C.', 'Corta los tomates y la cebolla y colócalos en una bandeja con el ajo.', 'Rocía con aceite, sal y pimienta y asa 30 minutos.', 'Licúa las verduras asadas con el caldo caliente.', 'Calienta la sopa, rectifica de sal y sirve con albahaca.'],
    30, 4, 'Fácil',
    'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1200&q=70',
    false,
    (select id from public.categorias where slug = 'sopas')
  ),
  (
    'ramen-casero-expres',
    'Ramen casero exprés',
    'Caldo rápido de miso y jengibre con fideos, huevo marinado y cebollín.',
    ARRAY['2 porciones de fideos para ramen', '1 litro de caldo de pollo', '2 cdas de pasta de miso', '1 cda de salsa de soya', '1 trozo de jengibre', '2 huevos', 'Cebollín', 'Alga nori'],
    ARRAY['Cuece los huevos 7 minutos y pásalos a agua con hielo.', 'Calienta el caldo con el jengibre en láminas durante 10 minutos.', 'Disuelve el miso y la salsa de soya en el caldo sin dejar que hierva.', 'Cuece los fideos según el paquete y repártelos en dos boles.', 'Vierte el caldo, añade el huevo partido, el cebollín y el nori.'],
    30, 2, 'Media',
    'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1200&q=70',
    true,
    (select id from public.categorias where slug = 'sopas')
  ),
  (
    'brownies-de-chocolate',
    'Brownies de chocolate',
    'Brownies densos y húmedos, con corteza fina y centro fundente.',
    ARRAY['200 g de chocolate negro', '150 g de mantequilla', '200 g de azúcar', '3 huevos', '100 g de harina', '30 g de cacao en polvo', '1 pizca de sal'],
    ARRAY['Precalienta el horno a 180 °C y forra un molde cuadrado.', 'Derrite el chocolate con la mantequilla a baño María.', 'Bate los huevos con el azúcar hasta que espumen.', 'Integra el chocolate y luego la harina, el cacao y la sal.', 'Hornea 22 minutos; el centro debe quedar ligeramente húmedo.'],
    35, 9, 'Fácil',
    'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1200&q=70',
    false,
    (select id from public.categorias where slug = 'postres')
  ),
  (
    'cheesecake-sin-horno',
    'Cheesecake sin horno',
    'Base de galleta y crema de queso batida con nata. Se cuaja en el refrigerador.',
    ARRAY['200 g de galletas tipo Digestive', '90 g de mantequilla derretida', '400 g de queso crema', '200 ml de nata para montar', '100 g de azúcar glas', '1 cdta de extracto de vainilla', 'Mermelada de frutos rojos'],
    ARRAY['Tritura las galletas y mézclalas con la mantequilla.', 'Presiona la mezcla en la base de un molde y refrigera 15 minutos.', 'Bate el queso crema con el azúcar glas y la vainilla.', 'Monta la nata e incorpórala con movimientos envolventes.', 'Vierte sobre la base y refrigera al menos 4 horas; cubre con mermelada.'],
    20, 8, 'Media',
    'https://images.unsplash.com/photo-1567171466295-4afa63d45416?auto=format&fit=crop&w=1200&q=70',
    true,
    (select id from public.categorias where slug = 'postres')
  );

-- ============================================================================
--  Verificación rápida (opcional)
-- ============================================================================
-- select c.nombre, count(r.id) as recetas
-- from public.categorias c
-- left join public.recetas r on r.categoria_id = c.id
-- group by c.nombre
-- order by c.nombre;
