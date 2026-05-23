import { useTheme } from "../context/ThemeContext";

const Navbar = () => {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <div className="flex items-center justify-between p-5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl">
      <h1 className="text-2xl font-bold">
        Student Productivity Dashboard
      </h1>

      <button
        onClick={toggleTheme}
        className={`px-4 py-2 rounded-lg ${
          darkMode
            ? "bg-gray-800 text-white"
            : "bg-white text-black"
        }`}
      >
        {darkMode ? "Dark Mode" : "Light Mode"}
      </button>
    </div>
  );
};

export default Navbar;