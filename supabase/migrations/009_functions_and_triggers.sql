-- ============================================
-- Migration 009: Functions, Triggers, and Delivery Fee Tiers
-- ============================================

-- ──────────────────────────────────────────────
-- Auto-update updated_at timestamp
-- ──────────────────────────────────────────────
create or replace function update_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger set_products_updated_at
  before update on products
  for each row execute function update_updated_at();

create trigger set_orders_updated_at
  before update on orders
  for each row execute function update_updated_at();

create trigger set_profiles_updated_at
  before update on profiles
  for each row execute function update_updated_at();

-- ──────────────────────────────────────────────
-- Delivery fee tiers (county-based)
-- ──────────────────────────────────────────────
create table delivery_fee_tiers (
  id uuid primary key default gen_random_uuid(),
  tier_name text not null,                    -- 'nairobi', 'surrounding', 'nationwide'
  counties text[] not null,                    -- array of county names
  fee numeric(12,2) not null check (fee >= 0),
  estimated_days text not null,                -- '1-2 days', '3-5 days', etc.
  is_active boolean not null default true
);

alter table delivery_fee_tiers enable row level security;

create policy "public reads delivery fees"
on delivery_fee_tiers for select using (is_active = true);

create policy "staff manage delivery fees"
on delivery_fee_tiers for all using (
  exists (select 1 from profiles where id = auth.uid() and role in ('admin','staff'))
) with check (
  exists (select 1 from profiles where id = auth.uid() and role in ('admin','staff'))
);

-- Seed delivery tiers
insert into delivery_fee_tiers (tier_name, counties, fee, estimated_days) values
  ('nairobi', array['Nairobi'], 500.00, '1-2 business days'),
  ('surrounding', array['Kiambu','Machakos','Kajiado','Murang''a','Nakuru'], 1000.00, '2-4 business days'),
  ('nationwide', array['Mombasa','Kisumu','Eldoret','Nyeri','Meru','Nanyuki','Thika','Malindi','Lamu','Garissa','Wajir','Marsabit','Isiolo','Turkana','West Pokot','Baringo','Uasin Gishu','Trans Nzoia','Bungoma','Kakamega','Vihiga','Busia','Siaya','Kisii','Nyamira','Migori','Homa Bay','Kericho','Bomet','Narok','Laikipia','Samburu','Tharaka Nithi','Embu','Kitui','Makueni','Nyandarua','Kirinyaga','Taita Taveta','Kwale','Kilifi','Tana River','Mandera'], 2000.00, '4-7 business days');
