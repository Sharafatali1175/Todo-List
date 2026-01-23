
import { useEffect, useState, useCallback } from "react";
import { getTodos, saveTodos } from "../utils/storage";

export const useTodos = () => {
  const [todos, setTodos] = useState(getTodos);

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const addTodo = useCallback((todo) => {
    setTodos((prevTodos) => [...prevTodos, todo]);
  }, []);

  const updateTodo = useCallback((updatedTodo) => {
    setTodos((prevTodos) =>
      prevTodos.map((t) =>
        t.id === updatedTodo.id ? updatedTodo : t
      )
    );
  }, []);

  const deleteTodo = useCallback((id) => {
    setTodos((prevTodos) =>
      prevTodos.filter((t) => t.id !== id)
    );
  }, []);

  return { todos, addTodo, updateTodo, deleteTodo };
};
