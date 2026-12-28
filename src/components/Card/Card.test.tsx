import { render, screen } from '@testing-library/react';
import Card from './Card';

describe('Card component', () => {
  const mockItem = {
    id: 1,
    name: 'Rick Sanchez',
    image: 'https://example.com/rick.png',
    gender: 'Male',
    species: 'Human',
  };

  test('renders character name', () => {
    render(<Card item={mockItem} />);

    expect(screen.getByText(/Rick Sanchez/iu)).toBeInTheDocument();
  });

  test('renders character image', () => {
    render(<Card item={mockItem} />);

    const image = screen.getByRole('img');

    expect(image).toHaveAttribute('src', 'https://example.com/rick.png');

    expect(image).toHaveAttribute('alt', 'Rick Sanchez');
  });

  test('does not render image if image is missing', () => {
    const itemWithoutImage = {
      ...mockItem,
      image: '',
    };

    render(<Card item={itemWithoutImage} />);

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  test('renders gender', () => {
    render(<Card item={mockItem} />);

    expect(screen.getByText(/Male/iu)).toBeInTheDocument();
  });

  test('renders male gender in blue color', () => {
    render(<Card item={mockItem} />);

    const gender = screen.getByText('Male');

    expect(gender).toHaveClass('card__gender--male');
  });

  test('renders female gender with correct color', () => {
    const femaleItem = {
      ...mockItem,
      gender: 'Female',
    };

    render(<Card item={femaleItem} />);

    const gender = screen.getByText('Female');

    expect(gender).toHaveClass('card__gender--female');
  });

  test('renders unknown gender with orange color', () => {
    const unknownGenderItem = {
      ...mockItem,
      gender: 'unknown',
    };

    render(<Card item={unknownGenderItem} />);

    const gender = screen.getByText('unknown');

    expect(gender).toHaveClass('card__gender--unknown');
  });

  test('renders species', () => {
    render(<Card item={mockItem} />);

    expect(screen.getByText(/Human/iu)).toBeInTheDocument();
  });

  test('renders Human species with violet color', () => {
    const humanItem = {
      ...mockItem,
      species: 'Human',
    };

    render(<Card item={humanItem} />);

    const species = screen.getByText('Human');

    expect(species).toHaveClass('card__species--human');
  });

  test('renders non-human species with green color', () => {
    const alienItem = {
      ...mockItem,
      species: 'Alien',
    };

    render(<Card item={alienItem} />);

    const species = screen.getByText('Alien');

    expect(species).toHaveClass('card__species--other');
  });
});
