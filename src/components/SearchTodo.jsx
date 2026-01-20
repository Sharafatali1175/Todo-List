import React from "react";

function SearchTodo({ search, setSearch }) {
  return (
    <div className="ml-115"> 
    <input
      type="text"
      placeholder="Search by title"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="border-2 border-gray-200 rounded-xl p-2 mt-4 outline-none"
      ml-10/>
    </div>
  );
}

export default SearchTodo;
