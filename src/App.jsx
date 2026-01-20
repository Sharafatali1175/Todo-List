import React, { useState } from "react";
import { useTodos } from "./hooks/useTodos";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import Navbar from "./components/Navbar";
import SearchTodo from "./components/SearchTodo";
import FilterStatus from "./components/FilterStatus";

function App() {
  const { todos, addTodo, updateTodo, deleteTodo } = useTodos();
  const [editingTodo, setEditingTodo] = useState(null);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const filteredTodos = todos.filter((todo) => {
    const matchTitle = todo.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchStatus =
      filterStatus === "all" || todo.status === filterStatus;

    return matchTitle && matchStatus;
  });

  const handleSubmit = (todo) => {
    editingTodo ? updateTodo(todo) : addTodo(todo);
    setEditingTodo(null);
  };

  return (
    <div>
      <Navbar />

      <TodoForm onSubmit={handleSubmit} editingTodo={editingTodo} />

      <div className="flex items-center gap-2">
        <SearchTodo search={search} setSearch={setSearch} />
        <FilterStatus
          filterStatus={filterStatus}
          setFilterStatus={setFilterStatus}
        />
      </div>

      <TodoList
        todos={filteredTodos}
        onEdit={setEditingTodo}
        onDelete={deleteTodo}
      />
    </div>
  );
}

export default App;
