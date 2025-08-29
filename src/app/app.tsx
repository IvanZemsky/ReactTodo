import { TodoList } from "@/features/todo-list";
import { MUIProvider } from "./providers/mui";

export function App() {
  return (
    <MUIProvider>
      <TodoList />
    </MUIProvider>
  );
}
