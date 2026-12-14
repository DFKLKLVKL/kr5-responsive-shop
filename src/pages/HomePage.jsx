import { Link } from 'react-router-dom';
import { useProducts } from '../api/useProducts';
import ProductCard from '../components/ProductCard';
import RequestStatus from '../components/RequestStatus';

const featuredIds = [1, 2, 6];

export default function HomePage({ onAdd }) {
  const request = useProducts();
  const featured = request.data?.filter(product => featuredIds.includes(product.id)) ?? [];

  return (
    <>
      <section className="hero">
        <h1>ХВЫФВЬАЬЫЛДВЖСДЛВЬМЫД SHOP</h1>
        <p>Учебный магазин с товарами из предыдущих контрольных работ.</p>
        <Link className="button" to="/catalog">Перейти к товарам</Link>
      </section>

      <section className="home-section">
        <h2>Преимущества магазина</h2>
        <ul className="home-advantages">
          <li>Поиск по названию, фильтры и сортировка</li>
          <li>Корзина сохраняется после перезагрузки</li>
          <li>Форма заявки подсказывает, какие поля нужно исправить</li>
        </ul>
      </section>

      <section className="home-section">
        <div className="home-section-heading">
          <h2>Популярные товары</h2>
          <Link to="/catalog">Весь каталог →</Link>
        </div>
        <RequestStatus {...request} />
        {request.data && (featured.length ? (
          <div className="grid">
            {featured.map(product => (
              <ProductCard key={product.id} product={product} onAdd={onAdd} heading="h3" />
            ))}
          </div>
        ) : <p>Популярные товары пока не найдены.</p>)}
      </section>

      <section className="home-section">
        <h2>Часто задаваемые вопросы</h2>
        <details>
          <summary>Как оформить заявку?</summary>
          <p>Откройте товар или перейдите в раздел «Заявка», затем заполните форму.</p>
        </details>
        <details>
          <summary>Заявка будет отправлена?</summary>
          <p>Это учебный магазин. После проверки полей сайт показывает сообщение о подготовке заявки.</p>
        </details>
      </section>
    </>
  );
}
