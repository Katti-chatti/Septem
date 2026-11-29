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
  onReorder: (date: string, orderedTasks: Task[]) => void;
}

function WeekView({
  weekDays,
  tasks,
  onAddTask,
  onComplete,
  onDelete,
  onReorder,
}: WeekViewProps) {
  return (
    <div className="week-view">
      {weekDays.map((day) => {
        const dayTasks = tasks
          .filter((task) => task.date === formatDateKey(day))
          .sort((a, b) => a.position - b.position);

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
            onReorder={(orderedTasks) =>
              onReorder(formatDateKey(day), orderedTasks)
            }
          />
        );
      })}
    </div>
  );
}

export default WeekView;
