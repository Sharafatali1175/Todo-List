import React from "react";
import TodoItem from "./TodoItem";

function TodoList({ todos, onEdit, onDelete }) {
  if (todos.length === 0) {
    return <p>No todos yet. Start adding some </p>;
  }

  return (
    <ul>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default TodoList;
