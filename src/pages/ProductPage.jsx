import { useEffect, useState } from "react";
import {
  Alert,
  Button,
  CircularProgress,
  Container,
  Stack,
  Typography,
} from "@mui/material";
import { Link as RouterLink, useParams } from "react-router-dom";
import { getProductById } from "../api/productsApi.js";

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState("loading");
  useEffect(() => {
    const controller = new AbortController();
    getProductById(id, controller.signal)
      .then((data) => {
        setProduct(data);
        setStatus(data ? "success" : "missing");
      })
      .catch((error) => {
        if (error.name !== "AbortError") setStatus("error");
      });
    return () => controller.abort();
  }, [id]);
  if (status === "loading")
    return (
      <Container sx={{ py: 6 }}>
        <CircularProgress />
      </Container>
    );
  if (status === "error")
    return (
      <Container sx={{ py: 6 }}>
        <Alert severity="error">Ошибка загрузки товара.</Alert>
      </Container>
    );
  if (status === "missing")
    return (
      <Container sx={{ py: 6 }}>
        <Alert severity="warning">Товар не найден.</Alert>
      </Container>
    );
  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <Stack spacing={2}>
        <Typography variant="h2" component="h1">
          {product.title}
        </Typography>
        <Typography>{product.description}</Typography>
        <Typography variant="h5">
          {product.price.toLocaleString("ru-RU")} ₽
        </Typography>
        <Button component={RouterLink} to="/catalog">
          Назад в каталог
        </Button>
      </Stack>
    </Container>
  );
}
