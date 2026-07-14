import { useEffect, useState } from 'react';
import { ShoppingCart, Package, Users, DollarSign } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { formatPrice } from '../../lib/utils';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalSales: 0,
    ordersCount: 0,
    productsCount: 0,
    customersCount: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchDashboardStats() {
      // In a real app, this should probably be an RPC or a Supabase Edge Function to aggregate fast.
      // Doing basic counts for Phase 5.
      
      const { count: ordersCount } = await supabase.from('orders').select('*', { count: 'exact', head: true });
      const { data: salesData } = await supabase.from('orders').select('total').eq('status', 'paid');
      const { count: productsCount } = await supabase.from('products').select('*', { count: 'exact', head: true });
      const { count: customersCount } = await supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'customer');

      const totalSales = salesData?.reduce((sum, order) => sum + Number((order as any).total), 0) || 0;

      setStats({
        totalSales,
        ordersCount: ordersCount || 0,
        productsCount: productsCount || 0,
        customersCount: customersCount || 0,
      });
      
      setIsLoading(false);
    }
    
    fetchDashboardStats();
  }, []);

  if (isLoading) {
    return <div className="animate-pulse space-y-6">
      <div className="h-24 bg-white rounded-xl"></div>
      <div className="h-64 bg-white rounded-xl"></div>
    </div>;
  }

  const statCards = [
    { title: 'Total Sales', value: formatPrice(stats.totalSales), icon: DollarSign, color: 'text-green-600', bg: 'bg-green-100' },
    { title: 'Total Orders', value: stats.ordersCount, icon: ShoppingCart, color: 'text-blue-600', bg: 'bg-blue-100' },
    { title: 'Active Products', value: stats.productsCount, icon: Package, color: 'text-purple-600', bg: 'bg-purple-100' },
    { title: 'Customers', value: stats.customersCount, icon: Users, color: 'text-orange-600', bg: 'bg-orange-100' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white p-6 rounded-xl border border-[#e5dcd1] flex items-center gap-4">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${stat.bg} ${stat.color}`}>
                <Icon size={24} />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-1">{stat.title}</p>
                <p className="text-2xl font-bold" style={{ color: 'var(--color-ink)' }}>{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Optional: Add a recent orders table or charts here */}
      <div className="bg-white p-6 rounded-xl border border-[#e5dcd1]">
        <h3 className="font-semibold text-lg mb-4" style={{ color: 'var(--color-ink)' }}>Recent Activity</h3>
        <div className="text-sm text-gray-500 py-8 text-center border-2 border-dashed rounded-lg border-gray-200">
          Analytics charts and recent activity stream coming soon.
        </div>
      </div>
    </div>
  );
}
