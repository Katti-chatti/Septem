import { useState } from "react";
import { TASK_COLORS, DEFAULT_TASK_COLOR } from "../utils/taskColor";
import type { TaskColor } from "../utils/taskColor";
import "./TaskForm.css";

interface TaskFormProps {
  date: string;
  onAddTask: (title: string, description: string, color: TaskColor) => void;
  onCancel: () => void;
}

function TaskForm({ date, onAddTask, onCancel }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState<TaskColor>(DEFAULT_TASK_COLOR);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim()) {
      return;
    }

    onAddTask(title, description, color);

    setTitle("");
    setDescription("");
    setColor(DEFAULT_TASK_COLOR);
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <p className="task-form-date">Adding task for: {date}</p>

      <label className="task-form-label" htmlFor="task-title">
        Task title
      </label>
      <input
        id="task-title"
        className="task-form-input"
        type="text"
        autoComplete="off"
        placeholder="Give your task a name..."
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />

      <label className="task-form-label" htmlFor="task-description">
        Description <span>(optional)</span>
      </label>
      <textarea
        id="task-description"
        className="task-form-input task-form-textarea"
        autoComplete="off"
        placeholder="Add a little more detail..."
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />

      <fieldset className="task-color-picker">
        <legend>Task colour</legend>

        <div className="task-color-options">
          {TASK_COLORS.map((taskColor) => (
            <label key={taskColor.value} title={taskColor.name}>
              <input
                type="radio"
                name="task-color"
                value={taskColor.value}
                checked={color === taskColor.value}
                onChange={() => setColor(taskColor.value)}
                aria-label={taskColor.name}
              />
              <span
                className="task-color-swatch"
                style={{ backgroundColor: taskColor.value }}
              />
              <span className="sr-only">{taskColor.name}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="task-form-actions">
        <button type="submit" className="task-submit-button">
          Add task
        </button>
        <button type="button" className="task-cancel-button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default TaskForm;
