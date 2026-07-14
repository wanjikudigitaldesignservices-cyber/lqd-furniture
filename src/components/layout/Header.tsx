import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, Heart, User, Menu, X, ChevronDown } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';

const roomCategories = [
  { name: 'Living Room', slug: 'living-room' },
  { name: 'Bedroom', slug: 'bedroom' },
  { name: 'Dining & Kitchen', slug: 'dining-kitchen' },
  { name: 'Home Office', slug: 'home-office' },
  { name: 'Outdoor & Patio', slug: 'outdoor-patio' },
];

const typeCategories = [
  { name: 'Seating', slug: 'seating' },
  { name: 'Tables', slug: 'tables' },
  { name: 'Storage & Organization', slug: 'storage-organization' },
  { name: 'Decor & Accents', slug: 'decor-accents' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const { user, isAdmin } = useAuth();
  const { items, setIsOpen: setCartOpen } = useCart();
  const navigate = useNavigate();

  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setSearchOpen(false);
    }
  };

  return (
    <header
      className="sticky top-0 z-50 border-b"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border-light)',
        backdropFilter: 'blur(12px)',
      }}
    >
      {/* Top bar */}
      <div className="container-page">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Mobile menu toggle */}
          <button
            className="lg:hidden p-2 -ml-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span
              className="text-xl lg:text-2xl font-semibold tracking-tight"
              style={{ fontFamily: "'Fraunces', Georgia, serif", color: 'var(--color-ink)' }}
            >
              LQD
            </span>
            <span
              className="hidden sm:inline text-xs uppercase tracking-[0.2em]"
              style={{ color: 'var(--color-ink-muted)' }}
            >
              Furniture
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {/* Shop by Room */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('room')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className="flex items-center gap-1 text-sm font-medium py-2"
                style={{ color: 'var(--color-ink)' }}
              >
                Shop by Room
                <ChevronDown size={14} className={`transition-transform ${activeDropdown === 'room' ? 'rotate-180' : ''}`} />
              </button>
              {activeDropdown === 'room' && (
                <div
                  className="absolute top-full left-0 pt-2"
                  style={{ minWidth: '200px' }}
                >
                  <div
                    className="rounded-lg border p-3 shadow-lg"
                    style={{
                      backgroundColor: 'var(--color-surface)',
                      borderColor: 'var(--color-border-light)',
                    }}
                  >
                    {roomCategories.map((cat) => (
                      <Link
                        key={cat.slug}
                        to={`/shop/room/${cat.slug}`}
                        className="block px-3 py-2 text-sm rounded-md transition-colors hover:bg-[var(--color-bg)]"
                        style={{ color: 'var(--color-ink)' }}
                        onClick={() => setActiveDropdown(null)}
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Shop by Type */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('type')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className="flex items-center gap-1 text-sm font-medium py-2"
                style={{ color: 'var(--color-ink)' }}
              >
                Shop by Type
                <ChevronDown size={14} className={`transition-transform ${activeDropdown === 'type' ? 'rotate-180' : ''}`} />
              </button>
              {activeDropdown === 'type' && (
                <div
                  className="absolute top-full left-0 pt-2"
                  style={{ minWidth: '200px' }}
                >
                  <div
                    className="rounded-lg border p-3 shadow-lg"
                    style={{
                      backgroundColor: 'var(--color-surface)',
                      borderColor: 'var(--color-border-light)',
                    }}
                  >
                    {typeCategories.map((cat) => (
                      <Link
                        key={cat.slug}
                        to={`/shop/type/${cat.slug}`}
                        className="block px-3 py-2 text-sm rounded-md transition-colors hover:bg-[var(--color-bg)]"
                        style={{ color: 'var(--color-ink)' }}
                        onClick={() => setActiveDropdown(null)}
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link to="/new-arrivals" className="text-sm font-medium" style={{ color: 'var(--color-ink)' }}>
              New Arrivals
            </Link>
            <Link to="/sale" className="text-sm font-medium" style={{ color: 'var(--color-sale)' }}>
              Sale
            </Link>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <button
              className="p-2 rounded-full transition-colors hover:bg-[var(--color-bg)]"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search"
            >
              <Search size={20} style={{ color: 'var(--color-ink)' }} />
            </button>

            {/* Wishlist */}
            <Link
              to={user ? '/account/wishlist' : '/login'}
              className="p-2 rounded-full transition-colors hover:bg-[var(--color-bg)] hidden sm:flex"
              aria-label="Wishlist"
            >
              <Heart size={20} style={{ color: 'var(--color-ink)' }} />
            </Link>

            {/* Account */}
            <Link
              to={user ? '/account' : '/login'}
              className="p-2 rounded-full transition-colors hover:bg-[var(--color-bg)] hidden sm:flex"
              aria-label="Account"
            >
              <User size={20} style={{ color: 'var(--color-ink)' }} />
            </Link>

            {/* Cart */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2 rounded-full transition-colors hover:bg-[var(--color-bg)]"
              aria-label="Cart"
            >
              <ShoppingBag size={20} style={{ color: 'var(--color-ink)' }} />
              {cartCount > 0 && (
                <span 
                  className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold text-white"
                  style={{ backgroundColor: 'var(--color-accent)' }}
                >
                  {cartCount}
                </span>
              )}
            </button>

            {/* Admin link */}
            {isAdmin && (
              <Link
                to="/admin/products"
                className="hidden lg:inline-flex px-3 py-1.5 text-xs font-medium rounded-full"
                style={{
                  backgroundColor: 'var(--color-accent-deep)',
                  color: 'var(--color-surface)',
                }}
              >
                Admin
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Search overlay */}
      {searchOpen && (
        <div
          className="border-t py-4"
          style={{ borderColor: 'var(--color-border-light)' }}
        >
          <div className="container-page">
            <form onSubmit={handleSearch} className="flex gap-3">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search furniture..."
                autoFocus
                className="flex-1 px-4 py-2.5 rounded-lg border text-sm outline-none transition-colors focus:border-[var(--color-accent)]"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-ink)',
                }}
              />
              <button
                type="submit"
                className="px-6 py-2.5 rounded-lg text-sm font-medium transition-colors"
                style={{
                  backgroundColor: 'var(--color-accent)',
                  color: 'white',
                }}
              >
                Search
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden border-t"
          style={{ borderColor: 'var(--color-border-light)', backgroundColor: 'var(--color-surface)' }}
        >
          <nav className="container-page py-4 space-y-1">
            <p className="px-3 py-1 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-ink-faint)' }}>
              Shop by Room
            </p>
            {roomCategories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/shop/room/${cat.slug}`}
                className="block px-3 py-2 text-sm rounded-md"
                style={{ color: 'var(--color-ink)' }}
                onClick={() => setMobileMenuOpen(false)}
              >
                {cat.name}
              </Link>
            ))}

            <div className="my-2 border-t" style={{ borderColor: 'var(--color-border-light)' }} />

            <p className="px-3 py-1 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-ink-faint)' }}>
              Shop by Type
            </p>
            {typeCategories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/shop/type/${cat.slug}`}
                className="block px-3 py-2 text-sm rounded-md"
                style={{ color: 'var(--color-ink)' }}
                onClick={() => setMobileMenuOpen(false)}
              >
                {cat.name}
              </Link>
            ))}

            <div className="my-2 border-t" style={{ borderColor: 'var(--color-border-light)' }} />

            <Link to="/new-arrivals" className="block px-3 py-2 text-sm" onClick={() => setMobileMenuOpen(false)}>
              New Arrivals
            </Link>
            <Link to="/best-sellers" className="block px-3 py-2 text-sm" onClick={() => setMobileMenuOpen(false)}>
              Best Sellers
            </Link>
            <Link
              to="/sale"
              className="block px-3 py-2 text-sm font-medium"
              style={{ color: 'var(--color-sale)' }}
              onClick={() => setMobileMenuOpen(false)}
            >
              Sale
            </Link>

            <div className="my-2 border-t" style={{ borderColor: 'var(--color-border-light)' }} />

            <Link to={user ? '/account' : '/login'} className="block px-3 py-2 text-sm" onClick={() => setMobileMenuOpen(false)}>
              {user ? 'My Account' : 'Sign In'}
            </Link>
            <Link to={user ? '/account/wishlist' : '/login'} className="block px-3 py-2 text-sm" onClick={() => setMobileMenuOpen(false)}>
              Wishlist
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
