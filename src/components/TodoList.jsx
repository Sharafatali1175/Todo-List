import React from "react";
import TodoItem from "./TodoItem";

function TodoList({ todos, onEdit, onDelete }) {
  if (todos.length === 0) {
    return (
      <p className="text-center text-gray-500 mt-6 text-sm sm:text-base">
        No todos yet. Start adding some
      </p>
    );
  }

  return (
    <ul className="w-full max-w-2xl mx-auto mt-6 px-3 sm:px-4 space-y-3">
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

export default React.memo(TodoList);

