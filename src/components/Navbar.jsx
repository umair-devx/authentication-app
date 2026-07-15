import { NavLink } from "react-router-dom";
import { ClipboardList } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md border-b sticky top-0 z-50 ">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center justify-between h-16">

          {/* Logo */}

          <NavLink
            to="/"
            className="flex items-center gap-2"
          >
            <div className="bg-indigo-600 p-2 rounded-lg">
              <ClipboardList className="text-white" size={22} />
            </div>

            <h1 className="text-2xl font-bold text-indigo-600">
              TodoApp
            </h1>
          </NavLink>

          {/* Links */}

          <div className="flex items-center gap-8">

            <NavLink
              to="/"
              className={({ isActive }) =>
                `font-medium transition ${
                  isActive
                    ? "text-indigo-600"
                    : "text-gray-700 hover:text-indigo-600"
                }`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/login"
              className={({ isActive }) =>
                `font-medium transition ${
                  isActive
                    ? "text-indigo-600"
                    : "text-gray-700 hover:text-indigo-600"
                }`
              }
            >
              Login
            </NavLink>

            <NavLink
              to="/register"
              className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Register
            </NavLink>

          </div>

        </div>

      </div>
    </nav>
  );
}