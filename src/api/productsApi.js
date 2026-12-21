async function requestJson(url, options = {}) {
  const response = await fetch(url, options);
  if (!response.ok) throw new Error(`Ошибка загрузки: ${response.status}`);
  return response.json();
}

export function getProducts(signal) {
  return requestJson(`${import.meta.env.BASE_URL}products.json`, { signal });
}

export async function getProductById(id, signal) {
  const products = await getProducts(signal);
  return products.find((product) => product.id === Number(id)) ?? null;
}
