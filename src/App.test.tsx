import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { App } from './App';

vi.mock('./components/Header/Header', () => ({
  default: () => <header>Application Header</header>,
}));

describe('App', () => {
  it('renders Header', () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );

    expect(screen.getByRole('banner', { name: '' })).toBeInTheDocument();
  });

  it('renders child route through Outlet', () => {
    render(
      <MemoryRouter initialEntries={['/characters']}>
        <Routes>
          <Route path="/" element={<App />}>
            <Route path="characters" element={<h1>Character Catalog</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: 'Character Catalog' })).toBeInTheDocument();
  });
});
