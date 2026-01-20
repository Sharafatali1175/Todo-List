import React from "react";

function TodoItem({ todo, onEdit, onDelete }) {
  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete?")) {
      onDelete(todo.id);
    }
  };

  return (
    <li className="ml-115 mt-5">
      <strong>{todo.title}</strong>
      {" | "}
      {todo.status}
      {" | "}
      {todo.priority}

      <button onClick={() => onEdit(todo)}
      className="font-medium ml-3"
      >Edit</button>
      <button onClick={handleDelete}
      className="font-medium ml-3"
      >Delete</button>
    </li>
  );
}

export default TodoItem;
