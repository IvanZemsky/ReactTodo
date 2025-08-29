import { Checkbox, ListItem, ListItemText } from "@mui/material";
import type { Todo } from "../model/types";

type Props = {
  data: Todo;
  onToggleTodo: (
    event: React.ChangeEvent<HTMLInputElement>,
    checked: boolean
  ) => void;
};

export function TodoItem({ data, onToggleTodo }: Props) {
  return (
    <ListItem key={data.id} divider>
      <Checkbox edge="start" checked={data.completed} onChange={onToggleTodo} />

      <ListItemText
        primary={data.text}
        sx={{
          textDecoration: data.completed ? "line-through" : "none",
          color: data.completed ? "text.secondary" : "text.primary",
        }}
      />
    </ListItem>
  );
}
