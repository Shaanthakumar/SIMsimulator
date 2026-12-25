import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getPublishedSimulators } from '../../data/simulators';

export function SiteFooter() {
  const simulators = getPublishedSimulators();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-mark" style={{ marginBottom: '0.9rem' }}>
              <img
                src="/images/sim-logo.png"
                alt="Sun Info Media logo"
                className="brand-mark__logo"
                width={38}
                height={33}
              />
              <span className="brand-mark__text">
                <span className="brand-mark__name" style={{ color: '#FFFFFF' }}>
                  Sun Info Media
                </span>
                <span className="brand-mark__sub">Simulator Experience Hub</span>
              </span>
            </div>
            <p style={{ margin: '0 0 0.75rem', maxWidth: '42ch', fontSize: '0.92rem' }}>
              Standalone interactive 3D showcase for Sun Info Media’s simulator
              portfolio. Crafted with excellence in Coimbatore, Tamil Nadu.
            </p>
            <p style={{ margin: '0 0 1rem', fontSize: '0.86rem', color: '#CBD5E1' }}>
              309, Dr. Rajendra Prasad Road, Tatabad, CBE - 641 012 ·{' '}
              <a href="tel:+917788003366" style={{ color: '#FFFFFF' }}>
                +91 77880 03366
              </a>{' '}
              ·{' '}
              <a href="mailto:admin@sunnetwork.info" style={{ color: '#FFFFFF' }}>
                admin@sunnetwork.info
              </a>
            </p>
            <a
              href="https://sunnetwork.co.in/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                color: '#FF4E00',
                fontWeight: 600,
                fontSize: '0.9rem',
              }}
            >
              Visit corporate website (sunnetwork.co.in)
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>

          <div>
            <h2 className="footer-heading">Simulators</h2>
            <ul className="footer-links">
              {simulators.map((sim) => (
                <li key={sim.id}>
                  <Link to={`/simulators/${sim.slug}`}>{sim.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Navigation</h2>
            <ul className="footer-links">
              <li>
                <Link to="/">Overview</Link>
              </li>
              <li>
                <Link to="/simulators">Full Catalogue</Link>
              </li>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/contact">Enquiry &amp; Contact</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} Sun Info Media. Simulator Experience Hub.</span>
          <span>Brand palette verified from supplied official SIM logo (#FF4E00 / #FFFFFF).</span>
        </div>
      </div>
    </footer>
  );
}
