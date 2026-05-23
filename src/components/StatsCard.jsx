import { useTheme } from "../context/ThemeContext";

const StatsCard = ({
  title,
  value,
  color = "blue",
}) => {
  const { darkMode } = useTheme();

  const colorStyles = {
    blue: "from-blue-500 to-indigo-600",
    green: "from-green-500 to-emerald-600",
    red: "from-red-500 to-pink-600",
    purple: "from-purple-500 to-violet-600",
  };

  return (
    <div
      className={`relative overflow-hidden rounded-2xl p-6 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
        darkMode
          ? "bg-gray-800 text-white"
          : "bg-white text-black"
      }`}
    >
      {/* Gradient Top Border */}
      <div
        className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${
          colorStyles[color]
        }`}
      />

      {/* Title */}
      <h2
        className={`text-lg font-medium ${
          darkMode
            ? "text-gray-400"
            : "text-gray-500"
        }`}
      >
        {title}
      </h2>

      {/* Value */}
      <p className="text-5xl font-bold mt-4">
        {value}
      </p>

      {/* Decorative Circle */}
      <div
        className={`absolute -right-6 -bottom-6 w-24 h-24 rounded-full opacity-10 bg-gradient-to-r ${
          colorStyles[color]
        }`}
      />
    </div>
  );
};

export default StatsCard;