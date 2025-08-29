import { Button, Typography } from "@mui/material";
import { TodoListLayout } from "./layout";
import { TodoItems } from "./list";
import { TodoListFooter } from "./footer";
import { TodoTabs } from "./tabs";
import { TodoInput } from "./input";
import { useTodos } from "../model/use-todo";
import { useTodoInput } from "../model/use-input";
import { useFilterTodos } from "../model/use-filter";
import { TodoItem } from "./item";

export function TodoList() {
  const todos = useTodos();
  const filter = useFilterTodos(todos.todos);
  const input = useTodoInput(todos.addNew);

  return (
    <TodoListLayout
      title={
        <Typography variant="h4" gutterBottom align="center">
          Список дел
        </Typography>
      }
      input={
        <TodoInput
          inputValue={input.value}
          onChange={input.handleChange}
          addTodo={input.handleSubmitClick}
        />
      }
      tabs={<TodoTabs value={filter.type} onChange={filter.handleTypeChange} />}
      list={
        <TodoItems
          items={filter.getFiltered()}
          renderItem={(item) => (
            <TodoItem
              key={item.id}
              data={item}
              onToggleTodo={() => todos.toggleTodo(item.id)}
            />
          )}
        />
      }
      footer={
        <TodoListFooter
          remainingTodos={todos.remainingTodos}
          clearCompletedBtn={
            <Button
              variant="outlined"
              onClick={todos.clearCompleted}
              disabled={!todos.todos.some((todo) => todo.completed)}
            >
              Очистить выполненные
            </Button>
          }
        />
      }
    />
  );
}
