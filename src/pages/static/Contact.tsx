export default function Contact() {
  return (
    <div className="container-page py-12 max-w-3xl">
      <h1 className="mb-6">Contact Us</h1>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div>
            <h3 className="text-base font-semibold mb-1">Email</h3>
            <p className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>hello@lqdfurniture.co.ke</p>
          </div>
          <div>
            <h3 className="text-base font-semibold mb-1">Phone / WhatsApp</h3>
            <p className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>+254 700 000 000</p>
          </div>
          <div>
            <h3 className="text-base font-semibold mb-1">Showroom</h3>
            <p className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>Nairobi, Kenya</p>
            <p className="text-sm" style={{ color: 'var(--color-ink-faint)' }}>Mon–Sat: 9am – 6pm</p>
          </div>
        </div>
        <div className="card p-6">
          <h3 className="text-base font-semibold mb-4">Send us a message</h3>
          <form className="space-y-4">
            <input type="text" placeholder="Your name" className="w-full px-4 py-2.5 rounded-lg border text-sm outline-none" style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }} />
            <input type="email" placeholder="Your email" className="w-full px-4 py-2.5 rounded-lg border text-sm outline-none" style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }} />
            <textarea placeholder="Your message" rows={4} className="w-full px-4 py-2.5 rounded-lg border text-sm outline-none resize-none" style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }} />
            <button type="submit" className="px-6 py-2.5 rounded-lg text-sm font-medium" style={{ backgroundColor: 'var(--color-accent)', color: 'white' }}>Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
}
