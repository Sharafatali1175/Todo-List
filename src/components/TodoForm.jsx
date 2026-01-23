import React, { useState, useEffect } from "react";

function TodoForm({ onAdd, onUpdate, editingTodo }) {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("todo");
  const [priority, setPriority] = useState("medium");

  useEffect(() => {
    if (editingTodo) {
      setTitle(editingTodo.title);
      setStatus(editingTodo.status);
      setPriority(editingTodo.priority);
    } else {
      setTitle("");
      setStatus("todo");
      setPriority("medium");
    }
  }, [editingTodo]);

  const handleSubmit = () => {
    const onlyString = /^[A-Za-z\s]+$/;

    if (!title.trim()) {
      alert("Please enter a todo");
      return;
    }

    if (!onlyString.test(title)) {
      alert("Please use letters only.");
      return;
    }

    if (title.length > 15) {
    alert("Todo title cannot exceed 15 characters.");
    return;
  }


    const todoData = {
      ...editingTodo,
      id: editingTodo?.id || Date.now(),
      title,
      status,
      priority,
    };

    if (editingTodo) {
      onUpdate(todoData);
    } else {
      onAdd(todoData);
    }

    setTitle("");
    setStatus("todo");
    setPriority("medium");
  };

  return (
    <div className="flex justify-center px-3 sm:px-4">
      <div className="
        w-full max-w-2xl 
        bg-white shadow-lg rounded-2xl 
        p-3 sm:p-4 md:p-5 
        mt-4 sm:mt-6
      ">
        <div className="
          grid grid-cols-1 
          sm:grid-cols-2 
          md:grid-cols-5 
          gap-3
        ">

          <input
            placeholder="Enter todo"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="
              sm:col-span-2 md:col-span-2
              w-full border rounded-lg 
              px-3 py-2.5
              focus:outline-none focus:ring-2 focus:ring-blue-400
            "
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="
              w-full border rounded-lg 
              px-2 py-2.5
              focus:outline-none focus:ring-2 focus:ring-blue-400
            "
          >
            <option value="todo">Todo</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="
              w-full border rounded-lg 
              px-2 py-2.5
              focus:outline-none focus:ring-2 focus:ring-blue-400
            "
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <button
            onClick={handleSubmit}
            className="
              w-full 
              bg-blue-500 text-white font-semibold 
              px-4 py-2.5 
              rounded-lg 
              hover:bg-blue-600 transition
            "
          >
            {editingTodo ? "Update" : "Add"}
          </button>

        </div>
      </div>
    </div>
  );
}

export default React.memo(TodoForm);
