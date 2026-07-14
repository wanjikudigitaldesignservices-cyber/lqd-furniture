export default function DeliveryReturns() {
  return (
    <div className="container-page py-12 max-w-3xl">
      <h1 className="mb-6">Delivery & Returns</h1>
      <div className="space-y-6 text-sm leading-relaxed" style={{ color: 'var(--color-ink-muted)' }}>
        <section>
          <h3 className="text-base font-semibold mb-2" style={{ color: 'var(--color-ink)' }}>Delivery</h3>
          <p>We deliver across all 47 counties in Kenya. Delivery fees are calculated at checkout based on your county:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li><strong>Nairobi:</strong> KES 500 — 1-2 business days</li>
            <li><strong>Surrounding counties</strong> (Kiambu, Machakos, Kajiado, Murang'a, Nakuru): KES 1,000 — 2-4 business days</li>
            <li><strong>Nationwide:</strong> KES 2,000 — 4-7 business days</li>
          </ul>
          <p className="mt-2">Free showroom pickup is also available from our Nairobi location.</p>
        </section>
        <section>
          <h3 className="text-base font-semibold mb-2" style={{ color: 'var(--color-ink)' }}>Returns</h3>
          <p>If you're not satisfied with your purchase, you may return it within 7 days of delivery for a full refund or exchange, provided the item is unused and in its original packaging.</p>
          <p className="mt-2">To initiate a return, contact us at hello@lqdfurniture.co.ke with your order number.</p>
        </section>
      </div>
    </div>
  );
}
