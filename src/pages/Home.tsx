import JoineryDivider from '../components/layout/JoineryDivider';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden" style={{ minHeight: '80vh' }}>
        <div className="container-page py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span
                className="inline-block text-xs font-semibold uppercase tracking-[0.2em] px-3 py-1 rounded-full"
                style={{
                  color: 'var(--color-accent-deep)',
                  backgroundColor: 'rgba(71, 86, 63, 0.1)',
                }}
              >
                Curated for your home
              </span>
              <h1>
                Furniture that
                <br />
                <span style={{ color: 'var(--color-accent)' }}>feels like home</span>
              </h1>
              <p className="text-lg leading-relaxed max-w-lg" style={{ color: 'var(--color-ink-muted)' }}>
                Thoughtfully designed furniture for every room.
                From solid wood dining tables to plush living room sofas —
                delivered to your door across Kenya.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="/shop/room/living-room"
                  className="inline-flex items-center px-6 py-3 rounded-lg text-sm font-medium transition-all hover:shadow-lg"
                  style={{
                    backgroundColor: 'var(--color-accent)',
                    color: 'white',
                  }}
                >
                  Shop Living Room
                </a>
                <a
                  href="/new-arrivals"
                  className="inline-flex items-center px-6 py-3 rounded-lg text-sm font-medium border transition-all hover:shadow-md"
                  style={{
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-ink)',
                  }}
                >
                  New Arrivals
                </a>
              </div>
            </div>

            {/* Hero visual — asymmetric room category tiles */}
            <div className="grid grid-cols-6 grid-rows-4 gap-3 h-[500px]">
              {/* Living Room — large tile */}
              <a
                href="/shop/room/living-room"
                className="col-span-4 row-span-2 rounded-xl overflow-hidden relative group"
                style={{ backgroundColor: 'var(--color-border)' }}
              >
                <div className="absolute inset-0 flex items-end p-4">
                  <span className="text-sm font-medium px-3 py-1.5 rounded-md backdrop-blur-sm"
                    style={{ backgroundColor: 'rgba(244, 239, 230, 0.9)', color: 'var(--color-ink)' }}>
                    Living Room
                  </span>
                </div>
              </a>

              {/* Bedroom */}
              <a
                href="/shop/room/bedroom"
                className="col-span-2 row-span-2 rounded-xl overflow-hidden relative group"
                style={{ backgroundColor: 'var(--color-accent)', opacity: 0.85 }}
              >
                <div className="absolute inset-0 flex items-end p-3">
                  <span className="text-xs font-medium px-2 py-1 rounded-md backdrop-blur-sm"
                    style={{ backgroundColor: 'rgba(244, 239, 230, 0.9)', color: 'var(--color-ink)' }}>
                    Bedroom
                  </span>
                </div>
              </a>

              {/* Dining */}
              <a
                href="/shop/room/dining-kitchen"
                className="col-span-2 row-span-2 rounded-xl overflow-hidden relative group"
                style={{ backgroundColor: 'var(--color-accent-deep)', opacity: 0.85 }}
              >
                <div className="absolute inset-0 flex items-end p-3">
                  <span className="text-xs font-medium px-2 py-1 rounded-md backdrop-blur-sm"
                    style={{ backgroundColor: 'rgba(244, 239, 230, 0.9)', color: 'var(--color-ink)' }}>
                    Dining
                  </span>
                </div>
              </a>

              {/* Home Office */}
              <a
                href="/shop/room/home-office"
                className="col-span-2 row-span-2 rounded-xl overflow-hidden relative group"
                style={{ backgroundColor: 'var(--color-ink-muted)', opacity: 0.85 }}
              >
                <div className="absolute inset-0 flex items-end p-3">
                  <span className="text-xs font-medium px-2 py-1 rounded-md backdrop-blur-sm"
                    style={{ backgroundColor: 'rgba(244, 239, 230, 0.9)', color: 'var(--color-ink)' }}>
                    Home Office
                  </span>
                </div>
              </a>

              {/* Outdoor */}
              <a
                href="/shop/room/outdoor-patio"
                className="col-span-2 row-span-2 rounded-xl overflow-hidden relative group"
                style={{ backgroundColor: 'var(--color-border)', opacity: 0.85 }}
              >
                <div className="absolute inset-0 flex items-end p-3">
                  <span className="text-xs font-medium px-2 py-1 rounded-md backdrop-blur-sm"
                    style={{ backgroundColor: 'rgba(244, 239, 230, 0.9)', color: 'var(--color-ink)' }}>
                    Outdoor
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      <JoineryDivider />

      {/* Style Tiles */}
      <section className="container-page py-16">
        <h2 className="mb-8">Shop by Style</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {['Modern', 'Minimalist', 'Rustic', 'Industrial', 'Mid-Century Modern'].map((style) => (
            <a
              key={style}
              href={`/style/${style.toLowerCase().replace(/\s+/g, '-')}`}
              className="card p-6 text-center group"
            >
              <p className="text-sm font-medium" style={{ color: 'var(--color-ink)' }}>{style}</p>
            </a>
          ))}
        </div>
      </section>

      <JoineryDivider />

      {/* Value Props */}
      <section className="container-page py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center space-y-3">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center mx-auto"
              style={{ backgroundColor: 'rgba(169, 128, 63, 0.1)' }}
            >
              <span style={{ color: 'var(--color-accent)' }}>🚚</span>
            </div>
            <h3 className="text-base font-semibold">Nationwide Delivery</h3>
            <p className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>
              From Nairobi to Mombasa — we deliver across all 47 counties.
            </p>
          </div>
          <div className="text-center space-y-3">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center mx-auto"
              style={{ backgroundColor: 'rgba(71, 86, 63, 0.1)' }}
            >
              <span style={{ color: 'var(--color-accent-deep)' }}>🛡️</span>
            </div>
            <h3 className="text-base font-semibold">Quality Guaranteed</h3>
            <p className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>
              Every piece inspected before it leaves our showroom.
            </p>
          </div>
          <div className="text-center space-y-3">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center mx-auto"
              style={{ backgroundColor: 'rgba(169, 128, 63, 0.1)' }}
            >
              <span style={{ color: 'var(--color-accent)' }}>📱</span>
            </div>
            <h3 className="text-base font-semibold">Pay with M-Pesa</h3>
            <p className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>
              Simple M-Pesa STK Push or card checkout — your choice.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
