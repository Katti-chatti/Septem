import "./WeekView.css";
import DayColumn from "./DayColumn";
import type { Task } from "../types/task.types";
import { formatDateKey } from "../utils/dateUtils";
import type { TaskColor } from "../utils/taskColor";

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
}

function WeekView({
  weekDays,
  tasks,
  onAddTask,
  onComplete,
  onDelete,
}: WeekViewProps) {
  return (
    <div className="week-view">
      {weekDays.map((day) => {
        const dayTasks = tasks.filter(
          (task) => task.date === formatDateKey(day),
        );

        return (
          <DayColumn
            key={formatDateKey(day)}
            date={day}
            tasks={dayTasks}
            onAddTask={(title, description, color) =>
              onAddTask(formatDateKey(day), title, description, color)
            }
            onComplete={onComplete}
            onDelete={onDelete}
          />
        );
      })}
    </div>
  );
}

export default WeekView;
