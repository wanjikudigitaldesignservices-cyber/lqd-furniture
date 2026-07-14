import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { formatPrice } from '../../lib/utils';
import type { Product } from '../../lib/types';

interface ProductCardProps {
  product: Product;
  // TODO: Add variant selection or use first available variant
}

export default function ProductCard({ product }: ProductCardProps) {
  // Use first image or a placeholder
  // const image = product.images?.[0]?.url || '/placeholder.jpg';
  // For Phase 2 we mock images until we connect Supabase Storage
  const imageUrl = `https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=400&h=400`;

  return (
    <div className="group relative flex flex-col">
      {/* Image Container */}
      <Link to={`/products/${product.slug}`} className="relative aspect-square overflow-hidden rounded-lg bg-[var(--color-bg)]">
        <img
          src={imageUrl}
          alt={product.name}
          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
        />
        
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.is_new_arrival && (
            <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-white/90 text-[var(--color-ink)] backdrop-blur-sm rounded-sm">
              New
            </span>
          )}
          {product.is_on_sale && product.sale_price && (
            <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white rounded-sm" style={{ backgroundColor: 'var(--color-sale)' }}>
              Sale
            </span>
          )}
        </div>

        {/* Quick Actions overlay */}
        <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <button 
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition-transform hover:scale-110"
            aria-label="Add to Wishlist"
            onClick={(e) => {
              e.preventDefault();
              // TODO: implement wishlist toggle
            }}
          >
            <Heart size={18} style={{ color: 'var(--color-ink)' }} />
          </button>
          <button 
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition-transform hover:scale-110"
            aria-label="Quick Add to Cart"
            onClick={(e) => {
              e.preventDefault();
              // TODO: implement cart add
            }}
          >
            <ShoppingBag size={18} style={{ color: 'var(--color-ink)' }} />
          </button>
        </div>
      </Link>

      {/* Product Details */}
      <div className="mt-4 flex flex-col gap-1">
        <h3 className="text-sm font-medium">
          <Link to={`/products/${product.slug}`} className="hover:underline" style={{ color: 'var(--color-ink)' }}>
            {product.name}
          </Link>
        </h3>
        
        {/* Prices */}
        <div className="flex items-center gap-2">
          {product.is_on_sale && product.sale_price ? (
            <>
              <span className="font-mono text-sm font-semibold" style={{ color: 'var(--color-sale)' }}>
                {formatPrice(product.sale_price)}
              </span>
              <span className="font-mono text-xs line-through" style={{ color: 'var(--color-ink-faint)' }}>
                {formatPrice(product.base_price)}
              </span>
            </>
          ) : (
            <span className="font-mono text-sm font-semibold" style={{ color: 'var(--color-ink)' }}>
              {formatPrice(product.base_price)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
