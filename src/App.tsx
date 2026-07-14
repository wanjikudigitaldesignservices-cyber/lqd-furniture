import { Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import Layout from './components/layout/Layout';

// ──────────────────────────────────────────────
// Lazy-loaded pages
// ──────────────────────────────────────────────

const Home = lazy(() => import('./pages/Home'));

// Shop
const RoomLanding = lazy(() => import('./pages/shop/RoomLanding'));
const TypeLanding = lazy(() => import('./pages/shop/TypeLanding'));
const ProductListingPage = lazy(() => import('./pages/shop/ProductListingPage'));
const ProductDetailPage = lazy(() => import('./pages/shop/ProductDetailPage'));

// Collections
const NewArrivals = lazy(() => import('./pages/collections/NewArrivals'));
const BestSellers = lazy(() => import('./pages/collections/BestSellers'));
const Sale = lazy(() => import('./pages/collections/Sale'));
const StyleCollection = lazy(() => import('./pages/collections/StyleCollection'));

// Search
const Search = lazy(() => import('./pages/Search'));

// Cart & Checkout
const Cart = lazy(() => import('./pages/cart/Cart'));
const Checkout = lazy(() => import('./pages/checkout/Checkout'));
const Confirmation = lazy(() => import('./pages/checkout/Confirmation'));

// Account
const AccountLayout = lazy(() => import('./pages/account/AccountLayout'));
const Account = lazy(() => import('./pages/account/Account'));
const Orders = lazy(() => import('./pages/account/Orders'));
const OrderDetail = lazy(() => import('./pages/account/OrderDetail'));
const Wishlist = lazy(() => import('./pages/account/Wishlist'));
const Addresses = lazy(() => import('./pages/account/Addresses'));

const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'));
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard'));
const AdminProducts = lazy(() => import('./pages/admin/Products'));
const AdminProductEdit = lazy(() => import('./pages/admin/ProductEdit'));
const AdminCategories = lazy(() => import('./pages/admin/Categories'));
const AdminOrders = lazy(() => import('./pages/admin/Orders'));

// Static
const About = lazy(() => import('./pages/static/About'));
const Contact = lazy(() => import('./pages/static/Contact'));
const DeliveryReturns = lazy(() => import('./pages/static/DeliveryReturns'));
const PrivacyPolicy = lazy(() => import('./pages/static/PrivacyPolicy'));
const Terms = lazy(() => import('./pages/static/Terms'));

// Auth
const Login = lazy(() => import('./pages/auth/Login'));
const SignUp = lazy(() => import('./pages/auth/SignUp'));

// ──────────────────────────────────────────────
// Loading fallback
// ──────────────────────────────────────────────

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="flex flex-col items-center gap-4">
        <div
          className="w-10 h-10 rounded-full animate-spin"
          style={{
            border: '3px solid var(--color-border)',
            borderTopColor: 'var(--color-accent)',
          }}
        />
        <p className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>
          Loading...
        </p>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────
// App
// ──────────────────────────────────────────────

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<Layout />}>
          {/* Home */}
          <Route index element={<Home />} />

          {/* Shop by Room */}
          <Route path="shop/room/:roomSlug" element={<RoomLanding />} />
          <Route path="shop/room/:roomSlug/:subSlug" element={<ProductListingPage />} />

          {/* Shop by Type */}
          <Route path="shop/type/:typeSlug" element={<TypeLanding />} />
          <Route path="shop/type/:typeSlug/:subSlug" element={<ProductListingPage />} />

          {/* Collections */}
          <Route path="new-arrivals" element={<NewArrivals />} />
          <Route path="best-sellers" element={<BestSellers />} />
          <Route path="sale" element={<Sale />} />
          <Route path="style/:styleSlug" element={<StyleCollection />} />

          {/* Product Detail */}
          <Route path="product/:productSlug" element={<ProductDetailPage />} />

          {/* Search */}
          <Route path="search" element={<Search />} />

          {/* Cart & Checkout */}
          <Route path="cart" element={<Cart />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="checkout/confirmation/:orderId" element={<Confirmation />} />

          {/* Account */}
          <Route path="account" element={<AccountLayout />}>
            <Route index element={<Account />} />
            <Route path="orders" element={<Orders />} />
            <Route path="orders/:id" element={<OrderDetail />} />
            <Route path="wishlist" element={<Wishlist />} />
            <Route path="addresses" element={<Addresses />} />
          </Route>

          {/* Auth */}
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<SignUp />} />

          {/* Static */}
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="delivery-returns" element={<DeliveryReturns />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="terms" element={<Terms />} />
        </Route>

        {/* Admin (separate layout) */}
        <Route path="admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="products/:id/edit" element={<AdminProductEdit />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="orders" element={<AdminOrders />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
