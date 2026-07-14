import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, X, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { formatPrice } from '../../lib/utils';
import JoineryDivider from '../../components/layout/JoineryDivider';

export default function Cart() {
  const { items, updateQuantity, removeItem, subtotal } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="container-page py-24 min-h-[60vh] flex flex-col items-center justify-center text-center">
        <div className="w-24 h-24 rounded-full bg-[var(--color-bg)] flex items-center justify-center mb-6">
          <ShoppingBag size={48} style={{ color: 'var(--color-ink-muted)' }} />
        </div>
        <h1 className="text-3xl mb-4">Your Cart is Empty</h1>
        <p className="max-w-md text-sm mb-8" style={{ color: 'var(--color-ink-muted)' }}>
          Looks like you haven't added anything to your cart yet. Explore our collections to find the perfect piece for your home.
        </p>
        <Link 
          to="/new-arrivals" 
          className="px-8 py-3.5 rounded-lg font-semibold transition-opacity hover:opacity-90"
          style={{ backgroundColor: 'var(--color-ink)', color: 'var(--color-surface)' }}
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container-page py-12 lg:py-16">
      <h1 className="text-3xl lg:text-4xl mb-8">Your Cart</h1>
      
      <div className="grid lg:grid-cols-12 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-8">
          <div className="hidden sm:grid grid-cols-12 gap-4 pb-4 border-b text-xs font-semibold uppercase tracking-wider" style={{ borderColor: 'var(--color-border-light)', color: 'var(--color-ink-muted)' }}>
            <div className="col-span-6">Product</div>
            <div className="col-span-3 text-center">Quantity</div>
            <div className="col-span-3 text-right">Total</div>
          </div>
          
          <div className="flex flex-col gap-8 py-8 border-b" style={{ borderColor: 'var(--color-border-light)' }}>
            {items.map((item) => (
              <div key={item.id} className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                
                {/* Product Info */}
                <div className="col-span-1 sm:col-span-6 flex gap-4">
                  <Link to={`/product/${item.product.slug}`} className="w-24 h-24 shrink-0 rounded-lg bg-[var(--color-bg)] overflow-hidden">
                    <img 
                      src={item.product.image_url || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=200&h=200'} 
                      alt={item.product.name} 
                      className="w-full h-full object-cover transition-transform hover:scale-105"
                    />
                  </Link>
                  <div className="flex flex-col justify-center">
                    <Link to={`/product/${item.product.slug}`} className="font-semibold hover:underline line-clamp-2 mb-1" style={{ color: 'var(--color-ink)' }}>
                      {item.product.name}
                    </Link>
                    {item.variant && (
                      <p className="text-sm mb-2" style={{ color: 'var(--color-ink-muted)' }}>
                        Color: {item.variant.color}
                      </p>
                    )}
                    <span className="font-mono text-sm font-medium" style={{ color: 'var(--color-ink-faint)' }}>
                      {formatPrice(item.product.is_on_sale && item.product.sale_price ? item.product.sale_price : item.product.base_price)}
                    </span>
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="flex items-center gap-1 text-xs mt-2 hover:underline w-fit"
                      style={{ color: 'var(--color-ink-muted)' }}
                    >
                      <X size={12} /> Remove
                    </button>
                  </div>
                </div>
                
                {/* Quantity */}
                <div className="col-span-1 sm:col-span-3 flex justify-start sm:justify-center mt-4 sm:mt-0">
                  <div className="flex items-center border rounded-md" style={{ borderColor: 'var(--color-border)' }}>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center transition-colors hover:bg-[var(--color-bg)]"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-10 text-center text-sm font-medium">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center transition-colors hover:bg-[var(--color-bg)]"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                {/* Total */}
                <div className="col-span-1 sm:col-span-3 flex justify-between sm:justify-end mt-2 sm:mt-0">
                  <span className="sm:hidden text-sm" style={{ color: 'var(--color-ink-muted)' }}>Total:</span>
                  <span className="font-mono font-semibold">
                    {formatPrice((item.product.is_on_sale && item.product.sale_price ? item.product.sale_price : item.product.base_price) * item.quantity)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-4">
          <div className="p-6 md:p-8 rounded-xl border bg-[var(--color-bg)] sticky top-24" style={{ borderColor: 'var(--color-border-light)' }}>
            <h2 className="text-xl mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6 text-sm">
              <div className="flex justify-between">
                <span style={{ color: 'var(--color-ink-muted)' }}>Subtotal</span>
                <span className="font-mono">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--color-ink-muted)' }}>Shipping</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--color-ink-muted)' }}>Taxes</span>
                <span>Calculated at checkout</span>
              </div>
            </div>

            <JoineryDivider className="mb-6" />

            <div className="flex justify-between items-center mb-8">
              <span className="font-semibold">Estimated Total</span>
              <span className="font-mono font-bold text-xl">{formatPrice(subtotal)}</span>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full flex items-center justify-center gap-2 py-4 rounded-lg font-semibold transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'var(--color-ink)', color: 'var(--color-surface)' }}
            >
              Proceed to Checkout <ArrowRight size={18} />
            </button>
            
            <p className="text-xs text-center mt-4" style={{ color: 'var(--color-ink-muted)' }}>
              Taxes and shipping are calculated at checkout.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
