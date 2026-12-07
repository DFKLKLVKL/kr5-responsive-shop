export default function CatalogControls({ filters, onChange, categories }) {
  const { query, category, sort } = filters;
  return (
    <div className="controls">
      <label>Поиск по названию
        <input type="search" value={query} onChange={event => onChange({ ...filters, query: event.target.value })} />
      </label>
      <label>Категория
        <select value={category} onChange={event => onChange({ ...filters, category: event.target.value })}>
          <option value="">Все категории</option>
          {categories.map(category => <option key={category}>{category}</option>)}
        </select>
      </label>
      <label>Сортировка
        <select value={sort} onChange={event => onChange({ ...filters, sort: event.target.value })}>
          <option value="">По умолчанию</option>
          <option value="price">По цене, сначала дешевле</option>
          <option value="title">По названию</option>
        </select>
      </label>
    </div>
  );
}
