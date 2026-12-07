export default function RequestStatus({ loading, error, retry }) {
  if (loading) return <p role="status">Загружаем товары…</p>;
  if (error) return (
    <div role="alert">
      <p>Не удалось загрузить товары.</p>
      <button onClick={retry}>Повторить загрузку</button>
    </div>
  );
  return null;
}
