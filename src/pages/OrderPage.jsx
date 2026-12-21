import { useEffect, useState } from "react";
import {
  Alert,
  Button,
  Container,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import FormField from "../components/FormField.jsx";
import { validateOrder } from "../utils/validation.js";

const emptyForm = { name: "", email: "", phone: "" };
export default function OrderPage() {
  const [values, setValues] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("orderDraft")) || emptyForm;
    } catch {
      return emptyForm;
    }
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  useEffect(() => {
    localStorage.setItem("orderDraft", JSON.stringify(values));
  }, [values]);
  function handleChange(event) {
    setValues((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }
  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateOrder(values);
    setErrors(nextErrors);
    setSent(!Object.keys(nextErrors).length);
    if (!Object.keys(nextErrors).length) {
      setValues(emptyForm);
      localStorage.removeItem("orderDraft");
    }
  }
  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <Paper component="form" onSubmit={handleSubmit} sx={{ p: 3 }} noValidate>
        <Stack spacing={2}>
          <Typography variant="h2" component="h1">
            Оформление заказа
          </Typography>
          <FormField
            label="Имя"
            name="name"
            value={values.name}
            error={errors.name}
            onChange={handleChange}
          />
          <FormField
            label="E-mail"
            name="email"
            type="email"
            value={values.email}
            error={errors.email}
            onChange={handleChange}
          />
          <FormField
            label="Телефон"
            name="phone"
            type="tel"
            value={values.phone}
            error={errors.phone}
            onChange={handleChange}
          />
          <Button type="submit" variant="contained">
            Отправить
          </Button>
          {sent && <Alert severity="success">Заказ принят.</Alert>}
        </Stack>
      </Paper>
    </Container>
  );
}
