-- ============================================
-- Migration 004: Cart Items and Addresses
-- ============================================

create table cart_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references products(id) on delete cascade,
  variant_id uuid references product_variants(id) on delete cascade,
  quantity int not null default 1 check (quantity > 0),
  created_at timestamptz not null default now(),
  unique (user_id, product_id, variant_id)
);

create table addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  label text,
  recipient_name text not null,
  phone text not null,
  county text not null,
  town text not null,
  street_address text not null,
  delivery_notes text,
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);
