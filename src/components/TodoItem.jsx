
import React from "react";

function TodoItem({ todo, onEdit, onDelete }) {
  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete?")) {
      onDelete(todo.id);
    }
  };

  return (
    <li className="bg-white shadow-md rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
        <strong className="text-gray-800 text-base sm:text-lg">{todo.title}</strong>

        <span className={`px-2 py-1 rounded text-xs font-medium 
          ${todo.status === 'todo' ? 'bg-yellow-200 text-yellow-800' : ''}
          ${todo.status === 'in-progress' ? 'bg-blue-200 text-blue-800' : ''}
          ${todo.status === 'done' ? 'bg-green-200 text-green-800' : ''}
        `}>
          {todo.status}
        </span>

        <span className={`px-2 py-1 rounded text-xs font-medium 
          ${todo.priority === 'low' ? 'bg-green-100 text-green-700' : ''}
          ${todo.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' : ''}
          ${todo.priority === 'high' ? 'bg-red-100 text-red-700' : ''}
        `}>
          {todo.priority}
        </span>
      </div>

      <div className="flex gap-2 sm:gap-3 mt-2 sm:mt-0">
        <button
          onClick={() => onEdit(todo)}
          className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition text-sm sm:text-base"
        >
          Edit
        </button>
        <button
          onClick={handleDelete}
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition text-sm sm:text-base"
        >
          Delete
        </button>
      </div>

    </li>
  );
}

export default React.memo(TodoItem);
