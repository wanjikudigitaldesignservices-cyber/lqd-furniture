import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, X, ShoppingBag } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { formatPrice } from '../../lib/utils';
import type { Database } from '../../lib/types';

type WishlistItem = Database['public']['Tables']['wishlist_items']['Row'] & {
  product: { name: string; slug: string; base_price: number; sale_price: number | null; is_on_sale: boolean } | null;
};

export default function Wishlist() {
  const { user } = useAuth();
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchWishlist() {
      if (!user) return;
      
      const { data, error } = await supabase
        .from('wishlist_items')
        .select(`
          *,
          product:product_id (name, slug, base_price, sale_price, is_on_sale)
        `)
        .eq('user_id', user.id);

      if (!error && data) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        setItems(data as any);
      }
      setIsLoading(false);
    }
    
    fetchWishlist();
  }, [user]);

  const removeWishlistItem = async (productId: string) => {
    if (!user) return;
    
    // Optimistic UI update
    setItems(items.filter(i => i.product_id !== productId));
    
    await supabase
      .from('wishlist_items')
      .delete()
      .eq('user_id', user.id)
      .eq('product_id', productId);
  };

  if (isLoading) {
    return <div className="animate-pulse h-48 bg-[var(--color-bg)] rounded-xl"></div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold mb-2">My Wishlist</h2>
        <p className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>
          Items you've saved for later.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="py-12 text-center flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-[var(--color-bg)] flex items-center justify-center mb-4">
            <Heart size={24} style={{ color: 'var(--color-ink-muted)' }} />
          </div>
          <p className="font-medium mb-2">Your wishlist is empty</p>
          <p className="text-sm mb-6 max-w-md" style={{ color: 'var(--color-ink-muted)' }}>
            Found something you like? Click the heart icon to save it here for later.
          </p>
          <Link 
            to="/new-arrivals" 
            className="px-6 py-2.5 rounded-lg text-sm font-medium transition-colors hover:bg-[var(--color-bg)] border"
            style={{ borderColor: 'var(--color-border)' }}
          >
            Explore Furniture
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {items.map(({ product_id, product }) => {
            if (!product) return null;
            return (
              <div key={product_id} className="group relative flex flex-col border rounded-xl overflow-hidden bg-[var(--color-surface)]" style={{ borderColor: 'var(--color-border-light)' }}>
                {/* Image */}
                <Link to={`/product/${product.slug}`} className="relative aspect-square bg-[var(--color-bg)]">
                  <img
                    src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=400&h=400"
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <button 
                    onClick={(e) => { e.preventDefault(); removeWishlistItem(product_id); }}
                    className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-sm hover:scale-110 transition-transform"
                    aria-label="Remove from wishlist"
                  >
                    <X size={16} style={{ color: 'var(--color-ink)' }} />
                  </button>
                </Link>

                {/* Details */}
                <div className="p-4 flex flex-col gap-2">
                  <Link to={`/product/${product.slug}`} className="font-medium text-sm hover:underline line-clamp-1" style={{ color: 'var(--color-ink)' }}>
                    {product.name}
                  </Link>
                  <div className="font-mono text-sm font-semibold mb-2">
                    {formatPrice(product.is_on_sale && product.sale_price ? product.sale_price : product.base_price)}
                  </div>
                  
                  <button className="w-full py-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 border transition-colors hover:bg-[var(--color-bg)]">
                    <ShoppingBag size={14} /> Add to Cart
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
