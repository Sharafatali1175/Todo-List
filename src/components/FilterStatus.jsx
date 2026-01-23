import React, { useState, useRef, useEffect } from "react";

const FilterStatus = ({ filterStatus, setFilterStatus }) => {
  const [open, setOpen] = useState(false);
  const [hoverIndex, setHoverIndex] = useState(-1);

  const options = [
    { value: "all", label: "All" },
    { value: "todo", label: "Todo" },
    { value: "in-progress", label: "In Progress" },
    { value: "done", label: "Done" },
  ];

  const dropdownRef = useRef();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
        setHoverIndex(-1);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (option) => {
    setFilterStatus(option.value);
    setOpen(false);
  };

  return (
    <div className="flex justify-start sm:justify-center w-full px-3 sm:px-4 mt-4" ref={dropdownRef}>
      <div className="relative w-full sm:w-64">
        <button
          onClick={() => setOpen(!open)}
          className="w-full text-left rounded-xl p-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          {options.find(o => o.value === filterStatus)?.label || "Select"}
        </button>

        {open && (
          <ul className="absolute z-10 w-full bg-white border border-gray-300 rounded-xl mt-1 max-h-52 overflow-auto shadow-lg">
            {options.map((option, index) => (
              <li
                key={option.value}
                onClick={() => handleSelect(option)}
                onMouseEnter={() => setHoverIndex(index)}
                onMouseLeave={() => setHoverIndex(-1)}
                className={`px-3 py-2 cursor-pointer ${
                  hoverIndex === index ? "bg-blue-500 text-white" : "text-gray-800"
                }`}
              >
                {option.label}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default React.memo(FilterStatus);

