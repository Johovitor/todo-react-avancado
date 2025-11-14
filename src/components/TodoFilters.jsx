import React, { useState, useMemo } from "react";
import { useTodos } from "../context/TodoContext";

const FILTERS = {
  ALL: "ALL",
  DONE: "DONE",
  PENDING: "PENDING"
};

function FiltersInner({ current, onChange, onClearCompleted, counts }) {
  return (
    <div>
      <div className="filters" role="tablist">
        {Object.values(FILTERS).map((f) => (
          <button
            key={f}
            className={`filter-btn ${current === f ? "active" : ""}`}
            onClick={() => onChange(f)}
          >
            {f === FILTERS.ALL ? "Todas" : f === FILTERS.DONE ? "Concluídas" : "Pendentes"}
          </button>
        ))}
        <button className="filter-btn" onClick={onClearCompleted}>Remover concluídas</button>
      </div>
      <div className="meta">
        <span>Total: {counts.total}</span> · <span>Concluídas: {counts.done}</span> · <span>Pendentes: {counts.pending}</span>
      </div>
    </div>
  );
}

const Filters = React.memo(FiltersInner);

export default function TodoFilters() {
  const { todos, clearCompleted } = useTodos();
  const [filter, setFilter] = useState(FILTERS.ALL);

  const counts = useMemo(() => {
    const done = todos.filter(t => t.done).length;
    const total = todos.length;
    const pending = total - done;
    return { total, done, pending };
  }, [todos]);

  // TODO: expor filtro para outros componentes via Context se quiser globalizar
  return (
    <div style={{ marginBottom: 8 }}>
      <Filters current={filter} onChange={setFilter} onClearCompleted={clearCompleted} counts={counts} />
      {/* Guarda o filtro no local state do componente; o TodoList vai ler esse filtro via prop */}
      {/* Para simplicidade, vamos passar o filtro por custom event no window (alternativa: mover o filtro para o contexto) */}
      <FilterBridge filter={filter} />
    </div>
  );
}

/**
 * Bridge simples: publica o filtro no window para o TodoList ler.
 * Fazemos isso para manter o foco do exercício em Context + hooks.
 */
function FilterBridge({ filter }) {
  React.useEffect(() => {
    window.__TODOS_FILTER = filter;
    // dispara um evento custom para que quem escuta saiba que mudou
    window.dispatchEvent(new CustomEvent("todos:filter", { detail: { filter } }));
  }, [filter]);
  return null;
}
