import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, Package, ArrowRight } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';

export default function Confirmation() {
  const { orderId } = useParams();
  const { clearCart } = useCart();

  useEffect(() => {
    // Clear cart upon successful order
    clearCart();
  }, [clearCart]);

  return (
    <div className="container-page py-16 md:py-24 flex justify-center items-center">
      <div className="max-w-xl w-full text-center space-y-8 p-8 md:p-12 rounded-2xl bg-[var(--color-surface)] border" style={{ borderColor: 'var(--color-border-light)' }}>
        
        <div className="w-20 h-20 mx-auto rounded-full flex items-center justify-center bg-[var(--color-bg)]">
          <CheckCircle2 size={40} style={{ color: 'var(--color-accent)' }} />
        </div>
        
        <div>
          <h1 className="text-3xl lg:text-4xl mb-4">Thank you for your order!</h1>
          <p className="text-base leading-relaxed" style={{ color: 'var(--color-ink-muted)' }}>
            We've received your order and are currently processing it. A confirmation email has been sent to your email address.
          </p>
        </div>

        <div className="py-6 border-y" style={{ borderColor: 'var(--color-border-light)' }}>
          <p className="text-sm font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--color-ink-faint)' }}>
            Order Reference
          </p>
          <p className="font-mono text-xl font-bold" style={{ color: 'var(--color-ink)' }}>
            {orderId || 'ORD-12345'}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 text-left">
          <div className="p-4 rounded-lg bg-[var(--color-bg)] text-sm">
            <h3 className="font-semibold mb-1">Shipping Details</h3>
            <p style={{ color: 'var(--color-ink-muted)' }}>Standard Delivery (2-4 business days)</p>
          </div>
          <div className="p-4 rounded-lg bg-[var(--color-bg)] text-sm">
            <h3 className="font-semibold mb-1">Payment Status</h3>
            <p className="flex items-center gap-1" style={{ color: 'var(--color-accent)' }}>
              <CheckCircle2 size={14} /> Paid via IntaSend
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Link
            to="/account/orders"
            className="px-6 py-3.5 rounded-lg font-semibold flex items-center justify-center gap-2 border transition-colors hover:bg-[var(--color-bg)]"
            style={{ borderColor: 'var(--color-border)', color: 'var(--color-ink)' }}
          >
            <Package size={18} />
            Track Order
          </Link>
          <Link
            to="/"
            className="px-6 py-3.5 rounded-lg font-semibold flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
            style={{ backgroundColor: 'var(--color-ink)', color: 'var(--color-surface)' }}
          >
            Continue Shopping
            <ArrowRight size={18} />
          </Link>
        </div>

      </div>
    </div>
  );
}
