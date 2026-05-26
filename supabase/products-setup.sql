-- products テーブル（スクレイプ商品の保存用）
-- Supabase SQL Editor で実行してください

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  product_url text not null,
  image_url text,
  car_slug text,
  brand_slug text,
  category_slug text,
  created_at timestamptz not null default now(),
  constraint products_product_url_key unique (product_url)
);

alter table public.products add column if not exists car_slug text;
alter table public.products add column if not exists brand_slug text;
alter table public.products add column if not exists category_slug text;

-- 既存テーブルが product_name の場合は title にリネーム
do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'products' and column_name = 'product_name'
  ) and not exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'products' and column_name = 'title'
  ) then
    alter table public.products rename column product_name to title;
  end if;
end $$;

alter table public.products enable row level security;

drop policy if exists "products are publicly readable" on public.products;
create policy "products are publicly readable"
  on public.products for select
  to anon, authenticated
  using (true);

drop policy if exists "products are insertable for admin" on public.products;
create policy "products are insertable for admin"
  on public.products for insert
  to anon, authenticated
  with check (true);

drop policy if exists "products are deletable for admin" on public.products;
create policy "products are deletable for admin"
  on public.products for delete
  to anon, authenticated
  using (true);
