import { List, Typography } from "@mui/material";
import type { Todo } from "../model/types";

type Props = {
  items: Todo[];
  renderItem: (item: Todo) => React.ReactNode;
};

export function TodoItems({ items, renderItem }: Props) {
  if (items.length === 0) {
    return (
      <Typography variant="body2" align="center" sx={{ padding: 2 }}>
        Список дел пуст
      </Typography>
    );
  }

  return <List>{items.map((item) => renderItem(item))}</List>;
}
