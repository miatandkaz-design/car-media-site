-- products テーブルへの INSERT / DELETE を許可（sync:products 用）
-- Supabase SQL Editor で実行してください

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

drop policy if exists "products are updatable for admin" on public.products;
create policy "products are updatable for admin"
  on public.products for update
  to anon, authenticated
  using (true)
  with check (true);
