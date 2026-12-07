import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import CatalogPage from './pages/CatalogPage';
import ProductPage from './pages/ProductPage';
import OrderPage from './pages/OrderPage';
import CartPage from './pages/CartPage';

const cartKey = 'kr5-cart';

function readCart() {
  try {
    const items = JSON.parse(localStorage.getItem(cartKey));
    return Array.isArray(items) ? items.filter(item =>
      Number.isInteger(item?.id) && typeof item.title === 'string' &&
      Number.isFinite(item.price) && Number.isInteger(item.quantity) && item.quantity > 0
    ) : [];
  } catch {
    return [];
  }
}

function HomePage() {
  return (
    <section className="hero">
      <h1>Учебный магазин</h1>
      <p>Товары из предыдущих контрольных работ. Найдите товар, добавьте его в корзину и оформите заявку.</p>
      <Link className="button" to="/catalog">Открыть каталог</Link>
    </section>
  );
}

function NotFoundPage() {
  return <><h1>404 — страница не найдена</h1><Link to="/">На главную</Link></>;
}

export default function App() {
  const [items, setItems] = useState(readCart);
  const [notice, setNotice] = useState('');
  const location = useLocation();

  useEffect(() => {
    try { localStorage.setItem(cartKey, JSON.stringify(items)); } catch {}
  }, [items]);

  function changeQuantity(id, amount) {
    setItems(previous => previous.map(item =>
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + amount) } : item
    ));
  }

  function add(product) {
    const { id, title, price } = product;
    setItems(previous => previous.some(item => item.id === id)
      ? previous.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item)
      : [...previous, { id, title, price, quantity: 1 }]
    );
    setNotice('Добавлено в корзину: ' + title);
  }

  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  return (
    <>
      <header className="header">
        <nav className="wrap" aria-label="Основное меню">
          <NavLink end to="/">Главная</NavLink>
          <NavLink to="/catalog">Каталог</NavLink>
          <NavLink to="/order">Заявка</NavLink>
          <NavLink to="/cart">Корзина ({count})</NavLink>
        </nav>
      </header>
      <main className="wrap">
        <p className="visually-hidden" role="status">{notice}</p>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage onAdd={add} />} />
          <Route path="/catalog/:productId" element={<ProductPage onAdd={add} />} />
          <Route path="/order" element={<OrderPage key={location.search} />} />
          <Route path="/cart" element={<CartPage items={items} changeQuantity={changeQuantity}
            remove={id => setItems(previous => previous.filter(item => item.id !== id))} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  );
}
