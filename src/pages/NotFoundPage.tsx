import { ArrowLeft, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function NotFoundPage() {
  useDocumentMeta({
    title: 'Page Not Found | Sun Info Media Simulator Hub',
    description: 'The requested page does not exist in the Simulator Experience Hub.',
  });

  return (
    <section className="section">
      <div className="container">
        <div className="empty-state" style={{ maxWidth: '640px', margin: '0 auto' }}>
          <Compass size={40} aria-hidden="true" style={{ margin: '0 auto', color: 'var(--brand-primary)' }} />
          <h1 className="empty-state__title">Page not found</h1>
          <p className="empty-state__text">
            That route does not match any published simulator or page in the
            catalogue.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn--primary btn--sm">
              <ArrowLeft size={15} aria-hidden="true" />
              Back to Home
            </Link>
            <Link to="/simulators" className="btn btn--secondary btn--sm">
              Browse Simulators
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
