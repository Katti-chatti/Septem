import { useEffect, useRef } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Task } from "../types/task.types";
import type { TaskColor } from "../utils/taskColor";
import TaskForm from "./TaskForm";
import TaskCard from "./TaskCard";

interface SortableTaskCardProps {
  task: Task;
  dragId: string;
  dropPosition?: "before" | "after";
  isEditing: boolean;
  editDisabled: boolean;
  onEdit: () => void;
  onSaveChanges: (
    taskId: string,
    title: string,
    description: string,
    color: TaskColor,
  ) => boolean;
  onCancelEdit: () => void;
  onComplete: (taskId: string) => void;
  onDelete: (taskId: string) => void;
}

function SortableTaskCard({
  task,
  dragId,
  dropPosition,
  isEditing,
  editDisabled,
  onEdit,
  onSaveChanges,
  onCancelEdit,
  onComplete,
  onDelete,
}: SortableTaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: dragId, disabled: isEditing });
  const editButtonRef = useRef<HTMLButtonElement>(null);
  const wasEditing = useRef(isEditing);

  useEffect(() => {
    if (wasEditing.current && !isEditing) {
      editButtonRef.current?.focus();
    }

    wasEditing.current = isEditing;
  }, [isEditing]);

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const className = [
    "sortable-task-card",
    isDragging ? "is-dragging" : "",
    dropPosition ? `drop-${dropPosition}` : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={setNodeRef}
      className={className}
      style={style}
      {...(isEditing ? {} : attributes)}
      {...(isEditing ? {} : listeners)}
    >
      {isEditing ? (
        <div className="task-card-editor">
          <TaskForm
            key={task.id}
            mode="edit"
            initialValues={{
              title: task.title,
              description: task.description,
              color: task.color,
            }}
            onSaveChanges={(title, description, color) =>
              onSaveChanges(task.id, title, description, color)
            }
            onCancel={onCancelEdit}
          />
        </div>
      ) : (
        <TaskCard
          task={task}
          onComplete={onComplete}
          onDelete={onDelete}
          onEdit={onEdit}
          editDisabled={editDisabled}
          editButtonRef={editButtonRef}
        />
      )}
    </div>
  );
}

export default SortableTaskCard;
