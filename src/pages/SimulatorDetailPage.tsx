import { lazy, Suspense } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Info,
  Mail,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { SimulatorCard } from '../components/simulator/SimulatorCard';
import { getPublishedSimulators, getSimulatorBySlug } from '../data/simulators';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { NotFoundPage } from './NotFoundPage';

const SimulatorViewer3D = lazy(
  () => import('../features/viewer3d/SimulatorViewer3D'),
);

export function SimulatorDetailPage() {
  const { slug = '' } = useParams();
  const simulator = getSimulatorBySlug(slug);

  useDocumentMeta({
    title: simulator
      ? simulator.seoTitle
      : 'Simulator Not Found | Sun Info Media Simulator Hub',
    description: simulator
      ? simulator.seoDescription
      : 'The requested simulator entry could not be found.',
  });

  if (!simulator) {
    return <NotFoundPage />;
  }

  const related = getPublishedSimulators()
    .filter((item) => item.id !== simulator.id)
    .slice(0, 3);

  const enquiryHref = simulator.enquiryDestination.email
    ? `mailto:${simulator.enquiryDestination.email}?subject=${encodeURIComponent(
        `Enquiry: ${simulator.name}`,
      )}`
    : simulator.enquiryDestination.url;

  return (
    <>
      <section className="detail-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link to="/simulators">Simulators</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">{simulator.name}</span>
          </nav>

          <div className="detail-hero__grid">
            <Suspense
              fallback={
                <div className="viewer-shell" aria-busy="true">
                  <div className="viewer-fallback">
                    <span className="viewer-loading__label">
                      Loading interactive 3D viewer…
                    </span>
                  </div>
                </div>
              }
            >
              <SimulatorViewer3D simulator={simulator} />
            </Suspense>

            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                <span className="pill pill--category">{simulator.category}</span>
                {simulator.isPlaceholderContent && (
                  <span className="pill pill--draft">Draft Placeholder Content</span>
                )}
              </div>

              <h1 className="detail-title">{simulator.name}</h1>
              <p className="detail-lead">{simulator.shortDescription}</p>

              {simulator.isPlaceholderContent && (
                <div className="notice-banner" style={{ marginBottom: '1.25rem' }}>
                  <Info
                    size={17}
                    aria-hidden="true"
                    style={{ flexShrink: 0, marginTop: '0.15rem' }}
                  />
                  <div>
                    This page contains structured placeholder copy. Technical
                    specifications, photos, and final <code>.glb</code> models
                    will replace draft text once supplied by Sun Info Media.
                  </div>
                </div>
              )}

              <div className="detail-cta-row">
                {enquiryHref ? (
                  <a
                    href={enquiryHref}
                    target={enquiryHref.startsWith('http') ? '_blank' : undefined}
                    rel={
                      enquiryHref.startsWith('http')
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    className="btn btn--primary"
                  >
                    {simulator.enquiryDestination.email ? (
                      <Mail size={16} aria-hidden="true" />
                    ) : (
                      <ExternalLink size={16} aria-hidden="true" />
                    )}
                    {simulator.enquiryLabel}
                  </a>
                ) : (
                  <Link to="/contact" className="btn btn--primary">
                    {simulator.enquiryLabel}
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                )}

                <Link to="/simulators" className="btn btn--secondary">
                  <ArrowLeft size={16} aria-hidden="true" />
                  All Simulators
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container detail-sections">
          <div>
            <div className="content-block">
              <h2 className="content-block__title">Overview</h2>
              <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                {simulator.fullDescription}
              </p>
            </div>

            {simulator.keyFeatures.length > 0 && (
              <div className="content-block">
                <h2 className="content-block__title">Key Features</h2>
                <ul className="check-list">
                  {simulator.keyFeatures.map((feature, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={17} aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {simulator.applications.length > 0 && (
              <div className="content-block">
                <h2 className="content-block__title">Applications &amp; Use Cases</h2>
                <ul className="check-list">
                  {simulator.applications.map((item, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={17} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {(simulator.galleryImages.length > 0 || simulator.videoUrl) && (
              <div className="content-block">
                <h2 className="content-block__title">Media Gallery</h2>
                {simulator.videoUrl && (
                  <div style={{ marginBottom: simulator.galleryImages.length > 0 ? '1rem' : 0 }}>
                    <iframe
                      className="video-embed"
                      src={simulator.videoUrl}
                      title={`${simulator.name} video preview`}
                      loading="lazy"
                      allowFullScreen
                    />
                  </div>
                )}
                {simulator.galleryImages.length > 0 && (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                      gap: '0.85rem',
                    }}
                  >
                    {simulator.galleryImages.map((img) => (
                      <figure key={img.src} style={{ margin: 0 }}>
                        <img
                          src={img.src}
                          alt={img.alt}
                          loading="lazy"
                          style={{
                            width: '100%',
                            aspectRatio: '16/10',
                            objectFit: 'cover',
                            borderRadius: 'var(--radius-sm)',
                          }}
                        />
                        {img.caption && (
                          <figcaption
                            style={{
                              fontSize: '0.82rem',
                              color: 'var(--text-muted)',
                              marginTop: '0.35rem',
                            }}
                          >
                            {img.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <aside>
            {simulator.specifications.length > 0 && (
              <div className="content-block">
                <h2 className="content-block__title">Specifications</h2>
                <table className="spec-table">
                  <tbody>
                    {simulator.specifications.map((spec) => (
                      <tr key={spec.label}>
                        <th scope="row">{spec.label}</th>
                        <td>
                          {spec.value}
                          {spec.isPlaceholder && (
                            <span
                              style={{
                                display: 'inline-block',
                                marginLeft: '0.4rem',
                                fontSize: '0.72rem',
                                color: 'var(--brand-primary)',
                                fontWeight: 600,
                              }}
                            >
                              [Placeholder]
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {simulator.audience.length > 0 && (
              <div className="content-block">
                <h2 className="content-block__title">Typical Audience</h2>
                <div className="tag-row">
                  {simulator.audience.map((group) => (
                    <span key={group} className="pill pill--neutral">
                      {group}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {simulator.tags.length > 0 && (
              <div className="content-block">
                <h2 className="content-block__title">Keywords</h2>
                <div className="tag-row">
                  {simulator.tags.map((tag) => (
                    <Link
                      key={tag}
                      to={`/simulators?q=${encodeURIComponent(tag)}`}
                      className="pill pill--neutral"
                    >
                      #{tag}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>

      <section className="section section--subtle">
        <div className="container">
          <div className="section__header">
            <div>
              <h2 className="section__title">Explore Other Categories</h2>
            </div>
            <Link to="/simulators" className="btn btn--secondary btn--sm">
              View All 7 Categories
            </Link>
          </div>
          <div className="sim-grid">
            {related.map((item) => (
              <SimulatorCard key={item.id} simulator={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
