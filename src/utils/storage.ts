import type { Task } from "../types/task.types";

const STORAGE_KEY = "weekly-planner-tasks";

export function saveTasks(tasks: Task[]): void {
  try {
    const serializedTasks = JSON.stringify(tasks);

    localStorage.setItem(STORAGE_KEY, serializedTasks);
  } catch (error) {
    console.error("Failed to save tasks:", error);
    throw error;
  }
}

export function loadTasks(): Task[] {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY);

    if (!savedTasks) {
      return [];
    }

    const parsedTasks = JSON.parse(savedTasks) as Task[];
    const nextPositions: Record<string, number> = {};

    let needsMigration = false;

    const migratedTasks = parsedTasks.map((task) => {
      const nextPosition = nextPositions[task.date] ?? 0;

      if (typeof task.position === "number" && Number.isFinite(task.position)) {
        nextPositions[task.date] = Math.max(nextPosition, task.position + 1);

        return task;
      }

      needsMigration = true;
      nextPositions[task.date] = nextPosition + 1;

      return {
        ...task,
        position: nextPosition,
      };
    });

    if (needsMigration) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(migratedTasks));
      } catch (error) {
        console.error("Failed to migrate saved tasks:", error);
      }
    }

    return migratedTasks;
  } catch (error) {
    console.error("Failed to load tasks:", error);
    return [];
  }
}
