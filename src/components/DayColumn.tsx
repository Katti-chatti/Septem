import type { Task } from "../types/task.types";
import { useState } from "react";
import TaskForm from "./TaskForm";
import { formatDateKey } from "../utils/dateUtils";
import "./DayColumn.css";
import type { TaskColor } from "../utils/taskColor";
import SortableTaskCard from "./SortableTaskCard";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";

interface DayColumnProps {
  date: Date;
  tasks: Task[];
  onAddTask: (title: string, description: string, color: TaskColor) => void;
  onComplete: (taskId: string) => void;
  onDelete: (taskId: string) => void;
  onReorder: (orderedTasks: Task[]) => void;
}

function DayColumn({
  date,
  tasks,
  onAddTask,
  onComplete,
  onDelete,
  onReorder,
}: DayColumnProps) {
  const [showForm, setShowForm] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    const oldIndex = tasks.findIndex((task) => task.id === active.id);

    const newIndex = tasks.findIndex((task) => task.id === over.id);

    const reorderedTasks = arrayMove(tasks, oldIndex, newIndex);

    onReorder(reorderedTasks);
  }

  return (
    <div className="day-column">
      <h2>
        {date.toLocaleDateString("en-GB", {
          weekday: "long",
        })}
      </h2>

      <p>{date.toLocaleDateString("en-GB")}</p>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={tasks.map((task) => task.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="task-list">
            {tasks.map((task) => (
              <SortableTaskCard
                key={task.id}
                task={task}
                onComplete={onComplete}
                onDelete={onDelete}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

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
