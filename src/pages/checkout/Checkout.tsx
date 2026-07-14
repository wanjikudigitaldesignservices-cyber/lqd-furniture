import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ChevronRight } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { formatPrice } from '../../lib/utils';
import { useAuth } from '../../contexts/AuthContext';

type CheckoutStep = 'address' | 'delivery' | 'payment';

export default function Checkout() {
  const [step, setStep] = useState<CheckoutStep>('address');
  const [isProcessing, setIsProcessing] = useState(false);
  const { items, subtotal } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  // Mock form state
  const [address, setAddress] = useState({
    firstName: '',
    lastName: '',
    email: user?.email || '',
    phone: '',
    street: '',
    city: 'Nairobi',
    postalCode: '',
  });

  const [deliveryMethod, setDeliveryMethod] = useState('standard');
  
  const deliveryCost = deliveryMethod === 'express' ? 2500 : 1000;
  const total = subtotal + deliveryCost;

  const handleNextStep = (e: React.FormEvent, nextStep: CheckoutStep) => {
    e.preventDefault();
    setStep(nextStep);
  };

  const handlePaymentInitiate = async () => {
    setIsProcessing(true);
    try {
      // In a real app, we would call the Supabase Edge Function here:
      // const { data, error } = await supabase.functions.invoke('checkout-initiate', {
      //   body: { items, address, deliveryMethod, total }
      // });
      // if (data?.url) window.location.href = data.url;

      // Mock redirect for now
      setTimeout(() => {
        setIsProcessing(false);
        navigate(`/checkout/confirmation/mock-order-123`);
      }, 1500);

    } catch (error) {
      console.error('Failed to initiate payment', error);
      setIsProcessing(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="container-page py-24 text-center">
        <h1 className="text-2xl mb-4">Your cart is empty</h1>
        <button onClick={() => navigate('/new-arrivals')} className="underline">
          Return to shop
        </button>
      </div>
    );
  }

  return (
    <div className="container-page py-12 lg:py-16 bg-[var(--color-bg)]">
      <div className="grid lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
        
        {/* Main Checkout Area */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Breadcrumbs */}
          <nav className="flex items-center text-sm font-medium" style={{ color: 'var(--color-ink-muted)' }}>
            <button onClick={() => navigate('/cart')} className="hover:underline">Cart</button>
            <ChevronRight size={16} className="mx-2 opacity-50" />
            <span className={step === 'address' ? 'text-[var(--color-ink)]' : ''}>Information</span>
            <ChevronRight size={16} className="mx-2 opacity-50" />
            <span className={step === 'delivery' ? 'text-[var(--color-ink)]' : ''}>Shipping</span>
            <ChevronRight size={16} className="mx-2 opacity-50" />
            <span className={step === 'payment' ? 'text-[var(--color-ink)]' : ''}>Payment</span>
          </nav>

          {/* STEP 1: Address */}
          <div className={`bg-[var(--color-surface)] p-6 md:p-8 rounded-xl border ${step !== 'address' ? 'opacity-60 cursor-pointer' : ''}`} style={{ borderColor: 'var(--color-border-light)' }}>
            <div className="flex justify-between items-center mb-6" onClick={() => step !== 'address' && setStep('address')}>
              <h2 className="text-xl font-semibold">1. Contact & Delivery</h2>
              {step !== 'address' && <Check size={20} style={{ color: 'var(--color-accent)' }} />}
            </div>
            
            {step === 'address' && (
              <form onSubmit={(e) => handleNextStep(e, 'delivery')} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <input required placeholder="First Name" value={address.firstName} onChange={e => setAddress({...address, firstName: e.target.value})} className="w-full p-3 rounded-lg border text-sm outline-none" style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }} />
                  <input required placeholder="Last Name" value={address.lastName} onChange={e => setAddress({...address, lastName: e.target.value})} className="w-full p-3 rounded-lg border text-sm outline-none" style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }} />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <input required type="email" placeholder="Email Address" value={address.email} onChange={e => setAddress({...address, email: e.target.value})} className="w-full p-3 rounded-lg border text-sm outline-none" style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }} />
                  <input required type="tel" placeholder="Phone Number (M-Pesa)" value={address.phone} onChange={e => setAddress({...address, phone: e.target.value})} className="w-full p-3 rounded-lg border text-sm outline-none" style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }} />
                </div>
                <input required placeholder="Street Address" value={address.street} onChange={e => setAddress({...address, street: e.target.value})} className="w-full p-3 rounded-lg border text-sm outline-none" style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }} />
                <div className="grid md:grid-cols-2 gap-4">
                  <select required value={address.city} onChange={e => setAddress({...address, city: e.target.value})} className="w-full p-3 rounded-lg border text-sm outline-none" style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}>
                    <option value="Nairobi">Nairobi</option>
                    <option value="Mombasa">Mombasa</option>
                    <option value="Kisumu">Kisumu</option>
                    <option value="Nakuru">Nakuru</option>
                    <option value="Other">Other</option>
                  </select>
                  <input placeholder="Postal Code (Optional)" value={address.postalCode} onChange={e => setAddress({...address, postalCode: e.target.value})} className="w-full p-3 rounded-lg border text-sm outline-none" style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }} />
                </div>
                <div className="pt-4 flex justify-end">
                  <button type="submit" className="px-8 py-3.5 rounded-lg text-sm font-semibold transition-opacity hover:opacity-90" style={{ backgroundColor: 'var(--color-ink)', color: 'var(--color-surface)' }}>
                    Continue to Shipping
                  </button>
                </div>
              </form>
            )}
            {step !== 'address' && (
              <div className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>
                {address.firstName} {address.lastName} · {address.street}, {address.city}
              </div>
            )}
          </div>

          {/* STEP 2: Delivery */}
          <div className={`bg-[var(--color-surface)] p-6 md:p-8 rounded-xl border ${step !== 'delivery' ? 'opacity-60 cursor-pointer' : ''}`} style={{ borderColor: 'var(--color-border-light)' }}>
            <div className="flex justify-between items-center mb-6" onClick={() => (step === 'payment') && setStep('delivery')}>
              <h2 className="text-xl font-semibold">2. Shipping Method</h2>
              {step === 'payment' && <Check size={20} style={{ color: 'var(--color-accent)' }} />}
            </div>
            
            {step === 'delivery' && (
              <form onSubmit={(e) => handleNextStep(e, 'payment')} className="space-y-4">
                <label className={`flex items-center justify-between p-4 rounded-lg border cursor-pointer transition-colors ${deliveryMethod === 'standard' ? 'border-[var(--color-ink)] bg-[var(--color-bg)]' : 'border-[var(--color-border-light)]'}`}>
                  <div className="flex items-center gap-3">
                    <input type="radio" name="delivery" checked={deliveryMethod === 'standard'} onChange={() => setDeliveryMethod('standard')} className="w-4 h-4 accent-[var(--color-ink)]" />
                    <div>
                      <div className="font-medium">Standard Delivery</div>
                      <div className="text-sm mt-0.5" style={{ color: 'var(--color-ink-muted)' }}>2-4 business days</div>
                    </div>
                  </div>
                  <div className="font-mono">{formatPrice(1000)}</div>
                </label>
                
                <label className={`flex items-center justify-between p-4 rounded-lg border cursor-pointer transition-colors ${deliveryMethod === 'express' ? 'border-[var(--color-ink)] bg-[var(--color-bg)]' : 'border-[var(--color-border-light)]'}`}>
                  <div className="flex items-center gap-3">
                    <input type="radio" name="delivery" checked={deliveryMethod === 'express'} onChange={() => setDeliveryMethod('express')} className="w-4 h-4 accent-[var(--color-ink)]" />
                    <div>
                      <div className="font-medium">Express Delivery</div>
                      <div className="text-sm mt-0.5" style={{ color: 'var(--color-ink-muted)' }}>Next day delivery (Nairobi only)</div>
                    </div>
                  </div>
                  <div className="font-mono">{formatPrice(2500)}</div>
                </label>

                <div className="pt-4 flex justify-end">
                  <button type="submit" className="px-8 py-3.5 rounded-lg text-sm font-semibold transition-opacity hover:opacity-90" style={{ backgroundColor: 'var(--color-ink)', color: 'var(--color-surface)' }}>
                    Continue to Payment
                  </button>
                </div>
              </form>
            )}
            {step === 'payment' && (
              <div className="text-sm flex justify-between" style={{ color: 'var(--color-ink-muted)' }}>
                <span>{deliveryMethod === 'standard' ? 'Standard Delivery' : 'Express Delivery'}</span>
                <span>{formatPrice(deliveryCost)}</span>
              </div>
            )}
          </div>

          {/* STEP 3: Payment */}
          <div className={`bg-[var(--color-surface)] p-6 md:p-8 rounded-xl border ${step !== 'payment' ? 'opacity-60' : ''}`} style={{ borderColor: 'var(--color-border-light)' }}>
            <h2 className="text-xl font-semibold mb-6">3. Payment</h2>
            
            {step === 'payment' && (
              <div>
                <p className="text-sm mb-6" style={{ color: 'var(--color-ink-muted)' }}>
                  All transactions are secure and encrypted. We accept M-Pesa, Visa, and Mastercard via IntaSend.
                </p>
                
                <div className="p-4 border rounded-lg mb-6 bg-[var(--color-bg)]" style={{ borderColor: 'var(--color-border-light)' }}>
                  <div className="flex items-center justify-center gap-4 text-sm font-medium" style={{ color: 'var(--color-ink-muted)' }}>
                    <span className="flex items-center gap-2">Secure payment by <strong>IntaSend</strong></span>
                  </div>
                </div>

                <button
                  onClick={handlePaymentInitiate}
                  disabled={isProcessing}
                  className="w-full py-4 rounded-lg text-sm font-semibold transition-opacity hover:opacity-90 disabled:opacity-50 flex justify-center items-center gap-2"
                  style={{ backgroundColor: 'var(--color-accent)', color: 'white' }}
                >
                  {isProcessing ? 'Processing...' : `Pay ${formatPrice(total)} Now`}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-5">
          <div className="bg-[var(--color-surface)] p-6 md:p-8 rounded-xl border sticky top-24" style={{ borderColor: 'var(--color-border-light)' }}>
            <h2 className="text-xl font-semibold mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              {items.map(item => (
                <div key={item.id} className="flex gap-4">
                  <div className="relative w-16 h-16 rounded-md bg-[var(--color-bg)] overflow-hidden shrink-0 border" style={{ borderColor: 'var(--color-border-light)' }}>
                    <img src={item.product.image_url} alt={item.product.name} className="w-full h-full object-cover" />
                    <span className="absolute -top-2 -right-2 w-5 h-5 flex items-center justify-center rounded-full text-[10px] font-bold text-white z-10" style={{ backgroundColor: 'var(--color-ink)' }}>
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 text-sm flex flex-col justify-center">
                    <span className="font-medium line-clamp-1">{item.product.name}</span>
                    {item.variant && <span style={{ color: 'var(--color-ink-muted)' }}>{item.variant.color}</span>}
                  </div>
                  <div className="font-mono text-sm font-medium flex items-center">
                    {formatPrice((item.product.is_on_sale && item.product.sale_price ? item.product.sale_price : item.product.base_price) * item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 py-6 border-y text-sm" style={{ borderColor: 'var(--color-border-light)', color: 'var(--color-ink-muted)' }}>
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono" style={{ color: 'var(--color-ink)' }}>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-mono" style={{ color: 'var(--color-ink)' }}>{step === 'address' ? 'Calculated next step' : formatPrice(deliveryCost)}</span>
              </div>
            </div>

            <div className="flex justify-between items-center mt-6">
              <span className="font-semibold text-lg">Total</span>
              <span className="font-mono font-bold text-2xl">{formatPrice(total)}</span>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
