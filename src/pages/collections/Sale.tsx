import { useState } from 'react';
import { LayoutGrid, List } from 'lucide-react';
import ProductCard from '../../components/product/ProductCard';

// Mock data
const mockProducts: any[] = Array.from({ length: 8 }).map((_, i) => ({
  id: `sale-${i}`,
  name: `Discounted Piece ${i + 1}`,
  slug: `discounted-piece-${i + 1}`,
  description: 'Great deals on quality furniture.',
  base_price: 45000 + (i * 2000),
  sale_price: 35000 + (i * 1500),
  is_on_sale: true,
  is_new_arrival: false,
  is_featured: false,
  material: 'Oak',
  attributes: {},
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
}));

export default function Sale() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  return (
    <div className="container-page py-8 lg:py-12">
      <div className="mb-8 flex flex-col gap-4">
        <h1 className="text-3xl lg:text-4xl" style={{ color: 'var(--color-sale)' }}>Sale</h1>
        <p className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>
          Limited time offers on selected items.
        </p>
      </div>

      <div className="mb-8 flex items-center justify-between border-y py-4" style={{ borderColor: 'var(--color-border-light)' }}>
        <div className="text-sm font-semibold" style={{ color: 'var(--color-ink)' }}>
          {mockProducts.length} Products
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

      <div className={`grid gap-x-6 gap-y-10 ${viewMode === 'grid' ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4' : 'grid-cols-1 md:grid-cols-2'}`}>
        {mockProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
