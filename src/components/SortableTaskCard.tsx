import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Task } from "../types/task.types";
import TaskCard from "./TaskCard";

interface SortableTaskCardProps {
  task: Task;
  dragId: string;
  dropPosition?: "before" | "after";
  onComplete: (taskId: string) => void;
  onDelete: (taskId: string) => void;
}

function SortableTaskCard({
  task,
  dragId,
  dropPosition,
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
  } = useSortable({ id: dragId });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.2 : 1,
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
      {...attributes}
      {...listeners}
    >
      <TaskCard task={task} onComplete={onComplete} onDelete={onDelete} />
    </div>
  );
}

export default SortableTaskCard;
