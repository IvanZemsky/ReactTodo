import { useMemo, useState } from "react";
import type { Todo } from "./types";

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);

  const addNew = (newTodo: Todo) => {
    setTodos((todos) => [...todos, newTodo]);
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  const remainingTodos = useMemo(
    () => todos.filter((todo) => !todo.completed).length,
    [todos]
  );

  return {
    todos,
    addNew,
    toggleTodo,
    clearCompleted,
    remainingTodos,
  };
}
