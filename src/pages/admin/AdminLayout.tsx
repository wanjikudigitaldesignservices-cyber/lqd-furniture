import { Outlet, Link, useLocation, Navigate } from 'react-router-dom';
import { LayoutDashboard, Package, Grid, ShoppingCart, Users, LogOut } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export default function AdminLayout() {
  const { user, profile, signOut, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  // Allow both 'admin' and 'staff' to view admin panel for now
  if (!user || (profile?.role !== 'admin' && profile?.role !== 'staff')) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { name: 'Products', path: '/admin/products', icon: Package },
    { name: 'Categories', path: '/admin/categories', icon: Grid },
    { name: 'Orders', path: '/admin/orders', icon: ShoppingCart },
    { name: 'Customers', path: '/admin/customers', icon: Users },
  ];

  return (
    <div className="flex h-screen bg-[#f4ece1]">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-[#e5dcd1] flex flex-col shrink-0">
        <div className="p-6 border-b border-[#e5dcd1]">
          <h1 className="text-xl font-bold font-mono tracking-tighter" style={{ color: 'var(--color-ink)' }}>
            LQD ADMIN
          </h1>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map(item => {
            const isActive = location.pathname === item.path || (item.path !== '/admin' && location.pathname.startsWith(item.path));
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive 
                    ? 'bg-[#EAE3D6] text-[#2B2119]' 
                    : 'text-[#47563F] hover:bg-[#EAE3D6] hover:text-[#2B2119]'
                }`}
              >
                <Icon size={18} />
                {item.name}
              </Link>
            );
          })}
        </nav>
        
        <div className="p-4 border-t border-[#e5dcd1]">
          <div className="flex items-center gap-3 px-3 py-2 mb-2 overflow-hidden">
            <div className="w-8 h-8 rounded-full bg-[#EAE3D6] flex items-center justify-center shrink-0 font-bold text-xs" style={{ color: 'var(--color-ink)' }}>
              {profile?.full_name?.charAt(0) || 'A'}
            </div>
            <div className="text-sm font-medium truncate">
              {profile?.full_name || 'Admin User'}
            </div>
          </div>
          <button
            onClick={() => signOut()}
            className="flex w-full items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-red-600 hover:bg-red-50"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-[#e5dcd1] flex items-center px-8 justify-between shrink-0">
          <h2 className="font-semibold text-lg" style={{ color: 'var(--color-ink)' }}>
            {navItems.find(i => location.pathname === i.path || (i.path !== '/admin' && location.pathname.startsWith(i.path)))?.name || 'Dashboard'}
          </h2>
          <div>
            <Link to="/" className="text-sm font-medium hover:underline" style={{ color: 'var(--color-accent)' }}>View Storefront</Link>
          </div>
        </header>
        
        <main className="flex-1 overflow-y-auto p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
