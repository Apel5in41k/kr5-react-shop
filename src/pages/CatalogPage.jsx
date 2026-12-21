import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Typography,
} from "@mui/material";
import CatalogControls from "../components/CatalogControls.jsx";
import ProductList from "../components/ProductList.jsx";
import { getProducts } from "../api/productsApi.js";
import { getVisibleProducts } from "../utils/products.js";

export default function CatalogPage({ onAdd }) {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");
  const [status, setStatus] = useState("loading");
  const [reloadKey, setReloadKey] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");
    getProducts(controller.signal)
      .then((data) => {
        setProducts(data);
        setStatus("success");
      })
      .catch((error) => {
        if (error.name !== "AbortError") setStatus("error");
      });
    return () => controller.abort();
  }, [reloadKey]);
  const visible = useMemo(
    () => getVisibleProducts(products, query, category, sort),
    [products, query, category, sort],
  );
  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h2" component="h1" sx={{ mb: 3 }}>
        Каталог
      </Typography>
      <CatalogControls
        query={query}
        category={category}
        sort={sort}
        onQueryChange={setQuery}
        onCategoryChange={setCategory}
        onSortChange={setSort}
      />
      {status === "loading" && (
        <Box sx={{ textAlign: "center", py: 6 }}>
          <CircularProgress aria-label="Загрузка товаров" />
        </Box>
      )}
      {status === "error" && (
        <Alert
          severity="error"
          action={
            <Button onClick={() => setReloadKey((key) => key + 1)}>
              Повторить
            </Button>
          }
        >
          Не удалось загрузить товары.
        </Alert>
      )}
      {status === "success" && <ProductList products={visible} onAdd={onAdd} />}
    </Container>
  );
}
