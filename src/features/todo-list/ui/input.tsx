import { TextField, Button, Stack } from "@mui/material";

type Props = {
  inputValue: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  addTodo: () => void;
};

export function TodoInput({ inputValue, onChange, addTodo }: Props) {
  return (
    <Stack spacing={2} direction="row">
      <TextField
        fullWidth
        variant="outlined"
        placeholder="Добавить новую задачу..."
        value={inputValue}
        onChange={onChange}
      />
      <Button variant="contained" onClick={addTodo}>
        Добавить
      </Button>
    </Stack>
  );
}
