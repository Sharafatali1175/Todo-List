import React from "react";

function FilterStatus({ filterStatus, setFilterStatus }) {
  return (
    <select
      value={filterStatus}
      onChange={(e) => setFilterStatus(e.target.value)}
      className="ml-2 mt-4 rounded-xl p-2 outline-none "
    >
      <option value="all">All</option>
      <option value="todo">Todo</option>
      <option value="in-progress">In Progress</option>
      <option value="done">Done</option>
    </select>
  );
}

export default FilterStatus;
