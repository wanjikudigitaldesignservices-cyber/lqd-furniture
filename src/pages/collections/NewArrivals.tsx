import { useState, useEffect } from 'react';
import { LayoutGrid, List } from 'lucide-react';
import ProductCard from '../../components/product/ProductCard';
import { supabase } from '../../lib/supabase';
import type { Database } from '../../lib/types';

type Product = Database['public']['Tables']['products']['Row'];

export default function NewArrivals() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      setIsLoading(true);
      const { data } = await supabase
        .from('products')
        .select('*')
        .eq('status', 'active')
        .order('created_at', { ascending: false })
        .limit(12);
      setProducts(data || []);
      setIsLoading(false);
    }
    fetchProducts();
  }, []);

  return (
    <div className="container-page py-8 lg:py-12">
      <div className="mb-8 flex flex-col gap-4">
        <h1 className="text-3xl lg:text-4xl">New Arrivals</h1>
        <p className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>
          The latest additions to the LQD Furniture collection.
        </p>
      </div>

      {/* Toolbar */}
      <div className="mb-8 flex items-center justify-between border-y py-4" style={{ borderColor: 'var(--color-border-light)' }}>
        <div className="text-sm font-semibold" style={{ color: 'var(--color-ink)' }}>
          {products.length} Products
        </div>
        
        <div className="flex items-center gap-2 border-l pl-6" style={{ borderColor: 'var(--color-border-light)' }}>
          <button 
            onClick={() => setViewMode('grid')}
            className={`p-1.5 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-[var(--color-bg)]' : 'hover:bg-[var(--color-bg)]'}`}
            style={{ color: viewMode === 'grid' ? 'var(--color-ink)' : 'var(--color-ink-muted)' }}
          >
            <LayoutGrid size={18} />
          </button>
          <button 
            onClick={() => setViewMode('list')}
            className={`p-1.5 rounded-md transition-colors ${viewMode === 'list' ? 'bg-[var(--color-bg)]' : 'hover:bg-[var(--color-bg)]'}`}
            style={{ color: viewMode === 'list' ? 'var(--color-ink)' : 'var(--color-ink-muted)' }}
          >
            <List size={18} />
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="py-24 text-center font-medium" style={{ color: 'var(--color-ink-muted)' }}>
          Loading new arrivals...
        </div>
      ) : products.length > 0 ? (
        <div className={`grid gap-x-6 gap-y-10 ${viewMode === 'grid' ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4' : 'grid-cols-1 md:grid-cols-2'}`}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="py-24 text-center">
          <p className="text-lg font-medium" style={{ color: 'var(--color-ink)' }}>No new arrivals right now.</p>
          <p className="text-sm mt-2" style={{ color: 'var(--color-ink-muted)' }}>Check back soon for fresh pieces.</p>
        </div>
      )}
    </div>
  );
}
