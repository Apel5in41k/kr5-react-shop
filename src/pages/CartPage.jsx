import { Alert, Container, Typography } from "@mui/material";
export default function CartPage({ cartCount }) {
  return (
    <Container sx={{ py: 6 }}>
      <Typography variant="h2" component="h1" sx={{ mb: 2 }}>
        Корзина
      </Typography>
      <Alert severity="info">Добавлено товаров: {cartCount}</Alert>
    </Container>
  );
}
