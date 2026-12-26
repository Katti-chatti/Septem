import type { CSSProperties, Ref } from "react";
import "./TaskCard.css";
import type { Task } from "../types/task.types";

interface TaskCardProps {
  task: Task;
  onComplete: (taskId: string) => void;
  onDelete: (taskId: string) => void;
  onEdit: () => void;
  editDisabled?: boolean;
  editButtonRef?: Ref<HTMLButtonElement>;
}

function TaskCard({
  task,
  onComplete,
  onDelete,
  onEdit,
  editDisabled = false,
  editButtonRef,
}: TaskCardProps) {
  return (
    <div
      className={`task-card ${task.status === "completed" ? "completed" : ""}`}
      style={
        { backgroundColor: task.color, "--task-color": task.color } as CSSProperties
      }
    >
      <div className="task-card-header">
        <div className="task-card-content">
          <div className="task-card-title">
            <span
              className="task-completion-control"
              onPointerDown={(event) => event.stopPropagation()}
              onKeyDown={(event) => event.stopPropagation()}
            >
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

          {task.description && (
            <p className="task-description">{task.description}</p>
          )}
        </div>

        <div className="task-card-actions">
          <button
            type="button"
            className="delete-task-button"
            onPointerDown={(event) => event.stopPropagation()}
            onKeyDown={(event) => event.stopPropagation()}
            onClick={() => onDelete(task.id)}
            aria-label={`Delete ${task.title}`}
          >
            ×
          </button>

          <button
            type="button"
            className="edit-task-button"
            onPointerDown={(event) => event.stopPropagation()}
            onKeyDown={(event) => event.stopPropagation()}
            onClick={onEdit}
            aria-label={
              editDisabled
                ? `Edit ${task.title} (finish the current edit first)`
                : `Edit ${task.title}`
            }
            disabled={editDisabled}
            ref={editButtonRef}
          >
            <svg
              viewBox="0 0 24 24"
              width="17"
              height="17"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <path d="m15 5 4 4M4 20l4.3-.9L19 8.4a2.1 2.1 0 0 0-3-3L5.3 16.1 4 20Z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskCard;
