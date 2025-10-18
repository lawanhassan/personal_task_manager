import React from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { useTasks } from "./hooks/useTasks";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import "./App.css";

const AppContent: React.FC = () => {
  const { tasks, addTask, toggleTask, deleteTask } = useTasks();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="app-container">
      <h1>🗂️ Personal Task Manager</h1>
      <button className="theme-toggle" onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} mode
      </button>

      <TaskForm onAddTask={addTask} />
      <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
    </div>
  );
};

const App: React.FC = () => (
  <ThemeProvider>
    <AppContent />
  </ThemeProvider>
);

export default App;
