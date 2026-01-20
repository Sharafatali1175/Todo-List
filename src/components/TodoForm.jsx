import React, { useState, useEffect } from "react";

function TodoForm({ onSubmit, editingTodo }) {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("todo");
  const [priority, setPriority] = useState("medium");

  useEffect(() => {
    if (editingTodo) {
      setTitle(editingTodo.title);
      setStatus(editingTodo.status);
      setPriority(editingTodo.priority);
    }
  }, [editingTodo]);

  const handleSubmit = () => {
    const onlyString = /^[A-Za-z\s]+$/;

    if (!title.trim()) {
      alert("Please enter a todo");
      return;
    }

    if (!onlyString.test(title)) {
      alert("Please use letters only. Numbers and special characters are not supported.");
      return;
    }

    onSubmit({
      ...editingTodo,
      id: editingTodo?.id || Date.now(),
      title,
      status,
      priority,
    });

    setTitle("");
    setStatus("todo");
    setPriority("medium");
  };

  return (
    <div className="flex justify-center">
      <input
        placeholder="Enter todo"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border-2 rounded-2xl border-gray-200 mt-10 p-2"
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="outline-none ml-2 mt-6"
      >
        <option value="todo">Todo</option>
        <option value="in-progress">In Progress</option>
        <option value="done">Done</option>
      </select>

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="outline-none ml-2 mt-6"
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <button onClick={handleSubmit} className="font-bold ml-3 mt-6">
        {editingTodo ? "Update" : "Add"}
      </button>
    </div>
  );
}

export default TodoForm;
