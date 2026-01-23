import React from "react";

function Footer() {
  return (
    <footer className="w-full bg-gray-200 py-4 text-center text-sm text-gray-600 mt-auto">
      &copy; {new Date().getFullYear()} My Todo App. All rights reserved.
    </footer>
  );
}

export default React.memo(Footer);
