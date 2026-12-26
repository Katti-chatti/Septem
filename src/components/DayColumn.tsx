import type { Task } from "../types/task.types";
import { useState } from "react";
import { useDroppable } from "@dnd-kit/core";
import TaskForm from "./TaskForm";
import { formatDateKey } from "../utils/dateUtils";
import "./DayColumn.css";
import type { TaskColor } from "../utils/taskColor";
import SortableTaskCard from "./SortableTaskCard";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";

interface DayColumnProps {
  date: Date;
  tasks: Task[];
  onAddTask: (title: string, description: string, color: TaskColor) => void;
  onComplete: (taskId: string) => void;
  onDelete: (taskId: string) => void;
  editingTaskId: string | null;
  onStartEdit: (taskId: string) => void;
  onSaveChanges: (
    taskId: string,
    title: string,
    description: string,
    color: TaskColor,
  ) => boolean;
  onCancelEdit: () => void;
  dragId: string;
  isDropTarget: boolean;
  insertionTargetTaskId?: string;
  insertionPosition?: "before" | "after";
}

function DayColumn({
  date,
  tasks,
  onAddTask,
  onComplete,
  onDelete,
  editingTaskId,
  onStartEdit,
  onSaveChanges,
  onCancelEdit,
  dragId,
  isDropTarget,
  insertionTargetTaskId,
  insertionPosition,
}: DayColumnProps) {
  const [showForm, setShowForm] = useState(false);
  const { setNodeRef } = useDroppable({ id: dragId });
  const isEmptyDropTarget = isDropTarget && tasks.length === 0;

  return (
    <div
      ref={setNodeRef}
      className={`day-column${isDropTarget ? " is-drop-target" : ""}${isEmptyDropTarget ? " is-empty-drop-target" : ""}`}
    >
      <h2>
        {date.toLocaleDateString("en-GB", {
          weekday: "long",
        })}
      </h2>

      <p>{date.toLocaleDateString("en-GB")}</p>

      {isEmptyDropTarget && (
        <div className="empty-day-drop-indicator" aria-hidden="true">
          Drop task here
        </div>
      )}

      <SortableContext
        items={tasks.map((task) => `task:${task.id}`)}
        strategy={verticalListSortingStrategy}
      >
        <div className="task-list">
          {tasks.map((task) => (
            <SortableTaskCard
              key={task.id}
              task={task}
              dragId={`task:${task.id}`}
              dropPosition={
                insertionTargetTaskId === task.id ? insertionPosition : undefined
              }
              onComplete={onComplete}
              onDelete={onDelete}
              isEditing={editingTaskId === task.id}
              editDisabled={editingTaskId !== null && editingTaskId !== task.id}
              onEdit={() => onStartEdit(task.id)}
              onSaveChanges={onSaveChanges}
              onCancelEdit={onCancelEdit}
            />
          ))}
        </div>
      </SortableContext>

      <button className="add-task-button" onClick={() => setShowForm(true)}>
        + Add task
      </button>

      {showForm && (
        <TaskForm
          date={formatDateKey(date)}
          onAddTask={(title, description, color) => {
            onAddTask(title, description, color);
            setShowForm(false);
          }}
          onCancel={() => {
            setShowForm(false);
          }}
        />
      )}
    </div>
  );
}

export default DayColumn;
