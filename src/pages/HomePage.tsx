import { lazy, Suspense, useState } from 'react';
import {
  ArrowRight,
  Box,
  Compass,
  Info,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { SimulatorCard } from '../components/simulator/SimulatorCard';
import { getPublishedSimulators } from '../data/simulators';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const SimulatorViewer3D = lazy(
  () => import('../features/viewer3d/SimulatorViewer3D'),
);

export function HomePage() {
  useDocumentMeta({
    title: 'Sun Info Media — Simulator Experience Hub',
    description:
      'Interactive 3D simulator showcase featuring Flight, Train, Ship, Car, Space, Truck, and Ocean simulator categories.',
  });

  const simulators = getPublishedSimulators();
  const [featuredId, setFeaturedId] = useState(simulators[0]?.id ?? '');
  const featured =
    simulators.find((s) => s.id === featuredId) ?? simulators[0];

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <div className="eyebrow">
              <span className="eyebrow__bar" aria-hidden="true" />
              Interactive 3D Portfolio
            </div>
            <h1 className="hero__title">
              Explore Sun Info Media’s Simulator Experiences in 3D
            </h1>
            <p className="hero__lead">
              A dedicated showcase platform presenting seven distinct simulator
              categories—Flight, Train, Ship, Car, Space, Truck, and Ocean—with
              lazy-loaded interactive 3D viewing and structured product briefs.
            </p>
            <div className="hero__actions">
              <Link to="/simulators" className="btn btn--primary">
                Explore Simulators
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/contact" className="btn btn--ghost-light">
                Request Information
              </Link>
            </div>
            <div className="hero__meta">
              <div>
                <strong>7</strong>
                <span>Distinct categories</span>
              </div>
              <div>
                <strong>GLB / glTF</strong>
                <span>Primary 3D format</span>
              </div>
              <div>
                <strong>Ship ≠ Ocean</strong>
                <span>Separated portfolios</span>
              </div>
            </div>
          </div>

          {featured && (
            <div className="hero__showcase">
              <Suspense
                fallback={
                  <div
                    className="viewer-shell viewer-shell--compact"
                    aria-busy="true"
                  >
                    <div className="viewer-fallback">
                      <span className="viewer-loading__label">
                        Initialising 3D showcase…
                      </span>
                    </div>
                  </div>
                }
              >
                <SimulatorViewer3D
                  simulator={featured}
                  compact
                  showFormatNote={false}
                />
              </Suspense>

              <div
                className="featured-switcher"
                role="group"
                aria-label="Switch featured 3D simulator preview"
              >
                {simulators.map((sim) => (
                  <button
                    key={sim.id}
                    type="button"
                    className={`switcher-chip ${
                      sim.id === featured.id ? 'switcher-chip--active' : ''
                    }`}
                    onClick={() => setFeaturedId(sim.id)}
                    aria-pressed={sim.id === featured.id}
                  >
                    {sim.category}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__header">
            <div>
              <h2 className="section__title">Simulator Categories</h2>
              <p className="section__subtitle">
                Browse all seven categories independently. Each record is
                data-driven and opens a dedicated showcase page with its own
                interactive 3D viewer and specification layout.
              </p>
            </div>
            <Link to="/simulators" className="btn btn--secondary btn--sm">
              Search &amp; Filter Catalogue
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="notice-banner" style={{ marginBottom: '1.75rem' }}>
            <Info size={18} aria-hidden="true" style={{ flexShrink: 0, marginTop: '0.15rem' }} />
            <div>
              <strong>Transparency notice:</strong> Entries currently display
              clearly labelled draft placeholder copy and conceptual 3D preview
              meshes until official Sun Info Media specifications, photography,
              and production <code>.glb</code>/<code>.gltf</code> assets are
              supplied. No hardware figures or certifications have been invented.
            </div>
          </div>

          <div className="sim-grid">
            {simulators.map((simulator) => (
              <SimulatorCard key={simulator.id} simulator={simulator} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--subtle">
        <div className="container">
          <div className="section__header">
            <div>
              <h2 className="section__title">Built for Production 3D Delivery</h2>
              <p className="section__subtitle">
                Engineered as a maintainable catalogue platform ready to receive
                final CAD-to-GLB assets, brochures, and verified copy without
                rewriting UI components.
              </p>
            </div>
          </div>

          <div className="pillar-grid">
            <div className="pillar-card">
              <div className="pillar-card__icon">
                <Box size={20} aria-hidden="true" />
              </div>
              <h3 className="pillar-card__title">GLB / glTF-First Viewer</h3>
              <p className="pillar-card__text">
                Prioritises browser-native binary glTF assets with orbit, zoom,
                pan, reset camera, fullscreen, and graceful fallbacks for
                missing, corrupt, or unsupported files.
              </p>
            </div>

            <div className="pillar-card">
              <div className="pillar-card__icon">
                <Layers size={20} aria-hidden="true" />
              </div>
              <h3 className="pillar-card__title">Data-Driven Catalogue</h3>
              <p className="pillar-card__text">
                Every simulator lives in one typed schema. Drop optimised assets
                into <code>public/models/</code> and update a single record to
                publish real media immediately.
              </p>
            </div>

            <div className="pillar-card">
              <div className="pillar-card__icon">
                <Compass size={20} aria-hidden="true" />
              </div>
              <h3 className="pillar-card__title">Fast Lazy Loading</h3>
              <p className="pillar-card__text">
                Only the selected model viewer loads on demand so visitors never
                download all seven 3D assets up front on the landing page.
              </p>
            </div>

            <div className="pillar-card">
              <div className="pillar-card__icon">
                <ShieldCheck size={20} aria-hidden="true" />
              </div>
              <h3 className="pillar-card__title">Accessible &amp; Honest</h3>
              <p className="pillar-card__text">
                Semantic structure, keyboard focus states, reduced-motion
                respect, and strict separation between verified facts and draft
                placeholders.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <div>
              <h2 className="cta-band__title">
                Planning an Exhibition, Lab, or Institutional Showcase?
              </h2>
              <p className="cta-band__text">
                Explore the catalogue or reach out through Sun Info Media’s
                official website once final simulator details and enquiry
                channels are confirmed.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <Link to="/simulators" className="btn btn--primary">
                Browse Catalogue
              </Link>
              <Link to="/contact" className="btn btn--ghost-light">
                Contact &amp; Enquiry
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
