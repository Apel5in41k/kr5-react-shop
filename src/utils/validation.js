export function validateOrder(values) {
  const errors = {};
  if (values.name.trim().length < 2)
    errors.name = "Введите имя не короче двух символов";
  if (!/^\S+@\S+\.\S+$/.test(values.email))
    errors.email = "Введите корректный e-mail";
  if (values.phone.replace(/\D/g, "").length < 7)
    errors.phone = "Введите корректный телефон";
  return errors;
}
