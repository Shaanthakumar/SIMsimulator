import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ContactPage() {
  useDocumentMeta({
    title: 'Contact & Enquiry | Sun Info Media Simulator Hub',
    description:
      'Contact Sun Info Media in Coimbatore, Tamil Nadu for simulator enquiries and demonstrations.',
  });

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: '860px' }}>
        <div className="eyebrow">
          <span className="eyebrow__bar" aria-hidden="true" />
          Enquiries
        </div>
        <h1 className="section__title" style={{ marginBottom: '1rem' }}>
          Contact Sun Info Media
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', marginBottom: '2rem' }}>
          Verified contact details sourced directly from{' '}
          <a
            href="https://sunnetwork.co.in/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--brand-primary)', fontWeight: 600 }}
          >
            sunnetwork.co.in
          </a>
          . Reach out for product specifications, custom simulator inquiries, or
          institutional demonstrations.
        </p>

        <div className="pillar-grid" style={{ marginBottom: '1.75rem' }}>
          <div className="pillar-card">
            <div className="pillar-card__icon">
              <Mail size={20} aria-hidden="true" />
            </div>
            <h2 className="pillar-card__title">Email</h2>
            <p className="pillar-card__text">
              <a
                href="mailto:admin@sunnetwork.info"
                style={{ color: 'var(--text-primary)', fontWeight: 600 }}
              >
                admin@sunnetwork.info
              </a>
            </p>
          </div>

          <div className="pillar-card">
            <div className="pillar-card__icon">
              <Phone size={20} aria-hidden="true" />
            </div>
            <h2 className="pillar-card__title">Phone</h2>
            <p className="pillar-card__text">
              <a
                href="tel:+917788003366"
                style={{ color: 'var(--text-primary)', fontWeight: 600 }}
              >
                +91 77880 03366
              </a>
            </p>
          </div>

          <div className="pillar-card">
            <div className="pillar-card__icon">
              <MapPin size={20} aria-hidden="true" />
            </div>
            <h2 className="pillar-card__title">Address</h2>
            <p className="pillar-card__text">
              309, Dr. Rajendra Prasad Road, Tatabad, CBE - 641 012, Tamil Nadu, India
            </p>
          </div>
        </div>

        <div className="content-block">
          <h2 className="content-block__title">Direct Channels</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <a
              href="mailto:admin@sunnetwork.info?subject=Simulator%20Hub%20Enquiry"
              className="btn btn--primary"
            >
              <Mail size={16} aria-hidden="true" />
              Send Email
            </a>
            <a
              href="https://wa.me/917788003366"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary"
            >
              <MessageCircle size={16} aria-hidden="true" />
              WhatsApp
            </a>
            <a
              href="https://www.linkedin.com/company/suninfomedia/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary"
            >
              LinkedIn
              <ExternalLink size={15} aria-hidden="true" />
            </a>
            <Link to="/simulators" className="btn btn--secondary">
              Back to Catalogue
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
