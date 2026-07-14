import { useParams } from 'react-router-dom';

export default function RoomLanding() {
  const { roomSlug } = useParams();

  return (
    <div className="container-page py-12">
      <h1 className="mb-4">Shop by Room</h1>
      <p style={{ color: 'var(--color-ink-muted)' }}>
        Browsing: <strong>{roomSlug}</strong>
      </p>
      <p className="mt-4 text-sm" style={{ color: 'var(--color-ink-faint)' }}>
        Subcategory tiles and featured products will appear here in Phase 2.
      </p>
    </div>
  );
}
