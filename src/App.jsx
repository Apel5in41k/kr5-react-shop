import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Header from "./components/Header.jsx";
import HomePage from "./pages/HomePage.jsx";
import CatalogPage from "./pages/CatalogPage.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import OrderPage from "./pages/OrderPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

export default function App() {
  const [cartCount, setCartCount] = useState(() =>
    Number(localStorage.getItem("cartCount") || 0),
  );
  useEffect(() => {
    localStorage.setItem("cartCount", String(cartCount));
  }, [cartCount]);
  return (
    <>
      <Header cartCount={cartCount} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/catalog"
          element={
            <CatalogPage onAdd={() => setCartCount((count) => count + 1)} />
          }
        />
        <Route path="/products/:id" element={<ProductPage />} />
        <Route path="/order" element={<OrderPage />} />
        <Route path="/cart" element={<CartPage cartCount={cartCount} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}
