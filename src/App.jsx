import React, { useState, useCallback, useMemo } from "react";
import { useTodos } from "./hooks/useTodos";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import Navbar from "./components/Navbar";
import SearchTodo from "./components/SearchTodo";
import FilterStatus from "./components/FilterStatus";
import Footer from "./components/Footer";
import UserFetcher from "./components/UserFetcher";

function App() {
  const { todos, addTodo, updateTodo, deleteTodo } = useTodos();

  const [editingTodo, setEditingTodo] = useState(null);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      const matchTitle = todo.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchStatus =
        filterStatus === "all" || todo.status === filterStatus;

      return matchTitle && matchStatus;
    });
  }, [todos, search, filterStatus]);

  const handleAdd = useCallback(
    (todo) => {
      addTodo(todo);
    },
    [addTodo]
  );

  const handleUpdate = useCallback(
    (todo) => {
      updateTodo(todo);
      setEditingTodo(null);
    },
    [updateTodo]
  );

  const handleEdit = useCallback((todo) => {
    setEditingTodo(todo);
  }, []);

  const handleDelete = useCallback(
    (id) => {
      deleteTodo(id);
    },
    [deleteTodo]
  );

  const handleSearch = useCallback((value) => {
    setSearch(value);
  }, []);

  const handleFilter = useCallback((value) => {
    setFilterStatus(value);
  }, []);

  return (
    <div className=" bg-gray-100">
      <Navbar />

      <div className="max-w-3xl mx-auto px-3 sm:px-4 py-4">
        <TodoForm
          onAdd={handleAdd}
          onUpdate={handleUpdate}
          editingTodo={editingTodo}
        />

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mt-4">
          <SearchTodo search={search} setSearch={handleSearch} />
          <FilterStatus
            filterStatus={filterStatus}
            setFilterStatus={handleFilter}
          />
        </div>

        <TodoList
          todos={filteredTodos}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
      <UserFetcher/>
      <Footer/>
    </div>
  );
}

export default App;
