import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag, Truck, ShieldCheck, ChevronRight, Star } from 'lucide-react';
import JoineryDivider from '../../components/layout/JoineryDivider';
import { formatPrice } from '../../lib/utils';
import { supabase } from '../../lib/supabase';
import type { Database } from '../../lib/types';
import { useCart } from '../../contexts/CartContext';

type Product = Database['public']['Tables']['products']['Row'];

const defaultVariants = [
  { id: 'v1', color: 'Standard', hex: '#Eae6df', inStock: true },
];

export default function ProductDetailPage() {
  const { productSlug } = useParams();
  const { addItem } = useCart();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const [activeImage, setActiveImage] = useState(0);
  const [activeVariant, setActiveVariant] = useState(defaultVariants[0]);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    async function fetchProduct() {
      setIsLoading(true);
      if (!productSlug) return;
      const { data } = await supabase.from('products').select('*').eq('slug', productSlug).single();
      setProduct(data);
      setIsLoading(false);
    }
    fetchProduct();
  }, [productSlug]);

  if (isLoading) {
    return <div className="py-24 text-center font-medium" style={{ color: 'var(--color-ink-muted)' }}>Loading product...</div>;
  }

  if (!product) {
    return <div className="py-24 text-center font-medium" style={{ color: 'var(--color-ink-muted)' }}>Product not found.</div>;
  }

  const images = (product.images as string[]) || ['https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&q=80&w=800&h=800'];
  const attributes = (product.attributes as Record<string, any>) || {};

  const handleAddToCart = () => {
    addItem({
      product_id: product.id,
      variant_id: activeVariant.id,
      quantity,
      product: {
        name: product.name,
        slug: product.slug,
        base_price: product.base_price,
        sale_price: product.sale_price,
        is_on_sale: product.sale_price !== null,
        image_url: images[0],
      },
      variant: {
        color: activeVariant.color,
        hex: activeVariant.hex,
      }
    });
    // Optional: add some toast notification here
  };

  return (
    <div className="py-8">
      <div className="container-page">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center text-xs font-medium" style={{ color: 'var(--color-ink-muted)' }}>
          <a href="/" className="hover:underline">Home</a>
          <ChevronRight size={14} className="mx-2 opacity-50" />
          <a href="/shop/room/living-room" className="hover:underline">Living Room</a>
          <ChevronRight size={14} className="mx-2 opacity-50" />
          <span style={{ color: 'var(--color-ink)' }}>{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 mb-24">
          {/* Gallery */}
          <div className="flex flex-col-reverse md:flex-row gap-4 h-fit sticky top-24">
            {/* Thumbnails */}
            <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible no-scrollbar pb-2 md:pb-0">
              {images.map((img, idx) => (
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
                src={images[activeImage]} 
                alt={product.name} 
                className="w-full h-full object-cover object-center transition-opacity duration-500" 
              />
              {product.is_new_arrival && (
                <span className="absolute top-4 left-4 px-3 py-1.5 text-xs font-bold uppercase tracking-wider bg-white/90 text-[var(--color-ink)] backdrop-blur-sm rounded-sm">
                  New Arrival
                </span>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <h1 className="text-3xl lg:text-4xl mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <span className="font-mono text-2xl font-semibold" style={{ color: 'var(--color-ink)' }}>
                {formatPrice(product.sale_price || product.base_price)}
              </span>
              {product.sale_price && (
                <span className="font-mono text-lg line-through" style={{ color: 'var(--color-ink-muted)' }}>
                  {formatPrice(product.base_price)}
                </span>
              )}
              <div className="flex items-center gap-1 text-sm ml-auto">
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
              {product.description}
            </p>

            {/* Variants */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--color-ink)' }}>Color / Fabric</span>
                <span className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>{activeVariant.color}</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {defaultVariants.map(v => (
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
                onClick={handleAddToCart}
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
              {attributes && Object.keys(attributes).length > 0 ? (
                Object.entries(attributes).map(([key, val]: [string, any], idx, arr) => (
                  <div 
                    key={key} 
                    className={`grid grid-cols-3 p-4 ${idx !== arr.length - 1 ? 'border-b' : ''}`}
                    style={{ borderColor: 'var(--color-border-light)' }}
                  >
                    <div className="font-semibold" style={{ color: 'var(--color-ink)' }}>{key}</div>
                    <div className="col-span-2" style={{ color: 'var(--color-ink-muted)' }}>{val}</div>
                  </div>
                ))
              ) : (
                <div className="p-4" style={{ color: 'var(--color-ink-muted)' }}>
                  No additional specifications available.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
