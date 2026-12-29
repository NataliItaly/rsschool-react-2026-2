import CardsList from '../../components/CardsList/CardsList';
import useProducts from '../../hooks/useProducts';

export default function ProductsPage() {
  const { products, isLoading, error } = useProducts();

  if (isLoading) {
    return <p>Loading products...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <main>
      <CardsList products={products} />
    </main>
  );
}
