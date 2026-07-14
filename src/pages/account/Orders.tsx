import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, ExternalLink } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { formatPrice } from '../../lib/utils';
import type { Database } from '../../lib/types';

type Order = Database['public']['Tables']['orders']['Row'];

export default function Orders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchOrders() {
      if (!user) return;
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (!error && data) {
        setOrders(data);
      }
      setIsLoading(false);
    }
    fetchOrders();
  }, [user]);

  if (isLoading) {
    return <div className="animate-pulse space-y-4">
      <div className="h-8 bg-[var(--color-border-light)] rounded w-1/4"></div>
      <div className="h-32 bg-[var(--color-bg)] rounded"></div>
      <div className="h-32 bg-[var(--color-bg)] rounded"></div>
    </div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold mb-2">Order History</h2>
        <p className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>
          Check the status of recent orders, manage returns, and discover similar products.
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="py-12 text-center flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-[var(--color-bg)] flex items-center justify-center mb-4">
            <Package size={24} style={{ color: 'var(--color-ink-muted)' }} />
          </div>
          <p className="font-medium mb-2">No orders yet</p>
          <p className="text-sm mb-6 max-w-md" style={{ color: 'var(--color-ink-muted)' }}>
            When you place orders, they will appear here so you can track their status.
          </p>
          <Link 
            to="/new-arrivals" 
            className="px-6 py-2.5 rounded-lg text-sm font-medium transition-colors hover:bg-[var(--color-bg)] border"
            style={{ borderColor: 'var(--color-border)' }}
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div 
              key={order.id} 
              className="border rounded-xl overflow-hidden"
              style={{ borderColor: 'var(--color-border-light)' }}
            >
              {/* Order Header */}
              <div className="p-5 flex flex-wrap gap-6 justify-between items-center bg-[var(--color-bg)] border-b" style={{ borderColor: 'var(--color-border-light)' }}>
                <div className="flex flex-wrap gap-8">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--color-ink-faint)' }}>Order Placed</p>
                    <p className="text-sm font-medium">{new Date(order.created_at).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--color-ink-faint)' }}>Total</p>
                    <p className="font-mono text-sm font-medium">{formatPrice(order.total)}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--color-ink-faint)' }}>Status</p>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize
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
                
                <Link 
                  to={`/account/orders/${order.id}`}
                  className="text-sm font-medium flex items-center gap-1 hover:underline"
                  style={{ color: 'var(--color-accent)' }}
                >
                  View Details <ExternalLink size={14} />
                </Link>
              </div>

              {/* Order Body Summary (Mocked for now since order_items isn't eagerly loaded) */}
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-md bg-[var(--color-bg)] flex items-center justify-center shrink-0">
                      <Package size={20} style={{ color: 'var(--color-ink-muted)' }} />
                    </div>
                    <div>
                      <p className="text-sm font-medium line-clamp-1">Items in this order</p>
                      <p className="text-xs mt-1" style={{ color: 'var(--color-ink-muted)' }}>Click view details to see your items.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
