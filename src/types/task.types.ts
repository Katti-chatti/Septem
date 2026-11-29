export type TaskStatus = "ongoing" | "completed";
import type { TaskColor } from "../utils/taskColor";

export interface Task {
  id: string;
  title: string;
  description: string;
  color: TaskColor;
  status: TaskStatus;
  date: string;
  position: number;
}
