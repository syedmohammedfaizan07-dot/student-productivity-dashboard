import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

import { useTasks } from "../context/TaskContext";
import { useTheme } from "../context/ThemeContext";

const TaskChart = () => {
  const { tasks } = useTasks();
  const { darkMode } = useTheme();

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks =
    tasks.length - completedTasks;

  const data = [
    {
      name: "Completed",
      value: completedTasks,
    },
    {
      name: "Pending",
      value: pendingTasks,
    },
  ];

  const COLORS = ["#22c55e", "#ef4444"];

  return (
    <div
      className={`p-6 rounded-2xl shadow-lg transition-all duration-300 ${
        darkMode
          ? "bg-gray-800"
          : "bg-gradient-to-br from-white to-blue-50"
      }`}
    >
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-3xl font-bold">
          Task Analytics
        </h2>

        <p
          className={`mt-2 ${
            darkMode
              ? "text-gray-400"
              : "text-gray-500"
          }`}
        >
          Visual overview of completed and pending tasks.
        </p>
      </div>

      {/* Chart */}
      <div className="w-full h-[400px] flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={80}
              outerRadius={130}
              paddingAngle={5}
              label
            >
              {data.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index]}
                />
              ))}
            </Pie>

            <Tooltip />

            <Legend
              verticalAlign="bottom"
              height={36}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Bottom Stats */}
      <div className="grid grid-cols-2 gap-4 mt-6">

        <div
          className={`p-4 rounded-xl ${
            darkMode
              ? "bg-gray-700"
              : "bg-white"
          }`}
        >
          <p className="text-sm text-gray-500">
            Completed
          </p>

          <h3 className="text-2xl font-bold text-green-500">
            {completedTasks}
          </h3>
        </div>

        <div
          className={`p-4 rounded-xl ${
            darkMode
              ? "bg-gray-700"
              : "bg-white"
          }`}
        >
          <p className="text-sm text-gray-500">
            Pending
          </p>

          <h3 className="text-2xl font-bold text-red-500">
            {pendingTasks}
          </h3>
        </div>

      </div>
    </div>
  );
};

export default TaskChart;