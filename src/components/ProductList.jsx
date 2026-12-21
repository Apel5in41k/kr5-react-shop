import { Alert, Grid } from "@mui/material";
import ProductCard from "./ProductCard.jsx";

export default function ProductList({ products, onAdd }) {
  if (!products.length)
    return <Alert severity="info">Товары не найдены.</Alert>;
  return (
    <Grid container spacing={3}>
      {products.map((product) => (
        <Grid key={product.id} size={{ xs: 12, sm: 6, md: 4 }}>
          <ProductCard product={product} onAdd={onAdd} />
        </Grid>
      ))}
    </Grid>
  );
}
