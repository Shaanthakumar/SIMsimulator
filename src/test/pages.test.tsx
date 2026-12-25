import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { CataloguePage } from '../pages/CataloguePage';
import { SimulatorDetailPage } from '../pages/SimulatorDetailPage';

describe('Catalogue filtering and search', () => {
  it('renders all 7 categories and filters by Ship and Ocean separately', () => {
    render(
      <MemoryRouter initialEntries={['/simulators']}>
        <Routes>
          <Route path="/simulators" element={<CataloguePage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText('Showing 7 of 7')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Ship' }));
    expect(screen.getByText('Showing 1 of 7')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Ship Simulator' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Ocean Simulator' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Ocean' }));
    expect(screen.getByText('Showing 1 of 7')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Ocean Simulator' })).toBeInTheDocument();
  });

  it('shows empty state when search has no matches and resets cleanly', () => {
    render(
      <MemoryRouter initialEntries={['/simulators']}>
        <Routes>
          <Route path="/simulators" element={<CataloguePage />} />
        </Routes>
      </MemoryRouter>,
    );

    const searchInput = screen.getByRole('searchbox', { name: /search simulators/i });
    fireEvent.change(searchInput, { target: { value: 'zzzz-no-such-sim' } });
    expect(screen.getByText(/no matching simulators found/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /reset filters/i }));
    expect(screen.getByText('Showing 7 of 7')).toBeInTheDocument();
  });
});

describe('SimulatorDetailPage', () => {
  it('renders placeholder transparency notice and viewer fallback without crashing', async () => {
    render(
      <MemoryRouter initialEntries={['/simulators/flight-simulator']}>
        <Routes>
          <Route path="/simulators/:slug" element={<SimulatorDetailPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { level: 1, name: 'Flight Simulator' })).toBeInTheDocument();
    expect(screen.getAllByText(/placeholder/i).length).toBeGreaterThan(0);
    expect(
      await screen.findByText(/interactive 3d unavailable/i, {}, { timeout: 10000 }),
    ).toBeInTheDocument();
  }, 15000);

  it('renders 404 view for unknown simulator slug', () => {
    render(
      <MemoryRouter initialEntries={['/simulators/unknown-model']}>
        <Routes>
          <Route path="/simulators/:slug" element={<SimulatorDetailPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: /page not found/i })).toBeInTheDocument();
  });
});
