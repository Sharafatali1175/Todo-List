// import React from "react";

// const Navbar = () => {
//   return (
//     <nav className="w-full bg-gray-300 shadow-md">
//       <div className="
//         max-w-7xl mx-auto 
//         px-3 sm:px-4 md:px-6 lg:px-8
//         py-2 sm:py-3 md:py-4
//         flex justify-center items-center
//       ">
//         <h1 className="
//           font-bold text-gray-800
//           text-lg 
//           xs:text-xl
//           sm:text-2xl 
//           md:text-3xl 
//           lg:text-4xl
//         ">
//           Todo List
//         </h1>
//       </div>
//     </nav>
//   );
// };

// export default React.memo(Navbar);

import React from "react";

const Navbar = () => {
  return (
    <nav className="w-full bg-gray-300 shadow-md">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-2 sm:py-3 md:py-4 flex justify-center items-center">
        <h1 className="font-bold text-gray-800 text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl">
          Todo List
        </h1>
      </div>
    </nav>
  );
};

export default React.memo(Navbar);
