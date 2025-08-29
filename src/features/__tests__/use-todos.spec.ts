import { renderHook, act } from "@testing-library/react";
import { useTodos } from "../todo-list/model/use-todo";
import type { Todo } from "../todo-list/model/types";
import { describe, it, expect } from "vitest";

describe("useTodos", () => {
  const mockTodo: Todo = { id: 1, text: "Test todo", completed: false };

  it("should add new todo", () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addNew(mockTodo);
    });

    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0]).toEqual(mockTodo);
  });

  it("should toggle todo completion", () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addNew(mockTodo);
    });

    act(() => {
      result.current.toggleTodo(1);
    });

    expect(result.current.todos[0].completed).toBe(true);
  });

  it("should clear completed todos", () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addNew(mockTodo);
      result.current.addNew({ ...mockTodo, id: 2, completed: true });
    });

    act(() => {
      result.current.clearCompleted();
    });

    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0].completed).toBe(false);
  });

  it("should calculate remaining todos correctly", () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addNew(mockTodo);
      result.current.addNew({ ...mockTodo, id: 2, completed: true });
    });

    expect(result.current.remainingTodos).toBe(1);
  });
});
