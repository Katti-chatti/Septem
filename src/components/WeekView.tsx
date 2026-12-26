import "./WeekView.css";
import { useEffect, useRef, useState } from "react";
import DayColumn from "./DayColumn";
import type { Task } from "../types/task.types";
import { formatDateKey } from "../utils/dateUtils";
import type { TaskColor } from "../utils/taskColor";
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  pointerWithin,
  closestCenter,
  useSensor,
  useSensors,
  type CollisionDetection,
  type DragEndEvent,
  type DragStartEvent,
  type DragOverEvent,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import TaskCard from "./TaskCard";

interface WeekViewProps {
  weekDays: Date[];
  tasks: Task[];
  onAddTask: (
    date: string,
    title: string,
    description: string,
    color: TaskColor,
  ) => void;
  onComplete: (taskId: string) => void;
  onDelete: (taskId: string) => void;
  onMoveTask: (taskId: string, date: string, beforeTaskId?: string) => void;
  onUpdateTask: (
    taskId: string,
    title: string,
    description: string,
    color: TaskColor,
  ) => boolean;
}

function WeekView({
  weekDays,
  tasks,
  onAddTask,
  onComplete,
  onDelete,
  onMoveTask,
  onUpdateTask,
}: WeekViewProps) {
  const [dragPreview, setDragPreview] = useState<{
    task: Task;
    width: number;
  } | null>(null);
  const [overTargetId, setOverTargetId] = useState<string | null>(null);
  const [keyboardDestinationDate, setKeyboardDestinationDate] = useState<
    string | null
  >(null);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const keyboardDrag = useRef<{ taskId: string; destinationDate: string } | null>(null);

  function handleSaveChanges(
    taskId: string,
    title: string,
    description: string,
    color: TaskColor,
  ): boolean {
    const saved = onUpdateTask(taskId, title, description, color);
    if (saved) setEditingTaskId(null);
    return saved;
  }

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  function handleDragStart({ active, activatorEvent }: DragStartEvent) {
    keyboardDrag.current = null;
    const activeId = String(active.id);
    const task = tasks.find((item) => `task:${item.id}` === activeId);
    if (task) {
      setDragPreview({
        task,
        width: active.rect.current.initial?.width ?? 0,
      });
    }
    setOverTargetId(null);
    setKeyboardDestinationDate(null);

    if (activatorEvent.type === "keydown" && task) {
      keyboardDrag.current = { taskId: task.id, destinationDate: task.date };
    }
  }

  function handleDragOver({ over }: DragOverEvent) {
    setOverTargetId(over ? String(over.id) : null);
  }

  function handleKeyboardNavigation(event: React.KeyboardEvent<HTMLDivElement>) {
    if (!keyboardDrag.current || (event.key !== "ArrowRight" && event.key !== "ArrowLeft")) return;
    const currentIndex = weekDays.findIndex(
      (day) => formatDateKey(day) === keyboardDrag.current?.destinationDate,
    );
    const nextDay = weekDays[currentIndex + (event.key === "ArrowRight" ? 1 : -1)];
    if (nextDay) {
      const date = formatDateKey(nextDay);
      keyboardDrag.current.destinationDate = date;
      setKeyboardDestinationDate(date);
    }
  }

  function handleDragCancel() {
    keyboardDrag.current = null;
    setDragPreview(null);
    setOverTargetId(null);
    setKeyboardDestinationDate(null);
  }

  const collisionDetection: CollisionDetection = (args) => {
    const pointerCoordinates = args.pointerCoordinates ?? (args.collisionRect
      ? {
          x: args.collisionRect.left + args.collisionRect.width / 2,
          y: args.collisionRect.top + args.collisionRect.height / 2,
        }
      : null);
    const collisions = pointerCoordinates
      ? pointerWithin({ ...args, pointerCoordinates })
      : closestCenter(args);
    if (args.pointerCoordinates && collisions.length === 0) return [];
    const taskCollisions = collisions.filter(
      (collision) =>
        String(collision.id).startsWith("task:") &&
        collision.id !== args.active.id,
    );
    if (taskCollisions.length > 0) return taskCollisions;

    const dayCollisions = collisions.filter(
      (collision) => String(collision.id).startsWith("day:"),
    );
    if (dayCollisions.length > 0) return dayCollisions;

    return closestCenter(args).filter(
      (collision) => collision.id !== args.active.id,
    );
  };

  function handleDragEnd({ active, over }: DragEndEvent) {
    const keyboardMove = keyboardDrag.current;
    keyboardDrag.current = null;
    setDragPreview(null);
    setOverTargetId(null);
    setKeyboardDestinationDate(null);

    if (keyboardMove && keyboardMove.destinationDate !== tasks.find((task) => task.id === keyboardMove.taskId)?.date) {
      const firstTask = tasks
        .filter((task) => task.date === keyboardMove.destinationDate)
        .sort((a, b) => a.position - b.position)[0];
      onMoveTask(keyboardMove.taskId, keyboardMove.destinationDate, firstTask?.id);
      return;
    }

    if (!over || active.id === over.id) return;

    const activeId = String(active.id);
    const overId = String(over.id);
    if (!activeId.startsWith("task:")) return;

    const taskId = activeId.slice("task:".length);
    if (overId.startsWith("task:")) {
      const targetTaskId = overId.slice("task:".length);
      if (taskId === targetTaskId) return;
      const targetTask = tasks.find((task) => task.id === targetTaskId);
      if (!targetTask) return;

      const targetDateTasks = tasks
        .filter((task) => task.date === targetTask.date)
        .sort((a, b) => a.position - b.position);
      const activeIndex = targetDateTasks.findIndex((task) => task.id === taskId);
      const targetIndex = targetDateTasks.findIndex(
        (task) => task.id === targetTaskId,
      );
      const isMovingDownWithinDay =
        activeIndex >= 0 && targetTask.date === tasks.find((task) => task.id === taskId)?.date &&
        activeIndex < targetIndex;
      const insertionAnchor = isMovingDownWithinDay
        ? targetDateTasks[targetIndex + 1]?.id
        : targetTaskId;

      onMoveTask(taskId, targetTask.date, insertionAnchor);
      return;
    }

    if (overId.startsWith("day:")) {
      onMoveTask(taskId, overId.slice("day:".length));
    }
  }

  function getDateForTarget(targetId: string | null): string | null {
    if (!targetId) return null;
    if (targetId.startsWith("day:")) return targetId.slice("day:".length);
    if (targetId.startsWith("task:")) {
      return (
        tasks.find((task) => `task:${task.id}` === targetId)?.date ?? null
      );
    }
    return null;
  }

  const destinationDate =
    keyboardDestinationDate ?? getDateForTarget(overTargetId);
  const overTask = keyboardDestinationDate
    ? tasks
        .filter((task) => task.date === keyboardDestinationDate)
        .sort((a, b) => a.position - b.position)[0]
    : overTargetId?.startsWith("task:")
      ? tasks.find((task) => `task:${task.id}` === overTargetId)
      : undefined;
  const activeTask = dragPreview?.task;
  const overTaskPosition =
    activeTask && overTask
      ? (() => {
          const dayTasks = tasks
            .filter((task) => task.date === overTask.date)
            .sort((a, b) => a.position - b.position);
          const activeIndex = dayTasks.findIndex(
            (task) => task.id === activeTask.id,
          );
          const overIndex = dayTasks.findIndex(
            (task) => task.id === overTask.id,
          );
          return activeTask.date === overTask.date && activeIndex >= 0 && activeIndex < overIndex
            ? "after"
            : "before";
        })()
      : undefined;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={collisionDetection}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <div className="week-view" onKeyDown={handleKeyboardNavigation}>
        {weekDays.map((day) => {
          const date = formatDateKey(day);
          const dayTasks = tasks
            .filter((task) => task.date === date)
            .sort((a, b) => a.position - b.position);

          return (
            <DayColumn
              key={date}
              date={day}
              dragId={`day:${date}`}
              isDropTarget={destinationDate === date}
              tasks={dayTasks}
              onAddTask={(title, description, color) =>
                onAddTask(date, title, description, color)
              }
              onComplete={onComplete}
              onDelete={onDelete}
              editingTaskId={editingTaskId}
              onStartEdit={setEditingTaskId}
              onSaveChanges={handleSaveChanges}
              onCancelEdit={() => setEditingTaskId(null)}
              insertionTargetTaskId={overTask?.id}
              insertionPosition={overTaskPosition}
            />
          );
        })}
      </div>
      <DragOverlay
        dropAnimation={
          prefersReducedMotion
            ? null
            : { duration: 180, easing: "cubic-bezier(0.2, 0, 0, 1)" }
        }
      >
        {dragPreview && (
          <div
            className="task-drag-overlay"
            style={{
              width: dragPreview.width || undefined,
            }}
            aria-hidden="true"
          >
            <TaskCard
              task={dragPreview.task}
              onComplete={() => undefined}
              onDelete={() => undefined}
              onEdit={() => undefined}
            />
          </div>
        )}
      </DragOverlay>
    </DndContext>
  );
}

export default WeekView;
