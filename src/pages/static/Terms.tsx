export default function Terms() {
  return (
    <div className="container-page py-12 max-w-3xl">
      <h1 className="mb-6">Terms & Conditions</h1>
      <div className="space-y-6 text-sm leading-relaxed" style={{ color: 'var(--color-ink-muted)' }}>
        <section>
          <h3 className="text-base font-semibold mb-2" style={{ color: 'var(--color-ink)' }}>1. General</h3>
          <p>By using the LQD Furniture website and purchasing products from us, you agree to these terms and conditions. Please read them carefully before placing an order.</p>
        </section>

        <section>
          <h3 className="text-base font-semibold mb-2" style={{ color: 'var(--color-ink)' }}>2. Pricing</h3>
          <p>All prices are listed in Kenya Shillings (KES) and are inclusive of applicable taxes. Prices are subject to change without notice. The price charged will be the price displayed at the time of order confirmation.</p>
        </section>

        <section>
          <h3 className="text-base font-semibold mb-2" style={{ color: 'var(--color-ink)' }}>3. Payment</h3>
          <p>We accept payment via M-Pesa (STK Push) and card (Visa, Mastercard) through our payment partner IntaSend. Full payment is required before order processing begins.</p>
        </section>

        <section>
          <h3 className="text-base font-semibold mb-2" style={{ color: 'var(--color-ink)' }}>4. Delivery</h3>
          <p>Delivery timelines are estimates and may vary depending on location and stock availability. See our <a href="/delivery-returns" style={{ color: 'var(--color-accent)' }}>Delivery & Returns</a> page for details.</p>
        </section>

        <section>
          <h3 className="text-base font-semibold mb-2" style={{ color: 'var(--color-ink)' }}>5. Returns & Refunds</h3>
          <p>Items may be returned within 7 days of delivery if unused and in original packaging. Refunds will be processed within 14 business days of receiving the returned item.</p>
        </section>

        <section>
          <h3 className="text-base font-semibold mb-2" style={{ color: 'var(--color-ink)' }}>6. Intellectual Property</h3>
          <p>All content on this website — including images, text, logos, and design — is the property of LQD Furniture and may not be reproduced without permission.</p>
        </section>

        <p className="pt-4" style={{ color: 'var(--color-ink-faint)' }}>Last updated: July 2026</p>
      </div>
    </div>
  );
}
