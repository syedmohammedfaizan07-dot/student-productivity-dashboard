import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

const Sidebar = () => {
  const { darkMode } = useTheme();
  const location = useLocation();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/",
    },
    {
      name: "Tasks",
      path: "/tasks",
    },
    {
      name: "Analytics",
      path: "/analytics",
    },
    {
      name: "Settings",
      path: "/settings",
    },
  ];

  return (
    <div
      className={`w-64 min-h-screen p-6 transition-all duration-300 shadow-lg ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-white text-black"
      }`}
    >
      {/* Logo */}
      <h1 className="text-4xl font-bold mb-12">
        Productivity
      </h1>

      {/* Navigation Menu */}
      <div className="flex flex-col gap-4">

        {menuItems.map((item, index) => {
          const isActive =
            location.pathname === item.path;

          return (
            <Link
              key={index}
              to={item.path}
              className={`px-4 py-3 rounded-xl transition-all duration-300 text-lg font-medium ${
                isActive
                  ? darkMode
                    ? "bg-blue-600 text-white"
                    : "bg-blue-500 text-white"
                  : darkMode
                  ? "hover:bg-gray-700"
                  : "hover:bg-gray-100"
              }`}
            >
              {item.name}
            </Link>
          );
        })}

      </div>
    </div>
  );
};

export default Sidebar;