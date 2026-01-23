import React, { useState } from "react";

function UserFetcher() {
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchUsers = async () => {
        if (!query.trim()) {
    alert("Please input mein kuch enter karein");
    return;
  }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      if (!res.ok) throw new Error("Network error");
      const data = await res.json();

      const filtered = data.filter((user) =>
        user.name.toLowerCase().includes(query.toLowerCase())
      );

      setUsers(filtered);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-8 px-3 sm:px-4 mb-4">
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
        <input
          type="text"
          placeholder="Search users by name"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && fetchUsers()}
          className="w-full border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={fetchUsers}
          className="w-full sm:w-auto bg-blue-500 text-white px-5 py-2 rounded-xl hover:bg-blue-600 transition"
        >
          Fetch
        </button>
      </div>

      {loading && (
        <p className="mt-4 text-center text-gray-500">Loading users...</p>
      )}

      {error && (
        <p className="mt-4 text-center text-red-500">{error}</p>
      )}

      {!loading && !error && users.length === 0 && (
        <p className="mt-4 text-center text-gray-500">No users found.</p>
      )}

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white rounded-xl p-4 shadow-sm"
          >
            <div className="mb-2">
              <p className="text-xs text-gray-900 font-bold">Name</p>
              <p className=" text-gray-700">{user.name}</p>
            </div>

            <div className="mb-2">
              <p className="text-xs text-gray-900 font-bold">Email</p>
              <p className="text-sm text-gray-700 break-all">
                {user.email}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-900 font-bold">Company</p>
              <p className="text-sm text-gray-700">
                {user.company.name}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default React.memo(UserFetcher);

