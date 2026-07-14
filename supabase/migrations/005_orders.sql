-- ============================================
-- Migration 005: Orders and Order Items
-- ============================================

-- Sequence for order numbers
create sequence order_number_seq start 1;

create or replace function generate_order_number()
returns text
language plpgsql
as $$
declare
  seq_val int;
begin
  seq_val := nextval('order_number_seq');
  return 'LQD-' || extract(year from now())::text || '-' || lpad(seq_val::text, 5, '0');
end;
$$;

create table orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique default generate_order_number(),
  user_id uuid not null references auth.users(id),
  status order_status not null default 'pending_payment',
  address_id uuid references addresses(id),
  delivery_method delivery_method not null default 'courier',
  delivery_fee numeric(12,2) not null default 0,
  subtotal numeric(12,2) not null,
  total numeric(12,2) not null,
  intasend_checkout_id text,
  paid_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_orders_user on orders(user_id);
create index idx_orders_status on orders(status);

create table order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  product_id uuid not null references products(id),
  variant_id uuid references product_variants(id),
  product_name_snapshot text not null,
  unit_price_snapshot numeric(12,2) not null,
  quantity int not null check (quantity > 0)
);
