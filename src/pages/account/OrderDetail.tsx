import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { formatPrice } from '../../lib/utils';
import type { Database } from '../../lib/types';
import JoineryDivider from '../../components/layout/JoineryDivider';

type Order = Database['public']['Tables']['orders']['Row'] & { address?: Database['public']['Tables']['addresses']['Row'] | null };
type OrderItem = Database['public']['Tables']['order_items']['Row'] & {
  product: { name: string; slug: string; base_price: number; sale_price: number | null; is_on_sale: boolean };
  product_variants: { color: string } | null;
};

export default function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | null>(null);
  const [items, setItems] = useState<OrderItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchOrder() {
      if (!id) return;
      
      const { data: orderData, error: orderError } = await supabase
        .from('orders')
        .select('*, address:address_id(*)')
        .eq('id', id)
        .single();

      if (orderError || !orderData) {
        navigate('/account/orders');
        return;
      }

      setOrder(orderData);

      const { data: itemsData } = await supabase
        .from('order_items')
        .select(`
          *,
          product:product_id (name, slug, base_price, sale_price, is_on_sale),
          product_variants:variant_id (color)
        `)
        .eq('order_id', id);

      if (itemsData) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        setItems(itemsData as any);
      }

      setIsLoading(false);
    }
    
    fetchOrder();
  }, [id, navigate]);

  if (isLoading) {
    return <div className="animate-pulse space-y-4">
      <div className="h-8 bg-[var(--color-border-light)] rounded w-1/4 mb-8"></div>
      <div className="h-48 bg-[var(--color-bg)] rounded"></div>
      <div className="h-48 bg-[var(--color-bg)] rounded"></div>
    </div>;
  }

  if (!order) return null;

  // Address is fetched via join
  const address = order.address;

  return (
    <div className="space-y-8">
      <div>
        <Link 
          to="/account/orders" 
          className="inline-flex items-center gap-2 text-sm font-medium hover:underline mb-6"
          style={{ color: 'var(--color-ink-muted)' }}
        >
          <ArrowLeft size={16} />
          Back to Orders
        </Link>
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold mb-1">Order Details</h2>
            <p className="font-mono text-sm" style={{ color: 'var(--color-ink-muted)' }}>
              Order #{order.id.split('-')[0].toUpperCase()}
            </p>
          </div>
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold capitalize w-fit
            ${order.status === 'pending_payment' ? 'bg-yellow-100 text-yellow-800' : ''}
            ${order.status === 'paid' ? 'bg-blue-100 text-blue-800' : ''}
            ${order.status === 'shipped' ? 'bg-purple-100 text-purple-800' : ''}
            ${order.status === 'delivered' ? 'bg-green-100 text-green-800' : ''}
            ${order.status === 'cancelled' ? 'bg-red-100 text-red-800' : ''}
          `}>
            {order.status}
          </span>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="border rounded-xl overflow-hidden" style={{ borderColor: 'var(--color-border-light)' }}>
            <div className="p-4 border-b bg-[var(--color-bg)]" style={{ borderColor: 'var(--color-border-light)' }}>
              <h3 className="font-semibold text-sm">Items</h3>
            </div>
            
            <div className="divide-y" style={{ borderColor: 'var(--color-border-light)' }}>
              {items.length === 0 ? (
                <div className="p-6 text-center text-sm" style={{ color: 'var(--color-ink-muted)' }}>
                  No items found for this order. (This might be a mock order)
                </div>
              ) : (
                items.map(item => (
                  <div key={item.id} className="p-4 sm:p-6 flex gap-4">
                    <Link to={`/product/${item.product?.slug}`} className="w-20 h-20 shrink-0 rounded-lg bg-[var(--color-bg)] overflow-hidden">
                      <img 
                        src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=200&h=200" 
                        alt={item.product?.name} 
                        className="w-full h-full object-cover"
                      />
                    </Link>
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div>
                          <Link to={`/product/${item.product?.slug}`} className="font-medium text-sm hover:underline line-clamp-1">
                            {item.product?.name}
                          </Link>
                          {item.product_variants && (
                            <p className="text-xs mt-1" style={{ color: 'var(--color-ink-muted)' }}>Color: {item.product_variants.color}</p>
                          )}
                        </div>
                        <span className="font-mono text-sm font-medium">{formatPrice(item.unit_price_snapshot)}</span>
                      </div>
                      <p className="text-sm mt-2" style={{ color: 'var(--color-ink-muted)' }}>Qty: {item.quantity}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <div className="p-6 border rounded-xl" style={{ borderColor: 'var(--color-border-light)' }}>
            <h3 className="font-semibold text-sm mb-4">Order Summary</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between" style={{ color: 'var(--color-ink-muted)' }}>
                <span>Date Placed</span>
                <span style={{ color: 'var(--color-ink)' }}>{new Date(order.created_at).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between" style={{ color: 'var(--color-ink-muted)' }}>
                <span>Subtotal</span>
                {/* Simplified math, assuming shipping is total - items */}
                <span style={{ color: 'var(--color-ink)' }}>{formatPrice(order.total)}</span>
              </div>
              
              <JoineryDivider className="my-4" />
              
              <div className="flex justify-between font-semibold">
                <span>Total</span>
                <span className="font-mono">{formatPrice(order.total)}</span>
              </div>
            </div>
          </div>

          <div className="p-6 border rounded-xl" style={{ borderColor: 'var(--color-border-light)' }}>
            <h3 className="font-semibold text-sm mb-4 flex items-center gap-2">
              <MapPin size={16} /> Shipping Address
            </h3>
            {address ? (
              <div className="text-sm space-y-1" style={{ color: 'var(--color-ink-muted)' }}>
                <p className="font-medium" style={{ color: 'var(--color-ink)' }}>{address.recipient_name}</p>
                <p>{address.street_address}</p>
                <p>{address.town}{address.county ? `, ${address.county}` : ''}</p>
                <p className="pt-2">{address.phone}</p>
              </div>
            ) : (
              <p className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>No address data available.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
