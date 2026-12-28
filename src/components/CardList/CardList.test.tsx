import { render, screen } from '@testing-library/react';
import CardList from './CardList';
import { MemoryRouter } from 'react-router-dom';
import userEvent from '@testing-library/user-event';

const mockNavigate = vi.fn();

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe('CardList component', () => {
  const mockItems = [
    {
      id: 1,
      name: 'Rick Sanchez',
      image: 'https://example.com/rick.png',
      gender: 'Male',
      species: 'Human',
    },
  ];
  it('renders list of cards', () => {
    render(
      <MemoryRouter>
        <CardList items={mockItems} />
      </MemoryRouter>,
    );

    expect(screen.getByText(/Rick Sanchez/iu)).toBeInTheDocument();
  });
  it('renders empty list without crashing', () => {
    render(
      <MemoryRouter>
        <CardList items={[]} />
      </MemoryRouter>,
    );

    expect(screen.queryByText(/Rick Sanchez/iu)).not.toBeInTheDocument();
  });
  it('renders multiple cards', () => {
    const items = [
      { id: 1, name: 'Rick', image: '', gender: 'Male', species: 'Human' },
      { id: 2, name: 'Morty', image: '', gender: 'Male', species: 'Human' },
    ];

    render(
      <MemoryRouter>
        <CardList items={items} />
      </MemoryRouter>,
    );

    expect(screen.getByText(/Rick/iu)).toBeInTheDocument();
    expect(screen.getByText(/Morty/iu)).toBeInTheDocument();
  });
  it('navigates with details search param when card is clicked', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/?page=2&search=Rick']}>
        <CardList items={mockItems} />
      </MemoryRouter>,
    );

    await user.click(screen.getByText(/Rick Sanchez/iu));

    expect(mockNavigate).toHaveBeenCalledWith({
      pathname: '/character/1',
      search: 'page=2&search=Rick',
    });
  });
});
