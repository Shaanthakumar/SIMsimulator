import { useMemo } from 'react';
import { Search, SearchX, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { SimulatorCard } from '../components/simulator/SimulatorCard';
import { SIMULATOR_CATEGORIES } from '../data/simulator.schema';
import { getPublishedSimulators } from '../data/simulators';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import type { SimulatorCategory } from '../types/simulator';

export function CataloguePage() {
  useDocumentMeta({
    title: 'Simulator Catalogue | Sun Info Media Simulator Hub',
    description:
      'Search and filter Sun Info Media’s seven simulator categories: Flight, Train, Ship, Car, Space, Truck, and Ocean.',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const activeCategoryParam = searchParams.get('category') ?? 'All';
  const activeCategory: SimulatorCategory | 'All' =
    SIMULATOR_CATEGORIES.includes(activeCategoryParam as SimulatorCategory)
      ? (activeCategoryParam as SimulatorCategory)
      : 'All';

  const allSimulators = useMemo(() => getPublishedSimulators(), []);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return allSimulators.filter((sim) => {
      const matchesCategory =
        activeCategory === 'All' || sim.category === activeCategory;
      if (!matchesCategory) return false;
      if (!normalized) return true;
      const haystack = [
        sim.name,
        sim.category,
        sim.shortDescription,
        ...sim.tags,
        ...sim.audience,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [allSimulators, activeCategory, query]);

  const setCategory = (category: SimulatorCategory | 'All') => {
    const next = new URLSearchParams(searchParams);
    if (category === 'All') {
      next.delete('category');
    } else {
      next.set('category', category);
    }
    setSearchParams(next, { replace: true });
  };

  const setQuery = (value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value) {
      next.delete('q');
    } else {
      next.set('q', value);
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSearchParams({}, { replace: true });
  };

  return (
    <section className="section">
      <div className="container">
        <div className="section__header">
          <div>
            <div className="eyebrow">
              <span className="eyebrow__bar" aria-hidden="true" />
              Portfolio Directory
            </div>
            <h1 className="section__title">Simulator Catalogue</h1>
            <p className="section__subtitle">
              Filter by category or search keywords to explore all seven
              simulator showcase entries. Ship and Ocean are listed separately.
            </p>
          </div>
          <span className="pill pill--neutral">
            Showing {filtered.length} of {allSimulators.length}
          </span>
        </div>

        <div className="catalogue-controls">
          <div className="search-field">
            <label htmlFor="catalogue-search" className="sr-only">
              Search simulators
            </label>
            <Search size={17} className="search-field__icon" aria-hidden="true" />
            <input
              id="catalogue-search"
              type="search"
              className="search-field__input"
              placeholder="Search simulators or tags…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button
                type="button"
                className="search-field__clear"
                onClick={() => setQuery('')}
                aria-label="Clear search"
              >
                <X size={16} aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            className="filter-row"
            role="group"
            aria-label="Filter simulators by category"
          >
            <button
              type="button"
              className={`filter-chip ${
                activeCategory === 'All' ? 'filter-chip--active' : ''
              }`}
              onClick={() => setCategory('All')}
              aria-pressed={activeCategory === 'All'}
            >
              All ({allSimulators.length})
            </button>
            {SIMULATOR_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-chip ${
                  activeCategory === category ? 'filter-chip--active' : ''
                }`}
                onClick={() => setCategory(category)}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="sim-grid">
            {filtered.map((simulator) => (
              <SimulatorCard key={simulator.id} simulator={simulator} />
            ))}
          </div>
        ) : (
          <div className="empty-state" role="status">
            <SearchX size={36} aria-hidden="true" style={{ margin: '0 auto', color: '#667085' }} />
            <h2 className="empty-state__title">No matching simulators found</h2>
            <p className="empty-state__text">
              Try adjusting your search query or switching back to all
              categories.
            </p>
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={resetFilters}
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
