import { useParams } from 'react-router-dom';

export default function TypeLanding() {
  const { typeSlug } = useParams();

  return (
    <div className="container-page py-12">
      <h1 className="mb-4">Shop by Type</h1>
      <p style={{ color: 'var(--color-ink-muted)' }}>
        Browsing: <strong>{typeSlug}</strong>
      </p>
      <p className="mt-4 text-sm" style={{ color: 'var(--color-ink-faint)' }}>
        Subcategory tiles and featured products will appear here in Phase 2.
      </p>
    </div>
  );
}
