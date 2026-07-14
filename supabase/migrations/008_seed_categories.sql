-- ============================================
-- Migration 008: Seed Category Taxonomy
-- All 3 systems: room, product_type, style
-- ============================================

-- ──────────────────────────────────────────────
-- SHOP BY ROOM
-- ──────────────────────────────────────────────

-- Living Room
insert into categories (id, system, parent_id, name, slug, display_order) values
  ('a0000000-0000-0000-0000-000000000001', 'room', null, 'Living Room', 'living-room', 1);
insert into categories (system, parent_id, name, slug, display_order) values
  ('room', 'a0000000-0000-0000-0000-000000000001', 'Sofas & Sectionals', 'sofas-sectionals', 1),
  ('room', 'a0000000-0000-0000-0000-000000000001', 'Coffee Tables', 'coffee-tables-lr', 2),
  ('room', 'a0000000-0000-0000-0000-000000000001', 'TV Stands & Media Consoles', 'tv-stands-media-consoles', 3),
  ('room', 'a0000000-0000-0000-0000-000000000001', 'Accent Chairs', 'accent-chairs', 4),
  ('room', 'a0000000-0000-0000-0000-000000000001', 'Poufs & Ottomans', 'poufs-ottomans', 5);

-- Bedroom
insert into categories (id, system, parent_id, name, slug, display_order) values
  ('a0000000-0000-0000-0000-000000000002', 'room', null, 'Bedroom', 'bedroom', 2);
insert into categories (system, parent_id, name, slug, display_order) values
  ('room', 'a0000000-0000-0000-0000-000000000002', 'Beds & Bed Frames', 'beds-bed-frames', 1),
  ('room', 'a0000000-0000-0000-0000-000000000002', 'Mattresses', 'mattresses', 2),
  ('room', 'a0000000-0000-0000-0000-000000000002', 'Nightstands', 'nightstands', 3),
  ('room', 'a0000000-0000-0000-0000-000000000002', 'Wardrobes & Armoires', 'wardrobes-armoires', 4),
  ('room', 'a0000000-0000-0000-0000-000000000002', 'Dressers', 'dressers-br', 5);

-- Dining & Kitchen
insert into categories (id, system, parent_id, name, slug, display_order) values
  ('a0000000-0000-0000-0000-000000000003', 'room', null, 'Dining & Kitchen', 'dining-kitchen', 3);
insert into categories (system, parent_id, name, slug, display_order) values
  ('room', 'a0000000-0000-0000-0000-000000000003', 'Dining Tables', 'dining-tables-dk', 1),
  ('room', 'a0000000-0000-0000-0000-000000000003', 'Dining Chairs', 'dining-chairs', 2),
  ('room', 'a0000000-0000-0000-0000-000000000003', 'Bar & Counter Stools', 'bar-counter-stools', 3),
  ('room', 'a0000000-0000-0000-0000-000000000003', 'Sideboards & Buffets', 'sideboards-buffets', 4),
  ('room', 'a0000000-0000-0000-0000-000000000003', 'Kitchen Carts', 'kitchen-carts', 5);

-- Home Office
insert into categories (id, system, parent_id, name, slug, display_order) values
  ('a0000000-0000-0000-0000-000000000004', 'room', null, 'Home Office', 'home-office', 4);
insert into categories (system, parent_id, name, slug, display_order) values
  ('room', 'a0000000-0000-0000-0000-000000000004', 'Desks', 'desks', 1),
  ('room', 'a0000000-0000-0000-0000-000000000004', 'Ergonomic Chairs', 'ergonomic-chairs', 2),
  ('room', 'a0000000-0000-0000-0000-000000000004', 'Bookcases & Shelving', 'bookcases-shelving', 3),
  ('room', 'a0000000-0000-0000-0000-000000000004', 'Filing Cabinets', 'filing-cabinets', 4);

-- Outdoor & Patio
insert into categories (id, system, parent_id, name, slug, display_order) values
  ('a0000000-0000-0000-0000-000000000005', 'room', null, 'Outdoor & Patio', 'outdoor-patio', 5);
insert into categories (system, parent_id, name, slug, display_order) values
  ('room', 'a0000000-0000-0000-0000-000000000005', 'Outdoor Lounge Sets', 'outdoor-lounge-sets', 1),
  ('room', 'a0000000-0000-0000-0000-000000000005', 'Patio Dining', 'patio-dining', 2),
  ('room', 'a0000000-0000-0000-0000-000000000005', 'Sun Loungers', 'sun-loungers', 3),
  ('room', 'a0000000-0000-0000-0000-000000000005', 'Umbrellas', 'umbrellas', 4);

-- ──────────────────────────────────────────────
-- SHOP BY TYPE
-- ──────────────────────────────────────────────

-- Seating
insert into categories (id, system, parent_id, name, slug, display_order) values
  ('b0000000-0000-0000-0000-000000000001', 'product_type', null, 'Seating', 'seating', 1);
insert into categories (system, parent_id, name, slug, display_order) values
  ('product_type', 'b0000000-0000-0000-0000-000000000001', 'Couches', 'couches', 1),
  ('product_type', 'b0000000-0000-0000-0000-000000000001', 'Armchairs', 'armchairs', 2),
  ('product_type', 'b0000000-0000-0000-0000-000000000001', 'Recliners', 'recliners', 3),
  ('product_type', 'b0000000-0000-0000-0000-000000000001', 'Benches', 'benches', 4),
  ('product_type', 'b0000000-0000-0000-0000-000000000001', 'Stools', 'stools', 5);

-- Tables
insert into categories (id, system, parent_id, name, slug, display_order) values
  ('b0000000-0000-0000-0000-000000000002', 'product_type', null, 'Tables', 'tables', 2);
insert into categories (system, parent_id, name, slug, display_order) values
  ('product_type', 'b0000000-0000-0000-0000-000000000002', 'Dining Tables', 'dining-tables', 1),
  ('product_type', 'b0000000-0000-0000-0000-000000000002', 'Coffee Tables', 'coffee-tables', 2),
  ('product_type', 'b0000000-0000-0000-0000-000000000002', 'Side & End Tables', 'side-end-tables', 3),
  ('product_type', 'b0000000-0000-0000-0000-000000000002', 'Console Tables', 'console-tables', 4);

-- Storage & Organization
insert into categories (id, system, parent_id, name, slug, display_order) values
  ('b0000000-0000-0000-0000-000000000003', 'product_type', null, 'Storage & Organization', 'storage-organization', 3);
insert into categories (system, parent_id, name, slug, display_order) values
  ('product_type', 'b0000000-0000-0000-0000-000000000003', 'Cabinets', 'cabinets', 1),
  ('product_type', 'b0000000-0000-0000-0000-000000000003', 'Wall Shelves', 'wall-shelves', 2),
  ('product_type', 'b0000000-0000-0000-0000-000000000003', 'TV Units', 'tv-units', 3),
  ('product_type', 'b0000000-0000-0000-0000-000000000003', 'Dressers', 'dressers', 4);

-- Decor & Accents
insert into categories (id, system, parent_id, name, slug, display_order) values
  ('b0000000-0000-0000-0000-000000000004', 'product_type', null, 'Decor & Accents', 'decor-accents', 4);
insert into categories (system, parent_id, name, slug, display_order) values
  ('product_type', 'b0000000-0000-0000-0000-000000000004', 'Area Rugs', 'area-rugs', 1),
  ('product_type', 'b0000000-0000-0000-0000-000000000004', 'Lighting', 'lighting', 2),
  ('product_type', 'b0000000-0000-0000-0000-000000000004', 'Mirrors', 'mirrors', 3),
  ('product_type', 'b0000000-0000-0000-0000-000000000004', 'Wall Art', 'wall-art', 4),
  ('product_type', 'b0000000-0000-0000-0000-000000000004', 'Throw Pillows', 'throw-pillows', 5);

-- ──────────────────────────────────────────────
-- SHOP BY STYLE
-- ──────────────────────────────────────────────
insert into categories (system, parent_id, name, slug, display_order) values
  ('style', null, 'Modern', 'modern', 1),
  ('style', null, 'Minimalist', 'minimalist', 2),
  ('style', null, 'Rustic', 'rustic', 3),
  ('style', null, 'Industrial', 'industrial', 4),
  ('style', null, 'Mid-Century Modern', 'mid-century-modern', 5);
