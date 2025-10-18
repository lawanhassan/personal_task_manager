import React from "react";
import { Task } from "../hooks/useTasks";

interface Props {
  tasks: Task[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

const TaskList: React.FC<Props> = ({ tasks, onToggle, onDelete }) => {
  if (!tasks.length) return <p>No tasks yet. Add one above!</p>;

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div
          key={task.id}
          className={`task-card ${task.completed ? "completed" : ""}`}
        >
          <div className="task-header">
            <h3>{task.title}</h3>
            <span className="task-priority">{task.priority}</span>
          </div>

          {task.description && (
            <p className="task-desc">{task.description}</p>
          )}

          <div className="task-actions">
            <button
              className="done-btn"
              onClick={() => onToggle(task.id)}
            >
              {task.completed ? "Undo" : "Done"}
            </button>
            <button
              className="delete-btn"
              onClick={() => onDelete(task.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
