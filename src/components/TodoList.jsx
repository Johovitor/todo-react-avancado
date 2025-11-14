import React, { useEffect, useState, useMemo } from "react";
import { useTodos } from "../context/TodoContext";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const { todos } = useTodos();
  const [filter, setFilter] = useState(window.__TODOS_FILTER || "ALL");

  useEffect(() => {
    const handler = (e) => {
      setFilter(e.detail?.filter || "ALL");
    };
    window.addEventListener("todos:filter", handler);
    return () => window.removeEventListener("todos:filter", handler);
  }, []);

  const filtered = useMemo(() => {
    if (filter === "DONE") return todos.filter(t => t.done);
    if (filter === "PENDING") return todos.filter(t => !t.done);
    return todos;
  }, [todos, filter]);

  return (
    <section aria-live="polite">
      {filtered.length === 0 ? (
        <p style={{ padding: 8 }}>Nenhuma tarefa aqui.</p>
      ) : (
        <ul className="todo-list">
          {filtered.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </ul>
      )}
    </section>
  );
}
