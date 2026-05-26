-- Supabase SQL Editor で実行（posts テーブルが未作成の場合）
-- 既存テーブルがある場合は INSERT のみ実行してください。

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  content text not null,
  category text,
  car_model text,
  maker text,
  image_url text,
  created_at timestamptz not null default now()
);

alter table public.posts enable row level security;

create policy "posts are publicly readable"
  on public.posts for select
  to anon, authenticated
  using (true);

insert into public.posts (slug, title, content, category, car_model)
values
  (
    'nd-roadster-intro',
    'NDロードスターとは？軽量FRスポーツのカスタム入門',
    'NDロードスターはマツダが2015年に発売した4代目ロードスターです。FRレイアウトと軽量ボディを活かしたカスタムが人気です。

本記事はSupabase postsテーブルから取得したサンプル記事です。車高調・ホイール・マフラーなど、パーツ選定の記事を今後追加していきます。',
    '車高調',
    'NDロードスター'
  ),
  (
    'gr86-wheel-basics',
    'GR86のホイール選び｜純正サイズから考える',
    'GR86の純正タイヤサイズは215/45R17です。インチアップを検討する際は、タイヤ外径・オフセット・フェンダーとの干渉を確認しましょう。

この記事もSupabaseから配信される動的コンテンツのサンプルです。',
    'ホイール',
    'GR86'
  )
on conflict (slug) do nothing;
