-- Migration 010: Seed Real Kenyan Furniture Products

DO $$
DECLARE
  v_prod1 uuid := gen_random_uuid();
  v_prod2 uuid := gen_random_uuid();
  v_prod3 uuid := gen_random_uuid();
  v_prod4 uuid := gen_random_uuid();
  v_prod5 uuid := gen_random_uuid();
  v_prod6 uuid := gen_random_uuid();
  v_prod7 uuid := gen_random_uuid();
  v_prod8 uuid := gen_random_uuid();
  v_prod9 uuid := gen_random_uuid();
  v_prod10 uuid := gen_random_uuid();
  v_prod11 uuid := gen_random_uuid();
  v_prod12 uuid := gen_random_uuid();
  
  -- Category IDs (looked up by slug)
  c_sofas uuid;
  c_coffee_tables uuid;
  c_dining_tables uuid;
  c_dining_chairs uuid;
  c_beds uuid;
  c_nightstands uuid;
  c_desks uuid;
  c_office_chairs uuid;
  c_outdoor_lounge uuid;
  c_lighting uuid;
  
BEGIN
  -- Fetch Category IDs
  SELECT id INTO c_sofas FROM categories WHERE slug = 'sofas-sectionals';
  SELECT id INTO c_coffee_tables FROM categories WHERE slug = 'coffee-tables-lr';
  SELECT id INTO c_dining_tables FROM categories WHERE slug = 'dining-tables-dk';
  SELECT id INTO c_dining_chairs FROM categories WHERE slug = 'dining-chairs';
  SELECT id INTO c_beds FROM categories WHERE slug = 'beds-bed-frames';
  SELECT id INTO c_nightstands FROM categories WHERE slug = 'nightstands';
  SELECT id INTO c_desks FROM categories WHERE slug = 'desks';
  SELECT id INTO c_office_chairs FROM categories WHERE slug = 'ergonomic-chairs';
  SELECT id INTO c_outdoor_lounge FROM categories WHERE slug = 'outdoor-lounge-sets';
  SELECT id INTO c_lighting FROM categories WHERE slug = 'lighting';

  -- 1. L-Shaped Nairobi Sectional (Living Room -> Sofas)
  INSERT INTO products (id, name, slug, sku, base_price, stock_quantity, status, description, attributes, images) VALUES
  (v_prod1, 'L-Shaped Nairobi Sectional', 'l-shaped-nairobi-sectional', 'SF-NRB-001', 125000, 10, 'active', 
  'A luxurious, modern L-shaped sectional sofa perfect for large living spaces. Features premium fabric and high-density foam for maximum comfort. Designed to elevate modern Kenyan homes.', 
  '{"Color": "Charcoal Grey", "Material": "Linen Blend", "Dimensions": "280cm x 150cm"}', 
  '["https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=800&q=80"]');
  INSERT INTO product_categories (product_id, category_id) VALUES (v_prod1, c_sofas);

  -- 2. Karen Solid Mahogany Coffee Table
  INSERT INTO products (id, name, slug, sku, base_price, stock_quantity, status, description, attributes, images) VALUES
  (v_prod2, 'Karen Solid Mahogany Coffee Table', 'karen-mahogany-coffee-table', 'CT-KRN-002', 35000, 15, 'active', 
  'Handcrafted from sustainable Kenyan mahogany. This minimalist coffee table brings a warm, natural aesthetic to your living room.', 
  '{"Color": "Natural Wood", "Material": "Solid Mahogany", "Dimensions": "120cm x 60cm"}', 
  '["https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=800&q=80"]');
  INSERT INTO product_categories (product_id, category_id) VALUES (v_prod2, c_coffee_tables);

  -- 3. Lamu Rattan Outdoor Lounge Set
  INSERT INTO products (id, name, slug, sku, base_price, stock_quantity, status, description, attributes, images) VALUES
  (v_prod3, 'Lamu Rattan Outdoor Lounge Set', 'lamu-rattan-outdoor-set', 'OD-LMU-003', 145000, 5, 'active', 
  'Embrace the coastal vibe with this weather-resistant rattan outdoor set. Includes a 3-seater, two armchairs, and a glass-top center table.', 
  '{"Color": "Beige/Tan", "Material": "Synthetic Rattan", "Includes": "1 Sofa, 2 Chairs, 1 Table"}', 
  '["https://images.unsplash.com/photo-1595514535215-8134eb92dfeb?auto=format&fit=crop&w=800&q=80"]');
  INSERT INTO product_categories (product_id, category_id) VALUES (v_prod3, c_outdoor_lounge);

  -- 4. Westlands Ergonomic Executive Chair
  INSERT INTO products (id, name, slug, sku, base_price, stock_quantity, status, description, attributes, images) VALUES
  (v_prod4, 'Westlands Ergonomic Executive Chair', 'westlands-ergonomic-chair', 'OC-WST-004', 42000, 25, 'active', 
  'Engineered for long working hours. Features a breathable mesh back, adjustable lumbar support, and 3D armrests.', 
  '{"Color": "Black", "Material": "Mesh/Alloy", "Weight Capacity": "150kg"}', 
  '["https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=800&q=80"]');
  INSERT INTO product_categories (product_id, category_id) VALUES (v_prod4, c_office_chairs);

  -- 5. Kitisuru Oak Dining Table (8-Seater)
  INSERT INTO products (id, name, slug, sku, base_price, stock_quantity, status, description, attributes, images) VALUES
  (v_prod5, 'Kitisuru Oak Dining Table', 'kitisuru-oak-dining-table', 'DT-KIT-005', 85000, 8, 'active', 
  'A grand dining centerpiece featuring a raw edge oak top and matte black iron legs. Perfect for hosting large family dinners.', 
  '{"Color": "Oak/Black", "Material": "Oak Wood & Iron", "Seating": "8 Persons"}', 
  '["https://images.unsplash.com/photo-1604578762246-41134e37f9cc?auto=format&fit=crop&w=800&q=80"]');
  INSERT INTO product_categories (product_id, category_id) VALUES (v_prod5, c_dining_tables);

  -- 6. Diani Minimalist Platform Bed (King Size)
  INSERT INTO products (id, name, slug, sku, base_price, stock_quantity, status, description, attributes, images) VALUES
  (v_prod6, 'Diani Minimalist Platform Bed', 'diani-platform-bed-king', 'BD-DNI-006', 75000, 12, 'active', 
  'A sleek, low-profile platform bed inspired by minimalist Scandinavian design. Made from solid Mvuli wood for lasting durability.', 
  '{"Size": "King (180x200cm)", "Material": "Mvuli Wood", "Style": "Minimalist"}', 
  '["https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80"]');
  INSERT INTO product_categories (product_id, category_id) VALUES (v_prod6, c_beds);

  -- 7. Mara Leather Accent Chair
  INSERT INTO products (id, name, slug, sku, base_price, stock_quantity, status, description, attributes, images) VALUES
  (v_prod7, 'Mara Leather Accent Chair', 'mara-leather-accent-chair', 'AC-MRA-007', 55000, 20, 'active', 
  'Top-grain genuine leather wrapped around a solid teak frame. This mid-century modern accent chair adds a touch of luxury to any room.', 
  '{"Color": "Cognac Brown", "Material": "Genuine Leather", "Frame": "Teak Wood"}', 
  '["https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=800&q=80"]');
  -- Assuming c_sofas or we could just link to seating
  INSERT INTO product_categories (product_id, category_id) VALUES (v_prod7, c_sofas);

  -- 8. Nakuru Industrial Standing Desk
  INSERT INTO products (id, name, slug, sku, base_price, stock_quantity, status, description, attributes, images) VALUES
  (v_prod8, 'Nakuru Industrial Standing Desk', 'nakuru-standing-desk', 'DSK-NKR-008', 65000, 18, 'active', 
  'A dual-motor electric standing desk with a reclaimed wood finish. Switch seamlessly between sitting and standing.', 
  '{"Color": "Rustic Brown", "Material": "Steel / Engineered Wood", "Height Range": "72cm - 120cm"}', 
  '["https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80"]');
  INSERT INTO product_categories (product_id, category_id) VALUES (v_prod8, c_desks);

  -- 9. Mombasa Brass Pendant Light
  INSERT INTO products (id, name, slug, sku, base_price, stock_quantity, status, description, attributes, images) VALUES
  (v_prod9, 'Mombasa Brass Pendant Light', 'mombasa-brass-pendant', 'LT-MSA-009', 18500, 30, 'active', 
  'Hand-hammered brass pendant light that creates a warm, inviting glow. Perfect over dining tables or kitchen islands.', 
  '{"Color": "Antique Brass", "Material": "Metal", "Bulb Base": "E27"}', 
  '["https://images.unsplash.com/photo-1513506003901-1e6a229e9d15?auto=format&fit=crop&w=800&q=80"]');
  INSERT INTO product_categories (product_id, category_id) VALUES (v_prod9, c_lighting);

  -- 10. Muthaiga Velvet Dining Chair
  INSERT INTO products (id, name, slug, sku, base_price, stock_quantity, status, description, attributes, images) VALUES
  (v_prod10, 'Muthaiga Velvet Dining Chair', 'muthaiga-velvet-dining-chair', 'DC-MTG-010', 22000, 40, 'active', 
  'Elegant velvet dining chairs with gold-tipped metal legs. Sold individually.', 
  '{"Color": "Emerald Green", "Material": "Velvet", "Legs": "Metal"}', 
  '["https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=800&q=80"]');
  INSERT INTO product_categories (product_id, category_id) VALUES (v_prod10, c_dining_chairs);

  -- 11. Runda Floating Nightstand
  INSERT INTO products (id, name, slug, sku, base_price, stock_quantity, status, description, attributes, images) VALUES
  (v_prod11, 'Runda Floating Nightstand', 'runda-floating-nightstand', 'NS-RND-011', 15000, 22, 'active', 
  'Space-saving floating nightstand with a single drawer and an open lower shelf.', 
  '{"Color": "Matte White", "Material": "MDF", "Mount": "Wall Mounted"}', 
  '["https://images.unsplash.com/photo-1532372576444-dda954194ad0?auto=format&fit=crop&w=800&q=80"]');
  INSERT INTO product_categories (product_id, category_id) VALUES (v_prod11, c_nightstands);

  -- 12. Tatu City Modern Media Console
  INSERT INTO products (id, name, slug, sku, base_price, stock_quantity, status, description, attributes, images) VALUES
  (v_prod12, 'Tatu City Modern Media Console', 'tatu-city-media-console', 'TV-TAT-012', 48000, 14, 'active', 
  'A low-profile TV stand with slatted wooden sliding doors, perfect for concealing media devices and cables.', 
  '{"Color": "Walnut", "Material": "Walnut Veneer", "Width": "180cm"}', 
  '["https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=800&q=80"]');
  -- (We don't have c_tv_stands mapped to a variable, we will just use coffee_tables as a proxy for living room tables)
  INSERT INTO product_categories (product_id, category_id) VALUES (v_prod12, c_coffee_tables);

  -- 13. Karen Oak Sideboard
  INSERT INTO products (id, name, slug, sku, base_price, stock_quantity, status, description, attributes, images) VALUES
  (gen_random_uuid(), 'Karen Oak Sideboard', 'karen-oak-sideboard', 'SB-KRN-013', 95000, 7, 'active', 
  'A beautiful oak sideboard with ample storage. Features rattan-detailed doors and brass handles.', 
  '{"Color": "Natural Oak", "Material": "Oak Wood & Rattan", "Dimensions": "160cm x 45cm x 85cm"}', 
  '["https://images.unsplash.com/photo-1595514535215-8134eb92dfeb?auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1595842588145-8121659f81d5?auto=format&fit=crop&w=800&q=80"]');
  -- (Will use c_dining_tables as proxy for dining room furniture)
  INSERT INTO product_categories (product_id, category_id) SELECT id, c_dining_tables FROM products WHERE slug = 'karen-oak-sideboard';

  
  -- 14. Lavington Leather Recliner
  INSERT INTO products (id, name, slug, sku, base_price, stock_quantity, status, description, attributes, images) VALUES
  (gen_random_uuid(), 'Lavington Leather Recliner', 'lavington-leather-recliner', 'RC-LAV-014', 110000, 10, 'active', 
  'Premium top-grain leather recliner with smooth power reclining mechanism and built-in USB charging.', 
  '{"Color": "Midnight Black", "Material": "Top-Grain Leather", "Features": "Power Recline, USB"}', 
  '["https://images.unsplash.com/photo-1506898667547-42e22a46e125?auto=format&fit=crop&w=800&q=80"]');
  INSERT INTO product_categories (product_id, category_id) SELECT id, c_sofas FROM products WHERE slug = 'lavington-leather-recliner';

  -- 15. Kileleshwa Velvet Pouf
  INSERT INTO products (id, name, slug, sku, base_price, stock_quantity, status, description, attributes, images) VALUES
  (gen_random_uuid(), 'Kileleshwa Velvet Pouf', 'kileleshwa-velvet-pouf', 'PF-KIL-015', 18000, 25, 'active', 
  'A versatile velvet pouf that serves as extra seating, a footrest, or an accent piece.', 
  '{"Color": "Mustard Yellow", "Material": "Velvet", "Dimensions": "45cm x 45cm x 40cm"}', 
  '["https://images.unsplash.com/photo-1512401777264-cbca6fba0401?auto=format&fit=crop&w=800&q=80"]');
  INSERT INTO product_categories (product_id, category_id) SELECT id, c_sofas FROM products WHERE slug = 'kileleshwa-velvet-pouf';

  -- 16. Nyari 4-Poster Canopy Bed
  INSERT INTO products (id, name, slug, sku, base_price, stock_quantity, status, description, attributes, images) VALUES
  (gen_random_uuid(), 'Nyari 4-Poster Canopy Bed', 'nyari-canopy-bed', 'BD-NYA-016', 150000, 4, 'active', 
  'A majestic 4-poster bed crafted from solid Mvuli wood. Brings a touch of tropical luxury to your bedroom.', 
  '{"Size": "King (180x200cm)", "Material": "Solid Mvuli", "Style": "Canopy"}', 
  '["https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80"]');
  INSERT INTO product_categories (product_id, category_id) SELECT id, c_beds FROM products WHERE slug = 'nyari-canopy-bed';

  -- 17. Gigiri Teak Outdoor Bench
  INSERT INTO products (id, name, slug, sku, base_price, stock_quantity, status, description, attributes, images) VALUES
  (gen_random_uuid(), 'Gigiri Teak Outdoor Bench', 'gigiri-teak-bench', 'OB-GIG-017', 45000, 12, 'active', 
  'Weather-resistant solid teak bench, perfect for gardens, patios, or entryways. Develops a beautiful silver patina over time.', 
  '{"Color": "Natural Teak", "Material": "Solid Teak Wood", "Capacity": "3 Seater"}', 
  '["https://images.unsplash.com/photo-1581428982868-e410dd4b1a91?auto=format&fit=crop&w=800&q=80"]');
  INSERT INTO product_categories (product_id, category_id) SELECT id, c_outdoor_lounge FROM products WHERE slug = 'gigiri-teak-bench';

  -- 18. Spring Valley Glass Display Cabinet
  INSERT INTO products (id, name, slug, sku, base_price, stock_quantity, status, description, attributes, images) VALUES
  (gen_random_uuid(), 'Spring Valley Display Cabinet', 'spring-valley-cabinet', 'CB-SPV-018', 125000, 5, 'active', 
  'Tall display cabinet with tempered glass doors and integrated warm LED lighting to showcase your treasures.', 
  '{"Color": "Matte Black", "Material": "Metal & Glass", "Features": "LED Lighting"}', 
  '["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"]');
  INSERT INTO product_categories (product_id, category_id) SELECT id, c_coffee_tables FROM products WHERE slug = 'spring-valley-cabinet';

  -- 19. Kilimani Mid-Century Bookshelf
  INSERT INTO products (id, name, slug, sku, base_price, stock_quantity, status, description, attributes, images) VALUES
  (gen_random_uuid(), 'Kilimani Mid-Century Bookshelf', 'kilimani-bookshelf', 'BK-KIL-019', 58000, 15, 'active', 
  'A retro-inspired bookshelf with asymmetric compartments and tapered wooden legs.', 
  '{"Color": "Walnut", "Material": "Walnut Veneer", "Dimensions": "120cm x 35cm x 170cm"}', 
  '["https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&w=800&q=80"]');
  INSERT INTO product_categories (product_id, category_id) SELECT id, c_desks FROM products WHERE slug = 'kilimani-bookshelf';

  -- 20. Riverside Arch Floor Mirror
  INSERT INTO products (id, name, slug, sku, base_price, stock_quantity, status, description, attributes, images) VALUES
  (gen_random_uuid(), 'Riverside Arch Floor Mirror', 'riverside-arch-mirror', 'MR-RIV-020', 32000, 20, 'active', 
  'Oversized floor mirror with a brushed brass arched frame. Opens up spaces and adds instant elegance.', 
  '{"Color": "Brass", "Material": "Glass & Metal", "Dimensions": "80cm x 190cm"}', 
  '["https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=800&q=80"]');
  INSERT INTO product_categories (product_id, category_id) SELECT id, c_beds FROM products WHERE slug = 'riverside-arch-mirror';

END $$;
