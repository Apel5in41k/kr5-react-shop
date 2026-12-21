import { TextField } from "@mui/material";

export default function FormField({
  label,
  name,
  value,
  error,
  onChange,
  type = "text",
}) {
  return (
    <TextField
      fullWidth
      required
      label={label}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      error={Boolean(error)}
      helperText={error || " "}
    />
  );
}
