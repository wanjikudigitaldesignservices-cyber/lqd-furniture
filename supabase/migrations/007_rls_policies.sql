-- ============================================
-- Migration 007: Row Level Security Policies
-- Deny-by-default on every table, explicit allow only.
-- ============================================

-- ──────────────────────────────────────────────
-- PROFILES
-- ──────────────────────────────────────────────
alter table profiles enable row level security;

create policy "users read own profile"
on profiles for select using (auth.uid() = id);

create policy "users update own profile"
on profiles for update using (auth.uid() = id)
with check (auth.uid() = id);

-- Admin/staff can read all profiles
create policy "staff read all profiles"
on profiles for select using (
  exists (select 1 from profiles p where p.id = auth.uid() and p.role in ('admin','staff'))
);

-- ──────────────────────────────────────────────
-- CATEGORIES — public read, staff/admin write
-- ──────────────────────────────────────────────
alter table categories enable row level security;

create policy "public reads active categories"
on categories for select using (is_active = true);

create policy "staff manage categories"
on categories for all using (
  exists (select 1 from profiles where id = auth.uid() and role in ('admin','staff'))
) with check (
  exists (select 1 from profiles where id = auth.uid() and role in ('admin','staff'))
);

-- ──────────────────────────────────────────────
-- PRODUCTS — public read active, staff/admin write
-- ──────────────────────────────────────────────
alter table products enable row level security;

create policy "public reads active products"
on products for select using (status = 'active');

create policy "staff manage products"
on products for all using (
  exists (select 1 from profiles where id = auth.uid() and role in ('admin','staff'))
) with check (
  exists (select 1 from profiles where id = auth.uid() and role in ('admin','staff'))
);

-- ──────────────────────────────────────────────
-- PRODUCT_CATEGORIES — public read, staff/admin write
-- ──────────────────────────────────────────────
alter table product_categories enable row level security;

create policy "public reads product categories"
on product_categories for select using (true);

create policy "staff manage product categories"
on product_categories for all using (
  exists (select 1 from profiles where id = auth.uid() and role in ('admin','staff'))
) with check (
  exists (select 1 from profiles where id = auth.uid() and role in ('admin','staff'))
);

-- ──────────────────────────────────────────────
-- PRODUCT_VARIANTS — public read, staff/admin write
-- ──────────────────────────────────────────────
alter table product_variants enable row level security;

create policy "public reads variants"
on product_variants for select using (true);

create policy "staff manage variants"
on product_variants for all using (
  exists (select 1 from profiles where id = auth.uid() and role in ('admin','staff'))
) with check (
  exists (select 1 from profiles where id = auth.uid() and role in ('admin','staff'))
);

-- ──────────────────────────────────────────────
-- PRODUCT_IMAGES — public read, staff/admin write
-- ──────────────────────────────────────────────
alter table product_images enable row level security;

create policy "public reads images"
on product_images for select using (true);

create policy "staff manage images"
on product_images for all using (
  exists (select 1 from profiles where id = auth.uid() and role in ('admin','staff'))
) with check (
  exists (select 1 from profiles where id = auth.uid() and role in ('admin','staff'))
);

-- ──────────────────────────────────────────────
-- CART_ITEMS — strictly own rows
-- ──────────────────────────────────────────────
alter table cart_items enable row level security;

create policy "users manage own cart"
on cart_items for all using (auth.uid() = user_id)
with check (auth.uid() = user_id);

-- ──────────────────────────────────────────────
-- ADDRESSES — strictly own rows
-- ──────────────────────────────────────────────
alter table addresses enable row level security;

create policy "users manage own addresses"
on addresses for all using (auth.uid() = user_id)
with check (auth.uid() = user_id);

-- ──────────────────────────────────────────────
-- ORDERS — users read/create own, NO client update
-- Status transitions happen only in Edge Functions (service role).
-- ──────────────────────────────────────────────
alter table orders enable row level security;

create policy "users view own orders"
on orders for select using (auth.uid() = user_id);

create policy "users create own orders"
on orders for insert with check (auth.uid() = user_id);

-- Staff can read + update orders (for processing → shipped → delivered)
create policy "staff manage orders"
on orders for all using (
  exists (select 1 from profiles where id = auth.uid() and role in ('admin','staff'))
) with check (
  exists (select 1 from profiles where id = auth.uid() and role in ('admin','staff'))
);

-- ──────────────────────────────────────────────
-- ORDER_ITEMS — read via parent order ownership
-- Insert only from Edge Functions (service role bypasses RLS)
-- ──────────────────────────────────────────────
alter table order_items enable row level security;

create policy "users view own order items"
on order_items for select using (
  exists (select 1 from orders where orders.id = order_items.order_id and orders.user_id = auth.uid())
);

-- Staff can read all order items
create policy "staff read order items"
on order_items for select using (
  exists (select 1 from profiles where id = auth.uid() and role in ('admin','staff'))
);

-- ──────────────────────────────────────────────
-- REVIEWS — public read approved, author manages own
-- ──────────────────────────────────────────────
alter table reviews enable row level security;

create policy "public reads approved reviews"
on reviews for select using (is_approved = true);

create policy "authors read own reviews"
on reviews for select using (auth.uid() = user_id);

create policy "authors create own review"
on reviews for insert with check (auth.uid() = user_id);

create policy "authors update own review"
on reviews for update using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "authors delete own review"
on reviews for delete using (auth.uid() = user_id);

-- Staff can manage all reviews (approve/reject)
create policy "staff manage reviews"
on reviews for all using (
  exists (select 1 from profiles where id = auth.uid() and role in ('admin','staff'))
) with check (
  exists (select 1 from profiles where id = auth.uid() and role in ('admin','staff'))
);

-- ──────────────────────────────────────────────
-- WISHLIST_ITEMS — strictly own rows
-- ──────────────────────────────────────────────
alter table wishlist_items enable row level security;

create policy "users manage own wishlist"
on wishlist_items for all using (auth.uid() = user_id)
with check (auth.uid() = user_id);
