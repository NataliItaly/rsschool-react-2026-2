import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { createBrowserRouter } from 'react-router-dom';

import { App } from '../App';
import Main from '../components/Main/Main';
import About from '../pages/About/About';
import NotFound from '../pages/NotFound/NotFound';
import ItemDetails from '../pages/ItemDetails/ItemDetails';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        element: <Main />,
        children: [
          {
            path: 'character/:id',
            element: <ItemDetails />,
          },
        ],
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
]);

function renderWithRouter(initialEntry: string) {
  const testRouter = createMemoryRouter(
    [
      {
        path: '/',
        element: <App />,
        children: [
          {
            path: 'about',
            element: <About />,
          },
          {
            path: '*',
            element: <NotFound />,
          },
        ],
      },
    ],
    {
      initialEntries: [initialEntry],
    },
  );

  return render(<RouterProvider router={testRouter} />);
}

describe('App routing', () => {
  it('renders About page', () => {
    renderWithRouter('/about');

    expect(screen.getByRole('heading', { name: /about/iu })).toBeInTheDocument();
  });

  it('renders NotFound for unknown routes', () => {
    renderWithRouter('/unknown-route');

    expect(screen.getByText(/not found/iu)).toBeInTheDocument();
  });
});
