import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="text-white sticky top-0 flex justify-center items-center gap-10 bg-gray-700/80 backdrop-blur-md h-full w-full mb-5 shadow-md px-10 border-b border-gray-600/50">
      <div className="flex items-center gap-8 font-medium">
        <NavLink
          to={"/"}
          className={(e) =>
            `transition-all duration-200 pb-1 border-b-2 ${
              e.isActive
                ? "text-white border-white font-bold"
                : "text-gray-400 border-transparent hover:text-gray-200"
            }`
          }
        >
          Home
        </NavLink>
        <NavLink
          to={"/recipe"}
          className={(e) =>
            `transition-all duration-200 pb-1 border-b-2 ${
              e.isActive
                ? "text-white border-white font-bold"
                : "text-gray-400 border-transparent hover:text-gray-200"
            }`
          }
        >
          Recipes
        </NavLink>
        <NavLink
          to={"/about"}
          className={(e) =>
            `transition-all duration-200 pb-1 border-b-2 ${
              e.isActive
                ? "text-white border-white font-bold"
                : "text-gray-400 border-transparent hover:text-gray-200"
            }`
          }
        >
          About
        </NavLink>
        <NavLink
          to={"/create-recipe"}
          className={(e) =>
            `transition-all duration-200 pb-1 border-b-2 ${
              e.isActive
                ? "text-white border-white font-bold"
                : "text-gray-400 border-transparent hover:text-gray-200"
            }`
          }
        >
          Create Recipe
        </NavLink>
      </div>
    </div>
  );
};

export default Navbar;
