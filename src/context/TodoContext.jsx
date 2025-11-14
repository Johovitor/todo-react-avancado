import React, { createContext, useContext, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

/**
 * Estrutura de uma todo:
 * { id: string, title: string, done: boolean, createdAt: number }
 */

const TodoContext = createContext(null);

export function TodoProvider({ children }) {
  const [todos, setTodos] = useLocalStorage("todos_v1", []);

  // funções para manipular as tarefas
  const addTodo = (title) => {
    const newTodo = {
      id: String(Date.now()) + Math.random().toString(36).slice(2,8),
      title: title.trim(),
      done: false,
      createdAt: Date.now()
    };
    setTodos((prev) => [newTodo, ...prev]);
  };

  const toggleTodo = (id) => {
    setTodos((prev) => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const removeTodo = (id) => {
    setTodos((prev) => prev.filter(t => t.id !== id));
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter(t => !t.done));
  };

  // memoiza o value para evitar re-render desnecessário quando não muda
  const value = useMemo(() => ({
    todos, setTodos, addTodo, toggleTodo, removeTodo, clearCompleted
  }), [todos, setTodos]);

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}

export function useTodos() {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error("useTodos must be used inside TodoProvider");
  return ctx;
}
