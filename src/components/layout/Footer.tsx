import { Link } from 'react-router-dom';
import JoineryDivider from './JoineryDivider';

const footerLinks = {
  shop: [
    { name: 'Living Room', href: '/shop/room/living-room' },
    { name: 'Bedroom', href: '/shop/room/bedroom' },
    { name: 'Dining & Kitchen', href: '/shop/room/dining-kitchen' },
    { name: 'Home Office', href: '/shop/room/home-office' },
    { name: 'New Arrivals', href: '/new-arrivals' },
    { name: 'Sale', href: '/sale' },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
    { name: 'Delivery & Returns', href: '/delivery-returns' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Terms & Conditions', href: '/terms' },
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ backgroundColor: 'var(--color-ink)', color: 'var(--color-bg)' }}>
      <JoineryDivider inverted />

      <div className="container-page py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div>
            <span
              className="text-2xl font-semibold tracking-tight"
              style={{ fontFamily: "'Fraunces', Georgia, serif" }}
            >
              LQD
            </span>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--color-ink-faint)' }}>
              Premium furniture for every room.
              Thoughtfully sourced. Delivered across Kenya.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: 'var(--color-accent)' }}>
              Shop
            </h4>
            <ul className="space-y-2">
              {footerLinks.shop.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm transition-colors hover:text-[var(--color-accent)]"
                    style={{ color: 'var(--color-border)' }}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: 'var(--color-accent)' }}>
              Company
            </h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm transition-colors hover:text-[var(--color-accent)]"
                    style={{ color: 'var(--color-border)' }}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: 'var(--color-accent)' }}>
              Legal
            </h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm transition-colors hover:text-[var(--color-accent)]"
                    style={{ color: 'var(--color-border)' }}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 pt-8 border-t flex flex-col sm:flex-row justify-between items-center gap-4"
          style={{ borderColor: 'rgba(234, 227, 214, 0.15)' }}
        >
          <p className="text-xs" style={{ color: 'var(--color-ink-faint)' }}>
            © {currentYear} LQD Furniture. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: 'var(--color-ink-faint)' }}>
            Built with care in Nairobi 🇰🇪
          </p>
        </div>
      </div>
    </footer>
  );
}
