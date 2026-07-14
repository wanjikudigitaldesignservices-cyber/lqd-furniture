-- ============================================
-- Migration 001: Enums and Profiles
-- ============================================

-- Enums
create type category_system as enum ('room', 'product_type', 'style');
create type order_status as enum ('pending_payment','paid','processing','shipped','delivered','cancelled','refunded');
create type delivery_method as enum ('courier','pickup');
create type user_role as enum ('customer','staff','admin');

-- Profiles (extends auth.users)
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  role user_role not null default 'customer',
  marketing_opt_in boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', ''));
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
