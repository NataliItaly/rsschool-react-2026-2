/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole Mini-shop here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */

import CardsList from './components/CardsList/CardsList';
import useProducts from './hooks/useProducts';

export function App() {
  const { products, isLoading, error } = useProducts();

  if (isLoading) {
    return <p>Loading products...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <main>
      <h1>Fake Store</h1>
      <CardsList products={products} />
    </main>
  );
}
