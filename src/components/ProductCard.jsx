import { Link } from 'react-router-dom';

const currency = new Intl.NumberFormat('ru-RU', {
  style: 'currency', currency: 'RUB', maximumFractionDigits: 0
});

export function formatPrice(price) {
  return currency.format(price);
}

export function ProductImage({ product }) {
  return <img src={import.meta.env.BASE_URL + product.image} alt={product.title} />;
}

export default function ProductCard({ product, onAdd, heading: Heading = 'h2' }) {
  return (
    <article className="card">
      <ProductImage product={product} />
      <Heading>{product.title}</Heading>
      <p>{product.description}</p>
      <p className="muted">{product.category} · {product.isAvailable ? 'В наличии' : 'Нет в наличии'}</p>
      <strong>{formatPrice(product.price)}</strong>
      <div className="actions">
        <Link to={'/catalog/' + product.id}>Подробнее</Link>
        <button disabled={!product.isAvailable} onClick={() => onAdd(product)}>В корзину</button>
      </div>
    </article>
  );
}
