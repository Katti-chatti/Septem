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

export function updateTask(
  tasks: Task[],
  taskId: string,
  title: string,
  description: string,
  color: TaskColor,
): Task[] {
  const trimmedTitle = title.trim();

  if (!trimmedTitle) {
    throw new Error("Task title cannot be empty");
  }

  const taskIndex = tasks.findIndex((task) => task.id === taskId);
  if (taskIndex === -1) return tasks;

  const updatedTasks = [...tasks];
  updatedTasks[taskIndex] = {
    ...tasks[taskIndex],
    title: trimmedTitle,
    description: description.trim(),
    color,
  };

  return updatedTasks;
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

function setDayPositions(tasks: Task[], date: string): Task[] {
  return tasks.map((task, position) => ({ ...task, date, position }));
}

export function reorderTasks(
  tasks: Task[],
  date: string,
  orderedTaskIds: string[],
): Task[] {
  const dayTasks = tasks
    .filter((task) => task.date === date)
    .sort((a, b) => a.position - b.position);
  const tasksById = new Map(dayTasks.map((task) => [task.id, task]));
  const orderedTasks = orderedTaskIds
    .map((taskId) => tasksById.get(taskId))
    .filter((task): task is Task => task !== undefined);

  for (const task of dayTasks) {
    if (!orderedTaskIds.includes(task.id)) {
      orderedTasks.push(task);
    }
  }

  const positionedTasks = setDayPositions(orderedTasks, date);
  const positionedById = new Map(
    positionedTasks.map((task) => [task.id, task]),
  );

  return tasks.map((task) => positionedById.get(task.id) ?? task);
}

export function moveTask(
  tasks: Task[],
  taskId: string,
  destinationDate: string,
  beforeTaskId?: string,
): Task[] {
  const movedTask = tasks.find((task) => task.id === taskId);
  if (!movedTask) return tasks;

  const sourceDate = movedTask.date;
  const sourceTasks = tasks
    .filter((task) => task.date === sourceDate && task.id !== taskId)
    .sort((a, b) => a.position - b.position);

  const destinationTasks = sourceDate === destinationDate
    ? sourceTasks
    : tasks
        .filter((task) => task.date === destinationDate)
        .sort((a, b) => a.position - b.position);

  const targetIndex = beforeTaskId
    ? destinationTasks.findIndex((task) => task.id === beforeTaskId)
    : -1;

  if (beforeTaskId && targetIndex < 0) return tasks;

  const insertionIndex = targetIndex < 0 ? destinationTasks.length : targetIndex;
  const updatedDestinationTasks = [...destinationTasks];
  updatedDestinationTasks.splice(insertionIndex, 0, {
    ...movedTask,
    date: destinationDate,
  });

  const updatedTasks = sourceDate === destinationDate
    ? reorderTasks(
        tasks,
        sourceDate,
        updatedDestinationTasks.map((task) => task.id),
      )
    : [
        ...tasks.filter(
          (task) => task.date !== sourceDate && task.date !== destinationDate,
        ),
        ...setDayPositions(sourceTasks, sourceDate),
        ...setDayPositions(updatedDestinationTasks, destinationDate),
      ];

  return updatedTasks;
}
