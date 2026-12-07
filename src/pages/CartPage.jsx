import { Link } from 'react-router-dom';
import { formatPrice } from '../components/ProductCard';

export default function CartPage({ items, changeQuantity, remove }) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return (
    <>
      <h1>Корзина</h1>
      {items.length === 0 ? <p>Корзина пуста.</p> : <>
        <ul className="cart">
          {items.map(item => (
            <li key={item.id}>
              <Link to={'/catalog/' + item.id}>{item.title}</Link>
              <span>{formatPrice(item.price)} × {item.quantity}</span>
              <div className="actions">
                <button aria-label={'Уменьшить количество: ' + item.title}
                  disabled={item.quantity === 1} onClick={() => changeQuantity(item.id, -1)}>−</button>
                <button aria-label={'Увеличить количество: ' + item.title}
                  onClick={() => changeQuantity(item.id, 1)}>+</button>
                <button onClick={() => remove(item.id)}>Удалить</button>
              </div>
            </li>
          ))}
        </ul>
        <p role="status"><strong>Итого: {formatPrice(total)}</strong></p>
        <Link className="button" to="/order?topic=cart">Оставить заявку на корзину</Link>
      </>}
      <p><Link to="/catalog">Перейти в каталог</Link></p>
    </>
  );
}
