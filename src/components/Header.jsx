import {
  AppBar,
  Badge,
  Box,
  Button,
  Container,
  Toolbar,
  Typography,
} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { Link as RouterLink } from "react-router-dom";

export default function Header({ cartCount }) {
  return (
    <AppBar position="sticky">
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 1 }}>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            React Shop
          </Typography>
          <Button color="inherit" component={RouterLink} to="/">
            Главная
          </Button>
          <Button color="inherit" component={RouterLink} to="/catalog">
            Каталог
          </Button>
          <Button color="inherit" component={RouterLink} to="/order">
            Заказ
          </Button>
          <Button
            color="inherit"
            component={RouterLink}
            to="/cart"
            aria-label={`Корзина: ${cartCount}`}
          >
            <Badge badgeContent={cartCount} color="secondary">
              <ShoppingCartIcon />
            </Badge>
          </Button>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
