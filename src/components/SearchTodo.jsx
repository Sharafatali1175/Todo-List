import React, { memo } from "react";

function SearchTodo({ search, setSearch }) {
  return (
    <div className="flex justify-center w-full px-3 sm:px-4 mt-4">
      <input
        type="text"
        placeholder="Search by title"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="
          w-full sm:w-64
          border-2 border-gray-200
          rounded-xl
          p-2
          focus:outline-none focus:ring-2 focus:ring-blue-400
        "
      />
    </div>
  );
}

export default memo(SearchTodo);
