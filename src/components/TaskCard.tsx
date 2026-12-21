import type { CSSProperties } from "react";
import "./TaskCard.css";
import type { Task } from "../types/task.types";

interface TaskCardProps {
  task: Task;
  onComplete: (taskId: string) => void;
  onDelete: (taskId: string) => void;
}

function TaskCard({ task, onComplete, onDelete }: TaskCardProps) {
  return (
    <div
      className={`task-card ${task.status === "completed" ? "completed" : ""}`}
      style={
        { backgroundColor: task.color, "--task-color": task.color } as CSSProperties
      }
    >
      <div className="task-card-header">
        <div className="task-card-title">
          <span className="task-completion-control">
            <input
              type="checkbox"
              checked={task.status === "completed"}
              onChange={() => onComplete(task.id)}
              aria-label={`Mark ${task.title} as completed`}
            />
            <span className="task-checkbox-visual" aria-hidden="true" />
          </span>

          <h3>{task.title}</h3>
        </div>

        <button
          type="button"
          className="delete-task-button"
          onClick={() => onDelete(task.id)}
          aria-label={`Delete ${task.title}`}
        >
          ×
        </button>
        {task.description && (
          <p className="task-description">{task.description}</p>
        )}
      </div>
    </div>
  );
}

export default TaskCard;
