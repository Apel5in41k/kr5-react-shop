import { Box, Button, Container, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export default function HomePage() {
  return (
    <Box
      sx={{
        py: { xs: 8, md: 14 },
        color: "white",
        background: "linear-gradient(135deg, #19327d, #4a67c7)",
      }}
    >
      <Container maxWidth="lg">
        <Typography
          component="h1"
          variant="h1"
          sx={{ fontSize: { xs: "2.5rem", md: "4.5rem" }, maxWidth: 800 }}
        >
          Одежда для города и отдыха
        </Typography>
        <Typography sx={{ my: 3, maxWidth: 620, fontSize: "1.2rem" }}>
          Учебный React-магазин с каталогом, формой и API-слоем.
        </Typography>
        <Button
          variant="contained"
          color="secondary"
          size="large"
          component={RouterLink}
          to="/catalog"
        >
          Открыть каталог
        </Button>
      </Container>
    </Box>
  );
}
