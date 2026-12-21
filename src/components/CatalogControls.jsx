import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
} from "@mui/material";

export default function CatalogControls({
  query,
  category,
  sort,
  onQueryChange,
  onCategoryChange,
  onSortChange,
}) {
  return (
    <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 3 }}>
      <TextField
        fullWidth
        label="Поиск"
        type="search"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
      />
      <FormControl fullWidth>
        <InputLabel id="category-label">Категория</InputLabel>
        <Select
          labelId="category-label"
          label="Категория"
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <MenuItem value="all">Все</MenuItem>
          <MenuItem value="Одежда">Одежда</MenuItem>
        </Select>
      </FormControl>
      <FormControl fullWidth>
        <InputLabel id="sort-label">Сортировка</InputLabel>
        <Select
          labelId="sort-label"
          label="Сортировка"
          value={sort}
          onChange={(event) => onSortChange(event.target.value)}
        >
          <MenuItem value="default">По умолчанию</MenuItem>
          <MenuItem value="price-asc">Сначала дешевле</MenuItem>
          <MenuItem value="price-desc">Сначала дороже</MenuItem>
          <MenuItem value="title">По названию</MenuItem>
        </Select>
      </FormControl>
    </Stack>
  );
}
