import { Button, Container, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
export default function NotFoundPage() {
  return (
    <Container sx={{ py: 8, textAlign: "center" }}>
      <Typography variant="h2" component="h1">
        Страница не найдена
      </Typography>
      <Button component={RouterLink} to="/">
        На главную
      </Button>
    </Container>
  );
}
