export default function PrivacyPolicy() {
  return (
    <div className="container-page py-12 max-w-3xl">
      <h1 className="mb-6">Privacy Policy</h1>
      <div className="space-y-6 text-sm leading-relaxed" style={{ color: 'var(--color-ink-muted)' }}>
        <p>This Privacy Policy explains how LQD Furniture ("we", "us", "our") collects, uses, and protects your personal data in accordance with the <strong>Kenya Data Protection Act, 2019</strong>.</p>

        <section>
          <h3 className="text-base font-semibold mb-2" style={{ color: 'var(--color-ink)' }}>1. Data We Collect</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li>Account information (name, email, phone number)</li>
            <li>Delivery addresses</li>
            <li>Order and transaction history</li>
            <li>Payment details (processed securely by IntaSend — we do not store card numbers or M-Pesa PINs)</li>
            <li>Marketing preferences</li>
          </ul>
        </section>

        <section>
          <h3 className="text-base font-semibold mb-2" style={{ color: 'var(--color-ink)' }}>2. How We Use Your Data</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li>Processing and fulfilling your orders</li>
            <li>Communicating order status and delivery updates</li>
            <li>Sending marketing communications (only with your explicit consent)</li>
            <li>Improving our products and services</li>
          </ul>
        </section>

        <section>
          <h3 className="text-base font-semibold mb-2" style={{ color: 'var(--color-ink)' }}>3. Your Rights</h3>
          <p>Under the Kenya Data Protection Act, 2019, you have the right to:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Access a copy of the personal data we hold about you</li>
            <li>Request correction of inaccurate data</li>
            <li>Request deletion of your personal data</li>
            <li>Withdraw consent for marketing communications at any time</li>
            <li>Lodge a complaint with the Office of the Data Protection Commissioner</li>
          </ul>
        </section>

        <section>
          <h3 className="text-base font-semibold mb-2" style={{ color: 'var(--color-ink)' }}>4. Data Subject Access Requests</h3>
          <p>To exercise any of your rights, email us at <strong>privacy@lqdfurniture.co.ke</strong> with your full name and the email address associated with your account. We will respond within 30 days.</p>
        </section>

        <section>
          <h3 className="text-base font-semibold mb-2" style={{ color: 'var(--color-ink)' }}>5. Data Retention</h3>
          <p>We retain your personal data for as long as your account is active or as needed to provide you services. Order records are retained for 7 years for tax and legal compliance.</p>
        </section>

        <section>
          <h3 className="text-base font-semibold mb-2" style={{ color: 'var(--color-ink)' }}>6. Third-Party Services</h3>
          <p>We use the following third-party services that may process your data:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>IntaSend</strong> — Payment processing (M-Pesa and card)</li>
            <li><strong>Supabase</strong> — Database and authentication</li>
            <li><strong>Resend</strong> — Transactional email</li>
            <li><strong>Vercel</strong> — Website hosting</li>
          </ul>
        </section>

        <p className="pt-4" style={{ color: 'var(--color-ink-faint)' }}>Last updated: July 2026</p>
      </div>
    </div>
  );
}
