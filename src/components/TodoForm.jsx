import React, { useCallback } from "react";
import useInput from "../hooks/useInput";
import { useTodos } from "../context/TodoContext";

export default function TodoForm() {
  const { addTodo } = useTodos();
  const input = useInput("");

  const onSubmit = useCallback((e) => {
    e.preventDefault();
    if (!input.value.trim()) return;
    addTodo(input.value);
    input.reset();
  }, [input, addTodo]);

  return (
    <form onSubmit={onSubmit} aria-label="form-add-todo">
      <input
        type="text"
        placeholder="Adicione uma nova tarefa..."
        value={input.value}
        onChange={input.onChange}
      />
      <button type="submit" className="primary">Adicionar</button>
    </form>
  );
}
