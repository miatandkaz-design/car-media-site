-- products 検索用カラム（パーツ検索ページ用）
-- Supabase SQL Editor で実行してください

alter table public.products add column if not exists car_slug text;
alter table public.products add column if not exists brand_slug text;
alter table public.products add column if not exists category_slug text;

create index if not exists products_car_slug_idx on public.products (car_slug);
create index if not exists products_brand_slug_idx on public.products (brand_slug);
create index if not exists products_category_slug_idx on public.products (category_slug);
create index if not exists products_title_idx on public.products (title);
