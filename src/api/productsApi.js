export async function getProducts(signal) {
  const response = await fetch(import.meta.env.BASE_URL + 'products.json', { signal });
  if (!response.ok) throw new Error('Не удалось загрузить товары.');
  const products = await response.json();
  if (!Array.isArray(products)) throw new Error('Некорректный ответ API.');
  return products;
}

export async function getProductById(productId, signal) {
  const products = await getProducts(signal);
  return products.find(product => String(product.id) === productId) ?? null;
}
