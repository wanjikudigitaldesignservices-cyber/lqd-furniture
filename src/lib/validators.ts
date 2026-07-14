import { z } from 'zod';

// ──────────────────────────────────────────────
// Auth
// ──────────────────────────────────────────────

export const signUpSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  full_name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  phone: z
    .string()
    .regex(/^(?:\+254|0)[17]\d{8}$/, 'Please enter a valid Kenyan phone number (e.g., 0712345678 or +254712345678)')
    .optional()
    .or(z.literal('')),
  marketing_opt_in: z.boolean().default(false),
  privacy_consent: z.literal(true, {
    error: 'You must accept the privacy policy to create an account',
  }),
});

export type SignUpInput = z.infer<typeof signUpSchema>;

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

export type LoginInput = z.infer<typeof loginSchema>;

// ──────────────────────────────────────────────
// Profile
// ──────────────────────────────────────────────

export const profileUpdateSchema = z.object({
  full_name: z.string().min(2).max(100).optional(),
  phone: z
    .string()
    .regex(/^(?:\+254|0)[17]\d{8}$/, 'Please enter a valid Kenyan phone number')
    .optional()
    .or(z.literal('')),
  marketing_opt_in: z.boolean().optional(),
});

export type ProfileUpdateInput = z.infer<typeof profileUpdateSchema>;

// ──────────────────────────────────────────────
// Address
// ──────────────────────────────────────────────

export const addressSchema = z.object({
  label: z.string().max(50).optional(),
  recipient_name: z.string().min(2, 'Recipient name is required').max(100),
  phone: z
    .string()
    .regex(/^(?:\+254|0)[17]\d{8}$/, 'Please enter a valid Kenyan phone number'),
  county: z.string().min(1, 'County is required'),
  town: z.string().min(1, 'Town is required'),
  street_address: z.string().min(5, 'Street address is required').max(200),
  delivery_notes: z.string().max(500).optional(),
  is_default: z.boolean().default(false),
});

export type AddressInput = z.infer<typeof addressSchema>;

// ──────────────────────────────────────────────
// Cart
// ──────────────────────────────────────────────

export const addToCartSchema = z.object({
  product_id: z.string().uuid(),
  variant_id: z.string().uuid().nullable().optional(),
  quantity: z.number().int().min(1).max(50),
});

export type AddToCartInput = z.infer<typeof addToCartSchema>;

export const updateCartSchema = z.object({
  quantity: z.number().int().min(1).max(50),
});

export type UpdateCartInput = z.infer<typeof updateCartSchema>;

// ──────────────────────────────────────────────
// Checkout
// ──────────────────────────────────────────────

export const checkoutSchema = z.object({
  address_id: z.string().uuid('Please select a delivery address'),
  delivery_method: z.enum(['courier', 'pickup']),
  payment_method: z.enum(['mpesa', 'card']),
  mpesa_phone: z
    .string()
    .regex(/^(?:\+254|0)[17]\d{8}$/, 'Please enter a valid M-Pesa phone number')
    .optional(),
  privacy_consent: z.literal(true, {
    error: 'You must accept the terms to proceed',
  }),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;

// ──────────────────────────────────────────────
// Review
// ──────────────────────────────────────────────

export const reviewSchema = z.object({
  rating: z.number().int().min(1).max(5),
  comment: z.string().min(10, 'Review must be at least 10 characters').max(1000).optional(),
});

export type ReviewInput = z.infer<typeof reviewSchema>;

// ──────────────────────────────────────────────
// Product (Admin)
// ──────────────────────────────────────────────

export const productSchema = z.object({
  sku: z.string().min(3).max(50),
  name: z.string().min(3, 'Product name is required').max(200),
  slug: z.string().min(3).max(200).regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens'),
  description: z.string().max(5000).optional(),
  base_price: z.number().min(0, 'Price must be non-negative'),
  sale_price: z.number().min(0).optional().nullable(),
  is_on_sale: z.boolean().default(false),
  is_new_arrival: z.boolean().default(true),
  is_featured: z.boolean().default(false),
  material: z.string().max(100).optional(),
  attributes: z.record(z.string(), z.string()).default({}),
  dimensions: z
    .object({
      width_cm: z.number().min(0).optional(),
      height_cm: z.number().min(0).optional(),
      depth_cm: z.number().min(0).optional(),
    })
    .optional()
    .nullable(),
  weight_kg: z.number().min(0).optional().nullable(),
  stock_quantity: z.number().int().min(0).default(0),
  status: z.enum(['draft', 'active', 'archived']).default('draft'),
  category_ids: z.array(z.string().uuid()).min(1, 'At least one category is required'),
});

export type ProductInput = z.infer<typeof productSchema>;

export const productVariantSchema = z.object({
  variant_name: z.string().min(1).max(100),
  color: z.string().max(50).optional(),
  fabric: z.string().max(50).optional(),
  size: z.string().max(50).optional(),
  sku_suffix: z.string().min(1).max(20),
  price_override: z.number().min(0).optional().nullable(),
  stock_quantity: z.number().int().min(0).default(0),
});

export type ProductVariantInput = z.infer<typeof productVariantSchema>;

// ──────────────────────────────────────────────
// Search
// ──────────────────────────────────────────────

export const searchSchema = z.object({
  q: z.string().min(1).max(200),
  page: z.number().int().min(1).default(1),
  per_page: z.number().int().min(1).max(48).default(24),
});

export type SearchInput = z.infer<typeof searchSchema>;
