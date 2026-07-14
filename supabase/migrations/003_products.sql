-- ============================================
-- Migration 003: Products, Variants, Images, Junction
-- ============================================

create table products (
  id uuid primary key default gen_random_uuid(),
  sku text not null unique,
  name text not null,
  slug text not null unique,
  description text,
  base_price numeric(12,2) not null check (base_price >= 0),
  sale_price numeric(12,2) check (sale_price >= 0 and sale_price <= base_price),
  is_on_sale boolean not null default false,
  is_new_arrival boolean not null default true,
  is_featured boolean not null default false,
  sales_count int not null default 0,
  material text,
  attributes jsonb not null default '{}',
  dimensions jsonb,
  weight_kg numeric(8,2),
  stock_quantity int not null default 0 check (stock_quantity >= 0),
  status text not null default 'draft' check (status in ('draft','active','archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_products_status on products(status);
create index idx_products_sales_count on products(sales_count desc);
create index idx_products_created_at on products(created_at desc);

-- Full-text search index
alter table products add column search_vector tsvector
  generated always as (
    setweight(to_tsvector('english', coalesce(name, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(description, '')), 'B') ||
    setweight(to_tsvector('english', coalesce(material, '')), 'C')
  ) stored;

create index idx_products_search on products using gin(search_vector);

-- Product <-> Category junction (many-to-many, spans all 3 systems)
create table product_categories (
  product_id uuid not null references products(id) on delete cascade,
  category_id uuid not null references categories(id) on delete cascade,
  primary key (product_id, category_id)
);

create index idx_product_categories_category on product_categories(category_id);

-- Variants
create table product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  variant_name text not null,
  color text,
  fabric text,
  size text,
  sku_suffix text not null,
  price_override numeric(12,2),
  stock_quantity int not null default 0 check (stock_quantity >= 0),
  created_at timestamptz not null default now(),
  unique (product_id, sku_suffix)
);

-- Images
create table product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  variant_id uuid references product_variants(id) on delete cascade,
  storage_path text not null,
  alt_text text,
  display_order int not null default 0
);
