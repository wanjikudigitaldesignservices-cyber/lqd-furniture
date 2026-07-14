-- ============================================
-- Migration 002: Categories
-- ============================================

create table categories (
  id uuid primary key default gen_random_uuid(),
  system category_system not null,
  parent_id uuid references categories(id) on delete cascade,
  name text not null,
  slug text not null,
  image_url text,
  display_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (system, slug)
);

create index idx_categories_system_parent on categories(system, parent_id);
