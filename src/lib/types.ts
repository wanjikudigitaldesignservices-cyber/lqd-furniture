// ============================================
// Database types — manually mirrors Postgres schema
// ============================================

export type CategorySystem = 'room' | 'product_type' | 'style';
export type OrderStatus = 'pending_payment' | 'paid' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
export type DeliveryMethod = 'courier' | 'pickup';
export type UserRole = 'customer' | 'staff' | 'admin';
export type ProductStatus = 'draft' | 'active' | 'archived';

// ──────────────────────────────────────────────
// Row types
// ──────────────────────────────────────────────

export interface Profile {
  id: string;
  full_name: string | null;
  phone: string | null;
  role: UserRole;
  marketing_opt_in: boolean;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  system: CategorySystem;
  parent_id: string | null;
  name: string;
  slug: string;
  image_url: string | null;
  display_order: number;
  is_active: boolean;
  created_at: string;
}

export interface CategoryWithChildren extends Category {
  children: Category[];
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  slug: string;
  description: string | null;
  base_price: number;
  sale_price: number | null;
  is_on_sale: boolean;
  is_new_arrival: boolean;
  is_featured: boolean;
  sales_count: number;
  material: string | null;
  attributes: Record<string, string>;
  dimensions: ProductDimensions | null;
  weight_kg: number | null;
  stock_quantity: number;
  status: ProductStatus;
  created_at: string;
  updated_at: string;
}

export interface ProductDimensions {
  width_cm?: number;
  height_cm?: number;
  depth_cm?: number;
}

export interface ProductWithRelations extends Product {
  categories: Category[];
  variants: ProductVariant[];
  images: ProductImage[];
}

export interface ProductVariant {
  id: string;
  product_id: string;
  variant_name: string;
  color: string | null;
  fabric: string | null;
  size: string | null;
  sku_suffix: string;
  price_override: number | null;
  stock_quantity: number;
  created_at: string;
}

export interface ProductImage {
  id: string;
  product_id: string;
  variant_id: string | null;
  storage_path: string;
  alt_text: string | null;
  display_order: number;
  url?: string; // signed URL, generated at request time
}

export interface CartItem {
  id: string;
  user_id: string;
  product_id: string;
  variant_id: string | null;
  quantity: number;
  created_at: string;
  // Joined
  product?: Product;
  variant?: ProductVariant;
}

export interface Address {
  id: string;
  user_id: string;
  label: string | null;
  recipient_name: string;
  phone: string;
  county: string;
  town: string;
  street_address: string;
  delivery_notes: string | null;
  is_default: boolean;
  created_at: string;
}

export interface Order {
  id: string;
  order_number: string;
  user_id: string;
  status: OrderStatus;
  address_id: string | null;
  delivery_method: DeliveryMethod;
  delivery_fee: number;
  subtotal: number;
  total: number;
  intasend_checkout_id: string | null;
  paid_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface OrderWithItems extends Order {
  items: OrderItem[];
  address?: Address;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  variant_id: string | null;
  product_name_snapshot: string;
  unit_price_snapshot: number;
  quantity: number;
}

export interface Review {
  id: string;
  product_id: string;
  user_id: string;
  rating: number;
  comment: string | null;
  is_approved: boolean;
  created_at: string;
  // Joined
  profile?: Pick<Profile, 'full_name'>;
}

export interface WishlistItem {
  user_id: string;
  product_id: string;
  created_at: string;
  product?: Product;
}

export interface DeliveryFeeTier {
  id: string;
  tier_name: string;
  counties: string[];
  fee: number;
  estimated_days: string;
  is_active: boolean;
}

// ──────────────────────────────────────────────
// Supabase Database type (for client generic)
// ──────────────────────────────────────────────

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Omit<Profile, 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Profile, 'id' | 'created_at' | 'updated_at'>>;
      };
      categories: {
        Row: Category;
        Insert: Omit<Category, 'id' | 'created_at'> & { id?: string };
        Update: Partial<Omit<Category, 'id' | 'created_at'>>;
      };
      products: {
        Row: Product;
        Insert: Omit<Product, 'id' | 'sales_count' | 'created_at' | 'updated_at'> & { id?: string };
        Update: Partial<Omit<Product, 'id' | 'created_at' | 'updated_at'>>;
      };
      product_categories: {
        Row: { product_id: string; category_id: string };
        Insert: { product_id: string; category_id: string };
        Update: never;
      };
      product_variants: {
        Row: ProductVariant;
        Insert: Omit<ProductVariant, 'id' | 'created_at'> & { id?: string };
        Update: Partial<Omit<ProductVariant, 'id' | 'created_at'>>;
      };
      product_images: {
        Row: ProductImage;
        Insert: Omit<ProductImage, 'id'> & { id?: string };
        Update: Partial<Omit<ProductImage, 'id'>>;
      };
      cart_items: {
        Row: CartItem;
        Insert: Omit<CartItem, 'id' | 'created_at'> & { id?: string };
        Update: Partial<Omit<CartItem, 'id' | 'created_at'>>;
      };
      addresses: {
        Row: Address;
        Insert: Omit<Address, 'id' | 'created_at'> & { id?: string };
        Update: Partial<Omit<Address, 'id' | 'created_at'>>;
      };
      orders: {
        Row: Order;
        Insert: Omit<Order, 'id' | 'order_number' | 'created_at' | 'updated_at'> & { id?: string };
        Update: Partial<Omit<Order, 'id' | 'order_number' | 'created_at' | 'updated_at'>>;
      };
      order_items: {
        Row: OrderItem;
        Insert: Omit<OrderItem, 'id'> & { id?: string };
        Update: never;
      };
      reviews: {
        Row: Review;
        Insert: Omit<Review, 'id' | 'created_at' | 'is_approved'> & { id?: string };
        Update: Partial<Omit<Review, 'id' | 'created_at'>>;
      };
      wishlist_items: {
        Row: WishlistItem;
        Insert: { user_id: string; product_id: string };
        Update: never;
      };
      delivery_fee_tiers: {
        Row: DeliveryFeeTier;
        Insert: Omit<DeliveryFeeTier, 'id'> & { id?: string };
        Update: Partial<Omit<DeliveryFeeTier, 'id'>>;
      };
    };
    Enums: {
      category_system: CategorySystem;
      order_status: OrderStatus;
      delivery_method: DeliveryMethod;
      user_role: UserRole;
    };
  };
}
