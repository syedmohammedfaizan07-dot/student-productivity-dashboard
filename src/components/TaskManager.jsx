import { useState } from "react";

import { useTasks } from "../context/TaskContext";
import { useTheme } from "../context/ThemeContext";

const TaskManager = () => {
  const {
    tasks,
    input,
    setInput,

    priority,
    setPriority,

    addTask,
    deleteTask,
    toggleTask,
  } = useTasks();

  const { darkMode } = useTheme();

  // Filter State
  const [filter, setFilter] =
    useState("all");

  // Search State
  const [search, setSearch] =
    useState("");

  // Statistics
  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks =
    tasks.length - completedTasks;

  // Filter + Search Logic
  const filteredTasks = tasks.filter(
    (task) => {
      const matchesSearch =
        task.text
          .toLowerCase()
          .includes(search.toLowerCase());

      if (filter === "completed") {
        return (
          task.completed &&
          matchesSearch
        );
      }

      if (filter === "pending") {
        return (
          !task.completed &&
          matchesSearch
        );
      }

      return matchesSearch;
    }
  );

  return (
    <div
      className={`rounded-3xl shadow-xl p-6 mt-8 transition-all duration-300 ${
        darkMode
          ? "bg-gray-800 text-white"
          : "bg-gradient-to-br from-white to-blue-50 text-black"
      }`}
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

        <div>
          <h2 className="text-4xl font-bold">
            Task Manager
          </h2>

          <p
            className={`mt-2 ${
              darkMode
                ? "text-gray-400"
                : "text-gray-500"
            }`}
          >
            Organize and manage your daily tasks.
          </p>
        </div>

        <div className="text-sm text-gray-400">
          {new Date().toLocaleDateString()}
        </div>

      </div>

      {/* Input Section */}
      <div className="flex flex-col lg:flex-row gap-4 mb-6">

        {/* Task Input */}
        <input
          type="text"
          placeholder="Enter your task..."
          value={input}
          onChange={(e) =>
            setInput(e.target.value)
          }
          className={`p-4 rounded-xl flex-1 outline-none border transition ${
            darkMode
              ? "bg-gray-700 border-gray-600 text-white"
              : "bg-white border-gray-300 text-black"
          }`}
        />

        {/* Priority */}
        <select
          value={priority}
          onChange={(e) =>
            setPriority(e.target.value)
          }
          className={`p-4 rounded-xl border outline-none ${
            darkMode
              ? "bg-gray-700 border-gray-600 text-white"
              : "bg-white border-gray-300 text-black"
          }`}
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        {/* Add Button */}
        <button
          onClick={addTask}
          className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-4 rounded-xl hover:scale-105 transition-all duration-300 shadow-lg"
        >
          Add Task
        </button>

      </div>

      {/* Search Bar */}
      <div className="mb-6">

        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className={`w-full p-4 rounded-xl outline-none border transition ${
            darkMode
              ? "bg-gray-700 border-gray-600 text-white"
              : "bg-white border-gray-300 text-black"
          }`}
        />

      </div>

      {/* Filter Buttons */}
      <div className="flex gap-3 flex-wrap mb-8">

        <button
          onClick={() =>
            setFilter("all")
          }
          className={`px-5 py-2 rounded-xl transition ${
            filter === "all"
              ? "bg-blue-600 text-white"
              : darkMode
              ? "bg-gray-700"
              : "bg-gray-200"
          }`}
        >
          All
        </button>

        <button
          onClick={() =>
            setFilter("completed")
          }
          className={`px-5 py-2 rounded-xl transition ${
            filter === "completed"
              ? "bg-green-600 text-white"
              : darkMode
              ? "bg-gray-700"
              : "bg-gray-200"
          }`}
        >
          Completed
        </button>

        <button
          onClick={() =>
            setFilter("pending")
          }
          className={`px-5 py-2 rounded-xl transition ${
            filter === "pending"
              ? "bg-yellow-500 text-white"
              : darkMode
              ? "bg-gray-700"
              : "bg-gray-200"
          }`}
        >
          Pending
        </button>

      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

        <div
          className={`p-5 rounded-2xl shadow ${
            darkMode
              ? "bg-gray-700"
              : "bg-white"
          }`}
        >
          <p className="text-gray-400">
            Total Tasks
          </p>

          <h3 className="text-3xl font-bold mt-2">
            {tasks.length}
          </h3>
        </div>

        <div
          className={`p-5 rounded-2xl shadow ${
            darkMode
              ? "bg-gray-700"
              : "bg-white"
          }`}
        >
          <p className="text-gray-400">
            Completed
          </p>

          <h3 className="text-3xl font-bold text-green-500 mt-2">
            {completedTasks}
          </h3>
        </div>

        <div
          className={`p-5 rounded-2xl shadow ${
            darkMode
              ? "bg-gray-700"
              : "bg-white"
          }`}
        >
          <p className="text-gray-400">
            Pending
          </p>

          <h3 className="text-3xl font-bold text-yellow-500 mt-2">
            {pendingTasks}
          </h3>
        </div>

      </div>

      {/* Task List */}
      <div className="space-y-5">

        {filteredTasks.length === 0 ? (
          <div
            className={`p-10 rounded-2xl text-center ${
              darkMode
                ? "bg-gray-700"
                : "bg-white"
            }`}
          >
            <p className="text-gray-400 text-lg">
              No tasks found.
            </p>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <div
              key={task.id}
              className={`p-5 rounded-2xl shadow-md transition-all duration-300 hover:scale-[1.01] ${
                darkMode
                  ? "bg-gray-700"
                  : "bg-white"
              }`}
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

                {/* Left */}
                <div className="flex items-start gap-4">

                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() =>
                      toggleTask(task.id)
                    }
                    className="mt-2"
                  />

                  <div className="space-y-2">

                    {/* Priority */}
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                        task.priority ===
                        "High"
                          ? "bg-red-500 text-white"
                          : task.priority ===
                            "Medium"
                          ? "bg-yellow-500 text-white"
                          : "bg-green-500 text-white"
                      }`}
                    >
                      {task.priority} Priority
                    </span>

                    {/* Text */}
                    <h3
                      className={`text-xl font-semibold ${
                        task.completed
                          ? "line-through text-gray-400"
                          : ""
                      }`}
                    >
                      {task.text}
                    </h3>

                    {/* Date */}
                    <p className="text-sm text-gray-400">
                      Created:{" "}
                      {task.createdAt}
                    </p>

                  </div>

                </div>

                {/* Delete */}
                <button
                  onClick={() =>
                    deleteTask(task.id)
                  }
                  className="bg-gradient-to-r from-red-500 to-pink-600 text-white px-5 py-3 rounded-xl hover:scale-105 transition-all duration-300"
                >
                  Delete
                </button>

              </div>
            </div>
          ))
        )}

      </div>
    </div>
  );
};

export default TaskManager;