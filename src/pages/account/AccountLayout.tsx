import { Outlet, Link, useLocation, Navigate } from 'react-router-dom';
import { User, Package, Heart, MapPin, LogOut } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export default function AccountLayout() {
  const { user, signOut } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  const navItems = [
    { name: 'Profile', path: '/account', icon: User },
    { name: 'Orders', path: '/account/orders', icon: Package },
    { name: 'Wishlist', path: '/account/wishlist', icon: Heart },
    { name: 'Addresses', path: '/account/addresses', icon: MapPin },
  ];

  return (
    <div className="container-page py-12 lg:py-16">
      <div className="grid lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
        
        {/* Sidebar Nav */}
        <div className="lg:col-span-3 space-y-2">
          <h1 className="text-2xl font-semibold mb-8">My Account</h1>
          
          <nav className="flex flex-col gap-1">
            {navItems.map(item => {
              const isActive = location.pathname === item.path || (item.path !== '/account' && location.pathname.startsWith(item.path));
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive 
                      ? 'bg-[var(--color-bg)] text-[var(--color-ink)] border' 
                      : 'text-[var(--color-ink-muted)] hover:bg-[var(--color-bg)] border border-transparent'
                  }`}
                  style={{ borderColor: isActive ? 'var(--color-border-light)' : 'transparent' }}
                >
                  <Icon size={18} />
                  {item.name}
                </Link>
              );
            })}
            
            <button
              onClick={() => signOut()}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors text-[var(--color-sale)] hover:bg-[var(--color-bg)] border border-transparent w-full text-left mt-4"
            >
              <LogOut size={18} />
              Sign Out
            </button>
          </nav>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-9">
          <div className="bg-[var(--color-surface)] p-6 md:p-8 rounded-xl border min-h-[400px]" style={{ borderColor: 'var(--color-border-light)' }}>
            <Outlet />
          </div>
        </div>

      </div>
    </div>
  );
}
