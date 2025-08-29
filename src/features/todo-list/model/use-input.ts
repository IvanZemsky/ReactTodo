import { useState } from "react";
import type { Todo } from "./types";

export function useTodoInput(onSubmitClick: (todo: Todo) => void) {
  const [value, setValue] = useState<string>("");

  const handleSubmitClick = () => {
    if (value.trim()) {
      const newTodo: Todo = {
        id: Date.now(),
        text: value,
        completed: false,
      };
      onSubmitClick(newTodo);
      setValue("");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  return { value, handleSubmitClick, handleChange };
}
