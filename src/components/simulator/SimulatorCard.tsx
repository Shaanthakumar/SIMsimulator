import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { SimulatorRecord } from '../../types/simulator';
import { CategoryIcon } from './CategoryIcon';

interface SimulatorCardProps {
  simulator: SimulatorRecord;
}

export function SimulatorCard({ simulator }: SimulatorCardProps) {
  return (
    <article className="sim-card">
      <Link
        to={`/simulators/${simulator.slug}`}
        className="sim-card__visual"
        aria-label={`View ${simulator.name} details`}
      >
        {simulator.posterImage || simulator.heroImage ? (
          <img
            src={simulator.posterImage ?? simulator.heroImage}
            alt={`${simulator.name} preview`}
            loading="lazy"
          />
        ) : (
          <div className="sim-card__glyph">
            <CategoryIcon category={simulator.category} size={32} />
          </div>
        )}
        <div className="sim-card__badges">
          <span className="pill pill--category">{simulator.category}</span>
          {simulator.isPlaceholderContent && (
            <span className="pill pill--draft">Draft Placeholder</span>
          )}
        </div>
      </Link>

      <div className="sim-card__body">
        <h3 className="sim-card__title">
          <Link to={`/simulators/${simulator.slug}`}>{simulator.name}</Link>
        </h3>
        <p className="sim-card__desc">{simulator.shortDescription}</p>
        <Link to={`/simulators/${simulator.slug}`} className="sim-card__footer">
          <span>Explore 3D Showcase</span>
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
