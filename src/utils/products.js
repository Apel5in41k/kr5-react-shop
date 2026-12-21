export function getVisibleProducts(products, query, category, sort) {
  const normalized = query.trim().toLowerCase();
  let result = products.filter((product) =>
    product.title.toLowerCase().includes(normalized),
  );
  if (category !== "all")
    result = result.filter((product) => product.category === category);
  if (sort === "price-asc") result.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") result.sort((a, b) => b.price - a.price);
  if (sort === "title")
    result.sort((a, b) => a.title.localeCompare(b.title, "ru"));
  return result;
}
