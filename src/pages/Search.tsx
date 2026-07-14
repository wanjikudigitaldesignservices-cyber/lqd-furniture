import { useSearchParams } from 'react-router-dom';

export default function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  return (
    <div className="container-page py-12">
      <h1 className="mb-4">Search Results</h1>
      <p style={{ color: 'var(--color-ink-muted)' }}>
        Showing results for: <strong>"{query}"</strong>
      </p>
      <p className="mt-4 text-sm" style={{ color: 'var(--color-ink-faint)' }}>
        Full-text search powered by Postgres tsvector. Coming in Phase 2.
      </p>
    </div>
  );
}
