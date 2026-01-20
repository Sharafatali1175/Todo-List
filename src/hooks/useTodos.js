import { useEffect, useState } from "react";
import { getTodos, saveTodos } from "../utils/storage";

export const useTodos = () => {
  const [todos, setTodos] = useState(getTodos);

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const addTodo = (todo) => setTodos([...todos, todo]);

  const updateTodo = (updatedTodo) =>
    setTodos(todos.map(t => t.id === updatedTodo.id ? updatedTodo : t));

  const deleteTodo = (id) =>
    setTodos(todos.filter(t => t.id !== id));

  return { todos, addTodo, updateTodo, deleteTodo };
};
