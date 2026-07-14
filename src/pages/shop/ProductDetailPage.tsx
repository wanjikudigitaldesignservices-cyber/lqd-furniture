import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Heart, ShoppingBag, Truck, ShieldCheck, ChevronRight, Star } from 'lucide-react';
import JoineryDivider from '../../components/layout/JoineryDivider';
import { formatPrice } from '../../lib/utils';

// Mock data for Phase 2 UI development
const mockProduct: any = {
  id: 'prod-1',
  name: 'Nairobi Lounge Chair',
  slug: 'nairobi-lounge-chair',
  description: 'A masterpiece of modern comfort tailored for the Kenyan home. The Nairobi Lounge Chair features a solid mvule wood frame with plush linen-blend upholstery. Its deep seat and ergonomic backrest make it the perfect statement piece for any living room.',
  base_price: 45000,
  sale_price: null,
  is_on_sale: false,
  is_new_arrival: true,
  is_featured: true,
  material: 'Mvule Wood / Linen Upholstery',
  attributes: {
    'Care Instructions': 'Professional cleaning recommended. Wipe wood with dry cloth.',
    'Assembly': 'Fully assembled',
  },
  dimensions: {
    width_cm: 85,
    height_cm: 90,
    depth_cm: 80,
  },
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};

const mockImages = [
  'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&q=80&w=800&h=800',
  'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=800&h=800',
  'https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&q=80&w=800&h=800',
];

const mockVariants = [
  { id: 'v1', color: 'Natural Linen', hex: '#Eae6df', inStock: true },
  { id: 'v2', color: 'Forest Green', hex: '#2d4233', inStock: true },
  { id: 'v3', color: 'Terracotta', hex: '#a65d47', inStock: false },
];

export default function ProductDetailPage() {
  useParams();
  const [activeImage, setActiveImage] = useState(0);
  const [activeVariant, setActiveVariant] = useState(mockVariants[0]);
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="py-8">
      <div className="container-page">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center text-xs font-medium" style={{ color: 'var(--color-ink-muted)' }}>
          <a href="/" className="hover:underline">Home</a>
          <ChevronRight size={14} className="mx-2 opacity-50" />
          <a href="/shop/room/living-room" className="hover:underline">Living Room</a>
          <ChevronRight size={14} className="mx-2 opacity-50" />
          <span style={{ color: 'var(--color-ink)' }}>{mockProduct.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 mb-24">
          {/* Gallery */}
          <div className="flex flex-col-reverse md:flex-row gap-4 h-fit sticky top-24">
            {/* Thumbnails */}
            <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible no-scrollbar pb-2 md:pb-0">
              {mockImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`w-20 h-20 md:w-24 md:h-24 shrink-0 rounded-lg overflow-hidden border-2 transition-all ${activeImage === idx ? 'opacity-100 scale-105' : 'opacity-60 border-transparent hover:opacity-100'}`}
                  style={{ borderColor: activeImage === idx ? 'var(--color-ink)' : 'transparent' }}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            {/* Main Image */}
            <div className="flex-1 aspect-square md:aspect-auto md:h-[600px] rounded-xl overflow-hidden bg-[var(--color-bg)] relative">
              <img 
                src={mockImages[activeImage]} 
                alt={mockProduct.name} 
                className="w-full h-full object-cover object-center transition-opacity duration-500" 
              />
              {mockProduct.is_new_arrival && (
                <span className="absolute top-4 left-4 px-3 py-1.5 text-xs font-bold uppercase tracking-wider bg-white/90 text-[var(--color-ink)] backdrop-blur-sm rounded-sm">
                  New Arrival
                </span>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <h1 className="text-3xl lg:text-4xl mb-4">{mockProduct.name}</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <span className="font-mono text-2xl font-semibold" style={{ color: 'var(--color-ink)' }}>
                {formatPrice(mockProduct.base_price)}
              </span>
              <div className="flex items-center gap-1 text-sm">
                <div className="flex text-yellow-500">
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" className="opacity-30" />
                </div>
                <a href="#reviews" className="underline hover:no-underline" style={{ color: 'var(--color-ink-muted)' }}>
                  (12 reviews)
                </a>
              </div>
            </div>

            <p className="text-base leading-relaxed mb-8" style={{ color: 'var(--color-ink-muted)' }}>
              {mockProduct.description}
            </p>

            {/* Variants */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--color-ink)' }}>Color / Fabric</span>
                <span className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>{activeVariant.color}</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {mockVariants.map(v => (
                  <button
                    key={v.id}
                    onClick={() => v.inStock && setActiveVariant(v)}
                    disabled={!v.inStock}
                    className={`w-12 h-12 rounded-full border-2 relative ${!v.inStock ? 'opacity-40 cursor-not-allowed' : 'hover:scale-110 transition-transform'}`}
                    style={{ 
                      backgroundColor: v.hex,
                      borderColor: activeVariant.id === v.id ? 'var(--color-ink)' : 'transparent',
                      outlineOffset: '2px',
                    }}
                    aria-label={v.color}
                  >
                    {!v.inStock && (
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="w-full h-[2px] bg-[var(--color-sale)] rotate-45"></span>
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Cart form */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10 pt-8 border-t" style={{ borderColor: 'var(--color-border-light)' }}>
              <div className="flex items-center border rounded-lg h-14" style={{ borderColor: 'var(--color-border)' }}>
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 h-full flex items-center justify-center transition-colors hover:bg-[var(--color-bg)] rounded-l-lg"
                >
                  -
                </button>
                <span className="w-12 text-center font-mono font-medium">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 h-full flex items-center justify-center transition-colors hover:bg-[var(--color-bg)] rounded-r-lg"
                >
                  +
                </button>
              </div>
              <button 
                className="flex-1 h-14 flex items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
                style={{ backgroundColor: 'var(--color-accent)', color: 'white' }}
              >
                <ShoppingBag size={18} />
                Add to Cart
              </button>
              <button 
                className="h-14 w-14 flex items-center justify-center rounded-lg border transition-colors hover:bg-[var(--color-bg)]"
                style={{ borderColor: 'var(--color-border)', color: 'var(--color-ink)' }}
                aria-label="Add to Wishlist"
              >
                <Heart size={20} />
              </button>
            </div>

            {/* Guarantees */}
            <div className="grid grid-cols-2 gap-4 text-sm" style={{ color: 'var(--color-ink-muted)' }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[var(--color-bg)]">
                  <Truck size={18} style={{ color: 'var(--color-ink)' }} />
                </div>
                <span>Nationwide delivery available</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[var(--color-bg)]">
                  <ShieldCheck size={18} style={{ color: 'var(--color-ink)' }} />
                </div>
                <span>2-year warranty included</span>
              </div>
            </div>
          </div>
        </div>

        <JoineryDivider className="mb-16" />

        {/* Specs Table */}
        <div className="grid lg:grid-cols-3 gap-12 mb-24">
          <div className="lg:col-span-1">
            <h2 className="text-2xl mb-4">Specifications</h2>
            <p className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>
              Detailed measurements and materials to help you plan your space perfectly.
            </p>
          </div>
          <div className="lg:col-span-2">
            <div className="border rounded-xl overflow-hidden font-mono text-sm" style={{ borderColor: 'var(--color-border-light)' }}>
              <div className="grid grid-cols-3 p-4 border-b bg-[var(--color-bg)]" style={{ borderColor: 'var(--color-border-light)' }}>
                <div className="font-semibold" style={{ color: 'var(--color-ink)' }}>Dimensions</div>
                <div className="col-span-2" style={{ color: 'var(--color-ink-muted)' }}>
                  W: {mockProduct.dimensions?.width_cm}cm × H: {mockProduct.dimensions?.height_cm}cm × D: {mockProduct.dimensions?.depth_cm}cm
                </div>
              </div>
              <div className="grid grid-cols-3 p-4 border-b" style={{ borderColor: 'var(--color-border-light)' }}>
                <div className="font-semibold" style={{ color: 'var(--color-ink)' }}>Material</div>
                <div className="col-span-2" style={{ color: 'var(--color-ink-muted)' }}>{mockProduct.material}</div>
              </div>
              {Object.entries(mockProduct.attributes).map(([key, val]: [string, any], idx, arr) => (
                <div 
                  key={key} 
                  className={`grid grid-cols-3 p-4 ${idx !== arr.length - 1 ? 'border-b' : ''}`}
                  style={{ borderColor: 'var(--color-border-light)' }}
                >
                  <div className="font-semibold" style={{ color: 'var(--color-ink)' }}>{key}</div>
                  <div className="col-span-2" style={{ color: 'var(--color-ink-muted)' }}>{val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
