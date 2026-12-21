import {
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  Stack,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export default function ProductCard({ product, onAdd }) {
  return (
    <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Stack spacing={1}>
          <Chip
            label={product.category}
            size="small"
            sx={{ alignSelf: "flex-start" }}
          />
          <Typography variant="h6" component="h2">
            {product.title}
          </Typography>
          <Typography color="text.secondary">{product.description}</Typography>
          <Typography variant="h6">
            {product.price.toLocaleString("ru-RU")} ₽
          </Typography>
        </Stack>
      </CardContent>
      <CardActions>
        <Button component={RouterLink} to={`/products/${product.id}`}>
          Подробнее
        </Button>
        <Button
          variant="contained"
          onClick={() => onAdd(product)}
          disabled={!product.isAvailable}
        >
          Добавить
        </Button>
      </CardActions>
    </Card>
  );
}
