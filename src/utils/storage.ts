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

    return JSON.parse(savedTasks) as Task[];
  } catch (error) {
    console.error("Failed to load tasks:", error);
    return [];
  }
}
