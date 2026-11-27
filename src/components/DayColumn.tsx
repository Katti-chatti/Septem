import type { Task } from "../types/task.types";
import { useState } from "react";
import TaskForm from "./TaskForm";
import { formatDateKey } from "../utils/dateUtils";
import TaskCard from "./TaskCard";
import "./DayColumn.css";
import type { TaskColor } from "../utils/taskColor";

interface DayColumnProps {
  date: Date;
  tasks: Task[];
  onAddTask: (title: string, description: string, color: TaskColor) => void;
  onComplete: (taskId: string) => void;
  onDelete: (taskId: string) => void;
}

function DayColumn({
  date,
  tasks,
  onAddTask,
  onComplete,
  onDelete,
}: DayColumnProps) {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="day-column">
      <h2>
        {date.toLocaleDateString("en-GB", {
          weekday: "long",
        })}
      </h2>

      <p>{date.toLocaleDateString("en-GB")}</p>

      <div className="task-list">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onComplete={onComplete}
            onDelete={onDelete}
          />
        ))}
      </div>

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
