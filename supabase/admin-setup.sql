-- 管理画面から記事を保存するためのセットアップ
-- Supabase SQL Editor で実行してください

-- maker カラム（既存の marker がある場合はリネーム）
do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'posts' and column_name = 'marker'
  ) and not exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'posts' and column_name = 'maker'
  ) then
    alter table public.posts rename column marker to maker;
  end if;
end $$;

alter table public.posts add column if not exists maker text;
alter table public.posts add column if not exists seo_description text;

-- 読み取りポリシー（未設定の場合）
do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'posts' and policyname = 'posts are publicly readable'
  ) then
    create policy "posts are publicly readable"
      on public.posts for select
      to anon, authenticated
      using (true);
  end if;
end $$;

-- 管理 through anon key からの INSERT を許可（本番では認証付き admin のみに限定推奨）
drop policy if exists "posts are insertable for admin" on public.posts;
create policy "posts are insertable for admin"
  on public.posts for insert
  to anon, authenticated
  with check (true);

-- 管理 through anon key からの DELETE を許可（本番では認証付き admin のみに限定推奨）
drop policy if exists "posts are deletable for admin" on public.posts;
create policy "posts are deletable for admin"
  on public.posts for delete
  to anon, authenticated
  using (true);

-- ユーザー要望
create table if not exists public.user_requests (
  id uuid primary key default gen_random_uuid(),
  message text not null,
  created_at timestamptz not null default now(),
  handled_at timestamptz
);

alter table public.user_requests enable row level security;

drop policy if exists "user_requests insertable by anyone" on public.user_requests;
create policy "user_requests insertable by anyone"
  on public.user_requests for insert
  to anon, authenticated
  with check (true);

drop policy if exists "user_requests readable for admin" on public.user_requests;
create policy "user_requests readable for admin"
  on public.user_requests for select
  to anon, authenticated
  using (true);

drop policy if exists "user_requests updatable for admin" on public.user_requests;
create policy "user_requests updatable for admin"
  on public.user_requests for update
  to anon, authenticated
  using (true);
