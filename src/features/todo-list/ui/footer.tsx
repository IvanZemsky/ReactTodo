import { Stack, Typography } from "@mui/material";

type Props = {
  remainingTodos: number;
  clearCompletedBtn: React.ReactNode;
};

export function TodoListFooter({ remainingTodos, clearCompletedBtn }: Props) {
  return (
    <Stack spacing={2} direction="row" alignItems="center">
      <Typography variant="body2">Осталось задач: {remainingTodos}</Typography>
      {clearCompletedBtn}
    </Stack>
  );
}
