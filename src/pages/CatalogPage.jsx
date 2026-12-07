import { useState } from 'react';
import { useProducts } from '../api/useProducts';
import CatalogControls from '../components/CatalogControls';
import ProductCard from '../components/ProductCard';
import RequestStatus from '../components/RequestStatus';

const initialFilters = { query: '', category: '', sort: '' };

export default function CatalogPage({ onAdd }) {
  const [filters, setFilters] = useState(initialFilters);
  const request = useProducts();
  const products = request.data ?? [];
  const categories = [...new Set(products.map(product => product.category))];
  const query = filters.query.trim().toLowerCase();
  const visible = products.filter(product =>
    product.title.toLowerCase().includes(query) &&
    (!filters.category || product.category === filters.category)
  );
  if (filters.sort === 'price') visible.sort((a, b) => a.price - b.price);
  if (filters.sort === 'title') visible.sort((a, b) => a.title.localeCompare(b.title, 'ru'));

  return (
    <>
      <h1>Каталог</h1>
      <RequestStatus {...request} />
      {request.data && <>
        <CatalogControls filters={filters} onChange={setFilters} categories={categories} />
        <p role="status">Найдено товаров: {visible.length}</p>
        {visible.length ? (
          <div className="grid">
            {visible.map(product => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}
          </div>
        ) : (
          <div>
            <p>Товары не найдены.</p>
            <button onClick={() => setFilters(initialFilters)}>Сбросить фильтры</button>
          </div>
        )}
      </>}
    </>
  );
}
