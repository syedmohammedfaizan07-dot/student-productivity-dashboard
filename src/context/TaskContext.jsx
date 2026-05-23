import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  // Load tasks from localStorage
  const [tasks, setTasks] = useState(() => {
    const savedTasks =
      localStorage.getItem("tasks");

    return savedTasks
      ? JSON.parse(savedTasks)
      : [];
  });

  // Input State
  const [input, setInput] = useState("");

  // Priority State
  const [priority, setPriority] =
    useState("Medium");

  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem(
      "tasks",
      JSON.stringify(tasks)
    );
  }, [tasks]);

  // Add Task
  const addTask = () => {
    if (!input.trim()) return;

    const newTask = {
      id: Date.now(),
      text: input,
      completed: false,
      priority,
      createdAt:
        new Date().toLocaleDateString(),
    };

    setTasks([...tasks, newTask]);

    setInput("");
    setPriority("Medium");
  };

  // Delete Task
  const deleteTask = (id) => {
    setTasks(
      tasks.filter((task) => task.id !== id)
    );
  };

  // Toggle Task Completion
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
            }
          : task
      )
    );
  };

  // Clear Completed Tasks
  const clearCompletedTasks = () => {
    setTasks(
      tasks.filter(
        (task) => !task.completed
      )
    );
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        setTasks,

        input,
        setInput,

        priority,
        setPriority,

        addTask,
        deleteTask,
        toggleTask,
        clearCompletedTasks,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () =>
  useContext(TaskContext);