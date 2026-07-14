import { Fragment } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { formatPrice } from '../../lib/utils';

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, subtotal } = useCart();
  const navigate = useNavigate();

  if (!isOpen) return null;

  return (
    <Fragment>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={() => setIsOpen(false)}
      />

      {/* Drawer */}
      <div 
        className="fixed inset-y-0 right-0 z-[100] w-full max-w-md bg-[var(--color-surface)] shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out"
        style={{ color: 'var(--color-ink)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: 'var(--color-border-light)' }}>
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <ShoppingBag size={20} />
            Your Cart ({items.reduce((acc, item) => acc + item.quantity, 0)})
          </h2>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-2 -mr-2 rounded-full transition-colors hover:bg-[var(--color-bg)]"
          >
            <X size={20} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[var(--color-bg)] flex items-center justify-center mb-2">
                <ShoppingBag size={32} style={{ color: 'var(--color-ink-muted)' }} />
              </div>
              <p className="font-medium">Your cart is empty</p>
              <p className="text-sm px-4" style={{ color: 'var(--color-ink-muted)' }}>
                Looks like you haven't added anything to your cart yet.
              </p>
              <button
                onClick={() => {
                  setIsOpen(false);
                  navigate('/new-arrivals');
                }}
                className="mt-4 px-6 py-2.5 rounded-full text-sm font-medium transition-colors"
                style={{ backgroundColor: 'var(--color-accent)', color: 'white' }}
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4">
                  {/* Image */}
                  <div className="w-20 h-20 shrink-0 rounded-md bg-[var(--color-bg)] overflow-hidden">
                    <img 
                      src={item.product.image_url || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=200&h=200'} 
                      alt={item.product.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="text-sm font-medium line-clamp-2 pr-4">{item.product.name}</h3>
                        <button 
                          onClick={() => removeItem(item.id)}
                          className="p-1 -mt-1 -mr-1 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                          aria-label="Remove item"
                        >
                          <X size={14} />
                        </button>
                      </div>
                      
                      {item.variant && (
                        <p className="text-xs mt-1" style={{ color: 'var(--color-ink-muted)' }}>
                          Color: {item.variant.color}
                        </p>
                      )}
                    </div>
                    
                    <div className="flex items-end justify-between mt-2">
                      {/* Quantity */}
                      <div className="flex items-center border rounded-md" style={{ borderColor: 'var(--color-border)' }}>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center transition-colors hover:bg-[var(--color-bg)]"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-7 text-center text-xs font-medium">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center transition-colors hover:bg-[var(--color-bg)]"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      {/* Price */}
                      <span className="font-mono text-sm font-semibold">
                        {formatPrice(item.product.is_on_sale && item.product.sale_price ? item.product.sale_price : item.product.base_price)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer (Subtotal & Actions) */}
        {items.length > 0 && (
          <div className="border-t p-6" style={{ borderColor: 'var(--color-border-light)', backgroundColor: 'var(--color-bg)' }}>
            <div className="flex justify-between mb-4">
              <span className="font-medium">Subtotal</span>
              <span className="font-mono font-bold text-lg">{formatPrice(subtotal)}</span>
            </div>
            
            <p className="text-xs mb-6" style={{ color: 'var(--color-ink-muted)' }}>
              Shipping and taxes calculated at checkout.
            </p>
            
            <div className="flex flex-col gap-3">
              <button
                onClick={() => {
                  setIsOpen(false);
                  navigate('/checkout');
                }}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-lg font-semibold transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--color-ink)', color: 'var(--color-surface)' }}
              >
                Checkout <ArrowRight size={18} />
              </button>
              
              <Link
                to="/cart"
                onClick={() => setIsOpen(false)}
                className="w-full text-center py-2 text-sm font-medium hover:underline"
                style={{ color: 'var(--color-ink-muted)' }}
              >
                View Full Cart
              </Link>
            </div>
          </div>
        )}
      </div>
    </Fragment>
  );
}
