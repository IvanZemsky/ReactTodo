import { useState } from "react";
import type { Todo } from "./types";

export function useFilterTodos(todos: Todo[]) {
  const [type, setType] = useState<number>(0);

  const handleTypeChange = (_: React.SyntheticEvent, newValue: number) => {
    setType(newValue);
  };

  const getFiltered = () => {
    switch (type) {
      case 1:
        return todos.filter((todo) => !todo.completed);
      case 2:
        return todos.filter((todo) => todo.completed);
      default:
        return todos;
    }
  };

  return { type, handleTypeChange, getFiltered };
}
