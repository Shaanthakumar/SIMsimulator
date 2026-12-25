import { ExternalLink, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function AboutPage() {
  useDocumentMeta({
    title: 'About | Sun Info Media Simulator Hub',
    description:
      'About Sun Info Media (Coimbatore, Tamil Nadu) and the standalone Simulator Experience Hub.',
  });

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: '880px' }}>
        <div className="eyebrow">
          <span className="eyebrow__bar" aria-hidden="true" />
          About Sun Info Media
        </div>
        <h1 className="section__title" style={{ marginBottom: '1rem' }}>
          Blending Creativity With Immersive Simulation Technology
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>
          Published from Sun Info Media’s verified corporate website (
          <code>sunnetwork.co.in</code>): Sun Info Media focuses on blending
          creativity with technology across holographic displays, robotics,
          digital media, and immersive simulators—empowering businesses through
          innovative digital solutions from Coimbatore, Tamil Nadu.
        </p>

        <div className="content-block" style={{ marginTop: '1.6rem' }}>
          <h2 className="content-block__title">Existing Simulation Center Mapping</h2>
          <p style={{ margin: '0 0 0.75rem', color: 'var(--text-secondary)' }}>
            This standalone hub organises seven core catalogue categories:{' '}
            <strong>Flight, Train, Ship, Car, Space, Truck, and Ocean</strong>.
            On the existing corporate Simulation Center page, Sun Info Media
            separately lists <em>Car Simulator</em>, <em>Truck Simulator</em>,{' '}
            <em>Indian Train Simulator</em>, <em>Ship Training Simulator</em>,{' '}
            <em>Ocean Simulators Services</em>, <em>Under Ocean Simulator</em>,{' '}
            <em>Space X Engine Simulator</em>, <em>Flight Simulator</em>,{' '}
            <em>Jet Simulator</em>, and <em>Mars Rover 3D Simulation</em>.
            Ship and Ocean remain strictly separated here until final product
            copy and specifications are confirmed.
          </p>
        </div>

        <div className="content-block">
          <h2 className="content-block__title">Brand Identity &amp; Typography</h2>
          <p style={{ margin: '0 0 0.75rem', color: 'var(--text-secondary)' }}>
            Visual identity tokens are measured directly from the supplied
            official Sun Info Media (SIM) logo: primary brand orange{' '}
            <code>#FF4E00</code> paired with <code>#FFFFFF</code>, using the
            same <code>Domine</code> and <code>Inter</code> font pairing loaded
            on <code>sunnetwork.co.in</code>. The dark studio hero and viewer
            frame echo the existing site’s dark experiential aesthetic while
            avoiding unrelated neon gradients.
          </p>
          <p
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              margin: '0 0 1rem',
              color: 'var(--text-secondary)',
              fontSize: '0.92rem',
            }}
          >
            <MapPin size={16} aria-hidden="true" style={{ color: 'var(--brand-primary)' }} />
            309, Dr. Rajendra Prasad Road, Tatabad, CBE - 641 012, Tamil Nadu, India
          </p>
          <div>
            <a
              href="https://sunnetwork.co.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary btn--sm"
            >
              Open sunnetwork.co.in
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="content-block">
          <h2 className="content-block__title">3D Asset Compatibility</h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
            The interactive viewer natively loads optimised <strong>GLB</strong>{' '}
            and <strong>glTF 2.0</strong> files. Other CAD/DCC formats such as{' '}
            <code>.fbx</code>, <code>.obj/.mtl</code>, <code>.stl</code>, and{' '}
            <code>.usdz</code> are intentionally not promised as drop-in browser
            formats until sample assets are provided and tested; they are
            detected and explained gracefully by the viewer adapter.
          </p>
        </div>

        <Link to="/simulators" className="btn btn--primary">
          Explore Simulator Catalogue
        </Link>
      </div>
    </section>
  );
}
