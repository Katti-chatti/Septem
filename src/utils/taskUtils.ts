import type { Task } from "../types/task.types";
import type { TaskColor } from "./taskColor";
import { DEFAULT_TASK_COLOR } from "./taskColor";

export function createTask(
  title: string,
  description: string,
  date: string,
  position: number,
  color: TaskColor = DEFAULT_TASK_COLOR,
): Task {
  const trimmedTitle = title.trim();

  if (!trimmedTitle) {
    throw new Error("Task title cannot be empty");
  }

  return {
    id: crypto.randomUUID(),
    title: trimmedTitle,
    description: description.trim(),
    status: "ongoing",
    date,
    color,
    position,
  };
}

export function completeTask(tasks: Task[], taskId: string): Task[] {
  return tasks.map((task) =>
    task.id === taskId
      ? {
          ...task,
          status: task.status === "completed" ? "ongoing" : "completed",
        }
      : task,
  );
}

export function deleteTask(tasks: Task[], taskId: string): Task[] {
  return tasks.filter((task) => task.id !== taskId);
}

export function getCompletedTaskCount(tasks: Task[]): number {
  return tasks.filter((task) => task.status === "completed").length;
}
