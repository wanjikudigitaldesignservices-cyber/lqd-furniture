import { useParams } from 'react-router-dom';

export default function StyleCollection() {
  const { styleSlug } = useParams();

  return (
    <div className="container-page py-12">
      <h1 className="mb-4">Style: {styleSlug}</h1>
      <p className="text-sm" style={{ color: 'var(--color-ink-faint)' }}>
        Products tagged with this style will appear here. Coming in Phase 2.
      </p>
    </div>
  );
}
