import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { SlidersHorizontal, LayoutGrid, List } from 'lucide-react';
import ProductCard from '../../components/product/ProductCard';

// Mock data for Phase 2 UI development
const mockProducts: any[] = Array.from({ length: 12 }).map((_, i) => ({
  id: `prod-${i}`,
  name: `Signature Furniture Piece ${i + 1}`,
  slug: `signature-piece-${i + 1}`,
  description: 'A beautiful piece of furniture for your home.',
  base_price: 25000 + (i * 5000),
  sale_price: i % 3 === 0 ? 19000 + (i * 4000) : null,
  is_on_sale: i % 3 === 0,
  is_new_arrival: i % 4 === 0,
  is_featured: i % 5 === 0,
  material: 'Oak Wood',
  attributes: {},
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
}));

export default function ProductListingPage() {
  const { roomSlug, typeSlug, subSlug } = useParams();
  const parentSlug = roomSlug || typeSlug;
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  return (
    <div className="container-page py-8 lg:py-12">
      {/* Page Header */}
      <div className="mb-8 flex flex-col gap-4">
        <h1 className="text-3xl lg:text-4xl capitalize">{subSlug?.replace('-', ' ') || parentSlug?.replace('-', ' ')}</h1>
        <p className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>
          Home / {roomSlug ? 'Room' : 'Type'} / <span className="capitalize">{parentSlug?.replace('-', ' ')}</span> / <span className="capitalize">{subSlug?.replace('-', ' ')}</span>
        </p>
      </div>

      {/* Toolbar */}
      <div className="mb-8 flex items-center justify-between border-y py-4" style={{ borderColor: 'var(--color-border-light)' }}>
        <button 
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className="flex items-center gap-2 text-sm font-medium transition-colors hover:opacity-70"
          style={{ color: 'var(--color-ink)' }}
        >
          <SlidersHorizontal size={18} />
          Filters
        </button>

        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center gap-2 text-sm" style={{ color: 'var(--color-ink-muted)' }}>
            <span className="font-semibold" style={{ color: 'var(--color-ink)' }}>{mockProducts.length}</span> Results
          </div>
          
          <div className="flex items-center gap-2 border-l pl-6" style={{ borderColor: 'var(--color-border-light)' }}>
            <label className="text-sm font-medium" style={{ color: 'var(--color-ink)' }}>Sort:</label>
            <select className="bg-transparent text-sm outline-none" style={{ color: 'var(--color-ink-muted)' }}>
              <option>Recommended</option>
              <option>Newest</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
          </div>

          <div className="hidden lg:flex items-center gap-2 border-l pl-6" style={{ borderColor: 'var(--color-border-light)' }}>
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
      </div>

      {/* Main Content Layout */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside 
          className={`lg:w-64 shrink-0 transition-all duration-300 ${isFilterOpen ? 'block' : 'hidden lg:block'}`}
        >
          <div className="space-y-8 sticky top-24">
            {/* Price Filter */}
            <div>
              <h3 className="text-sm font-semibold mb-4 uppercase tracking-wider" style={{ color: 'var(--color-ink)' }}>Price Range</h3>
              <div className="flex items-center gap-2">
                <input type="number" placeholder="Min" className="w-full px-3 py-2 text-sm rounded border outline-none" style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }} />
                <span style={{ color: 'var(--color-ink-muted)' }}>-</span>
                <input type="number" placeholder="Max" className="w-full px-3 py-2 text-sm rounded border outline-none" style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }} />
              </div>
            </div>

            {/* Material Filter */}
            <div className="border-t pt-6" style={{ borderColor: 'var(--color-border-light)' }}>
              <h3 className="text-sm font-semibold mb-4 uppercase tracking-wider" style={{ color: 'var(--color-ink)' }}>Material</h3>
              <div className="space-y-3">
                {['Oak Wood', 'Walnut', 'Linen', 'Leather', 'Metal'].map(mat => (
                  <label key={mat} className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded" />
                    <span className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>{mat}</span>
                  </label>
                ))}
              </div>
            </div>
            
            {/* Style Filter */}
            <div className="border-t pt-6" style={{ borderColor: 'var(--color-border-light)' }}>
              <h3 className="text-sm font-semibold mb-4 uppercase tracking-wider" style={{ color: 'var(--color-ink)' }}>Style</h3>
              <div className="space-y-3">
                {['Modern Minimalist', 'Warm Rustic', 'Mid-Century', 'Industrial'].map(style => (
                  <label key={style} className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded" />
                    <span className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>{style}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className={`grid gap-x-6 gap-y-10 ${viewMode === 'grid' ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-1 md:grid-cols-2'}`}>
            {mockProducts.map((product, index) => (
              <div key={product.id} className={
                // Create some masonry-like variable sizing for grid view
                viewMode === 'grid' && index % 7 === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }>
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-16 flex justify-center border-t pt-8" style={{ borderColor: 'var(--color-border-light)' }}>
            <button className="px-6 py-2 border rounded-full text-sm font-medium transition-colors hover:bg-[var(--color-bg)]" style={{ borderColor: 'var(--color-border)', color: 'var(--color-ink)' }}>
              Load More Products
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
