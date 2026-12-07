import { Link, useParams } from 'react-router-dom';
import { useProducts } from '../api/useProducts';
import { formatPrice, ProductImage } from '../components/ProductCard';
import RequestStatus from '../components/RequestStatus';

export default function ProductPage({ onAdd }) {
  const { productId } = useParams();
  const request = useProducts(productId);
  const product = request.data;
  return (
    <>
      <Link to="/catalog">← Назад в каталог</Link>
      {request.loading || request.error ? <>
        <h1>Страница товара</h1>
        <RequestStatus {...request} />
      </> : product ? (
        <article className="detail">
          <ProductImage product={product} />
          <div>
            <h1>{product.title}</h1>
            <p>{product.description}</p>
            <p>Категория: {product.category}</p>
            <p>Рейтинг: {product.rating} из 5</p>
            <p>{product.isAvailable ? 'В наличии' : 'Нет в наличии'}</p>
            <strong>{formatPrice(product.price)}</strong>
            <div className="actions">
              <button disabled={!product.isAvailable} onClick={() => onAdd(product)}>В корзину</button>
              {product.isAvailable && <Link to={'/order?product=' + product.id}>Оставить заявку</Link>}
            </div>
          </div>
        </article>
      ) : <h1>Товар не найден</h1>}
    </>
  );
}
