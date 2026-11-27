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
      style={{ backgroundColor: task.color }}
    >
      <div className="task-card-header">
        <div className="task-card-title">
          <input
            type="checkbox"
            checked={task.status === "completed"}
            onChange={() => onComplete(task.id)}
            aria-label={`Mark ${task.title} as completed`}
          />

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
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}
    </div>
  );
}

export default TaskCard;
