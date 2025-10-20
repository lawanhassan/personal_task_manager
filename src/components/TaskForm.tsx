import React, { FormEvent, useState } from "react";

interface TaskFormProps {
  onAddTask: (
    title: string,
    description?: string,
    priority?: "Low" | "Medium" | "High"
  ) => void;
}

const TaskForm: React.FC<TaskFormProps> = ({ onAddTask }) => {
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [priority, setPriority] = useState<"" | "Low" | "Medium" | "High">("");
  const [error, setError] = useState<string>("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Task title cannot be empty");
      return;
    }
    if (!priority) {
      setError("Please select a priority");
      return;
    }

    onAddTask(title.trim(), description.trim(), priority);
    setTitle("");
    setDescription("");
    setPriority("");
    setError("");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        aria-label="task-title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Task title"
      />

      <textarea
        aria-label="task-desc"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description (optional)"
        className="task-textarea"
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value as any)}
        className={`priority-select ${
          priority ? priority.toLowerCase() : "placeholder"
        }`}
      >
        <option value="" disabled>
          -- Select Priority --
        </option>
        <option value="High">🔴 High</option>
        <option value="Medium">🟠 Medium</option>
        <option value="Low">🟢 Low</option>
      </select>

      <button className="add-task-btn" type="submit">
        Add Task
      </button>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
};

export default TaskForm;
