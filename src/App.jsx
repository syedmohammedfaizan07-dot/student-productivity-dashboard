import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import StatsCard from "./components/StatsCard";
import TaskManager from "./components/TaskManager";
import TaskChart from "./components/TaskChart";

import { useTheme } from "./context/ThemeContext";
import { useTasks } from "./context/TaskContext";

import {
  Routes,
  Route,
} from "react-router-dom";

/* =========================
   Dashboard Page
========================= */

function DashboardPage() {
  const { darkMode } = useTheme();
  const { tasks } = useTasks();

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks =
    tasks.length - completedTasks;

  return (
    <>
      {/* Welcome Section */}
      <div className="mt-8">
        <h1 className="text-4xl font-bold">
          Welcome Back 👋
        </h1>

        <p
          className={`mt-2 ${
            darkMode
              ? "text-gray-400"
              : "text-gray-500"
          }`}
        >
          Manage your daily productivity efficiently.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        
        <StatsCard
          title="Total Tasks"
          value={tasks.length}
          color="blue"
        />

        <StatsCard
          title="Completed Tasks"
          value={completedTasks}
          color="green"
        />

        <StatsCard
          title="Pending Tasks"
          value={pendingTasks}
          color="red"
        />

      </div>

      {/* Analytics */}
      <div className="mt-8">
        <TaskChart />
      </div>

      {/* Task Manager */}
      <div className="mt-8">
        <TaskManager />
      </div>
    </>
  );
}

/* =========================
   Tasks Page
========================= */

function TasksPage() {
  return (
    <div className="mt-8">
      <h1 className="text-4xl font-bold">
        Tasks
      </h1>

      <div className="mt-6">
        <TaskManager />
      </div>
    </div>
  );
}

/* =========================
   Analytics Page
========================= */

function AnalyticsPage() {
  return (
    <div className="mt-8">
      <h1 className="text-4xl font-bold">
        Analytics
      </h1>

      <div className="mt-6">
        <TaskChart />
      </div>
    </div>
  );
}

/* =========================
   Settings Page
========================= */

function SettingsPage() {
  const { darkMode, toggleTheme } =
    useTheme();

  return (
    <div className="mt-8">
      <h1 className="text-4xl font-bold">
        Settings
      </h1>

      <div className="mt-6">
        <button
          onClick={toggleTheme}
          className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
            darkMode
              ? "bg-white text-black hover:bg-gray-200"
              : "bg-black text-white hover:bg-gray-800"
          }`}
        >
          Toggle Theme
        </button>
      </div>
    </div>
  );
}

/* =========================
   Main App
========================= */

function App() {
  const { darkMode } = useTheme();

  return (
    <div
      className={`flex min-h-screen transition-all duration-300 ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-gray-100 text-black"
      }`}
    >
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 p-6 overflow-y-auto">

        {/* Navbar */}
        <Navbar />

        {/* Routes */}
        <Routes>

          <Route
            path="/"
            element={<DashboardPage />}
          />

          <Route
            path="/tasks"
            element={<TasksPage />}
          />

          <Route
            path="/analytics"
            element={<AnalyticsPage />}
          />

          <Route
            path="/settings"
            element={<SettingsPage />}
          />

        </Routes>

        {/* Footer */}
        <footer
          className={`mt-12 text-center text-sm ${
            darkMode
              ? "text-gray-500"
              : "text-gray-400"
          }`}
        >
          © 2026 Student Productivity Dashboard
        </footer>

      </div>
    </div>
  );
}

export default App;