import { useEffect, useId, useRef, useState } from "react";
import { TASK_COLORS, DEFAULT_TASK_COLOR } from "../utils/taskColor";
import type { TaskColor } from "../utils/taskColor";
import "./TaskForm.css";

interface TaskFormInitialValues {
  title: string;
  description: string;
  color: TaskColor;
}

interface TaskFormBaseProps {
  onCancel: () => void;
}

type TaskFormProps = TaskFormBaseProps &
  (
    | {
        mode?: "add";
        date: string;
        onAddTask: (
          title: string,
          description: string,
          color: TaskColor,
        ) => void;
        initialValues?: never;
        onSaveChanges?: never;
      }
    | {
        mode: "edit";
        initialValues: TaskFormInitialValues;
        onSaveChanges: (
          title: string,
          description: string,
          color: TaskColor,
        ) => boolean;
        date?: never;
        onAddTask?: never;
      }
  );

function TaskForm(props: TaskFormProps) {
  const formId = useId();
  const titleInputRef = useRef<HTMLInputElement>(null);
  const isEditMode = props.mode === "edit";
  const [title, setTitle] = useState(() =>
    isEditMode ? props.initialValues.title : "",
  );
  const [description, setDescription] = useState(() =>
    isEditMode ? props.initialValues.description : "",
  );
  const [color, setColor] = useState<TaskColor>(() =>
    isEditMode ? props.initialValues.color : DEFAULT_TASK_COLOR,
  );
  const [titleError, setTitleError] = useState(false);
  const titleInputId = `${formId}-task-title`;
  const descriptionInputId = `${formId}-task-description`;
  const titleErrorId = `${formId}-task-title-error`;

  useEffect(() => {
    if (isEditMode) {
      titleInputRef.current?.focus();
    }
  }, [isEditMode]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim()) {
      setTitleError(true);
      titleInputRef.current?.focus();
      return;
    }

    setTitleError(false);

    if (isEditMode) {
      props.onSaveChanges(title.trim(), description.trim(), color);
      return;
    }

    props.onAddTask(title, description, color);
    setTitle("");
    setDescription("");
    setColor(DEFAULT_TASK_COLOR);
  }

  return (
    <form
      className="task-form"
      style={{ backgroundColor: color }}
      onSubmit={handleSubmit}
      onPointerDown={(event) => event.stopPropagation()}
      onKeyDown={(event) => event.stopPropagation()}
    >
      {isEditMode ? (
        <p className="task-form-date">Editing task information</p>
      ) : (
        <p className="task-form-date">Adding task for: {props.date}</p>
      )}

      <label className="task-form-label" htmlFor={titleInputId}>
        Task title
      </label>
      <input
        ref={titleInputRef}
        id={titleInputId}
        className="task-form-input"
        type="text"
        autoComplete="off"
        placeholder="Give your task a name..."
        value={title}
        onChange={(event) => {
          setTitle(event.target.value);
          if (event.target.value.trim()) setTitleError(false);
        }}
        aria-invalid={titleError}
        aria-describedby={titleError ? titleErrorId : undefined}
      />
      {titleError && (
        <p id={titleErrorId} className="task-form-error" role="alert">
          Task title cannot be empty.
        </p>
      )}

      <label className="task-form-label" htmlFor={descriptionInputId}>
        Description <span>(optional)</span>
      </label>
      <textarea
        id={descriptionInputId}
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
                name={`${formId}-task-color`}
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
          {isEditMode ? "Save changes" : "Add task"}
        </button>
        <button
          type="button"
          className="task-cancel-button"
          onClick={props.onCancel}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default TaskForm;
