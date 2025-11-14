import React, { useCallback } from "react";
import { useTodos } from "../context/TodoContext";

function TodoItemInner({ todo }) {
  const { toggleTodo, removeTodo } = useTodos();

  const onToggle = useCallback(() => toggleTodo(todo.id), [toggleTodo, todo.id]);
  const onRemove = useCallback(() => removeTodo(todo.id), [removeTodo, todo.id]);

  return (
    <li className="todo-item" role="listitem">
      <div className="todo-left">
        <input type="checkbox" checked={todo.done} onChange={onToggle} aria-label={`toggle-${todo.id}`} />
        <div className={`todo-title ${todo.done ? "done" : ""}`}>{todo.title}</div>
      </div>
      <div>
        <button onClick={onRemove} title="Remover">Remover</button>
      </div>
    </li>
  );
}

// React.memo evita re-render se a prop "todo" referencialmente igual.
// Como trocamos a tarefa por map quando atualizamos, só o item mudado re-renderiza.
export default React.memo(TodoItemInner, (prev, next) => {
  // Retorna true se não precisa re-renderizar
  return prev.todo.id === next.todo.id && prev.todo.done === next.todo.done && prev.todo.title === next.todo.title;
});
