import { useState } from "react";
import type { Task } from "./types/task.types";
import { loadTasks, saveTasks } from "./utils/storage";
import WeekView from "./components/WeekView";
import WeekNavigation from "./components/WeekNavigation";
import {
  getMonday,
  getWeekDays,
  changeWeek,
  formatDateKey,
} from "./utils/dateUtils";
import {
  createTask,
  completeTask,
  deleteTask,
  getCompletedTaskCount,
} from "./utils/taskUtils";
import { downloadMonitoringReport } from "./utils/downloadReport";
import { logEvent } from "./utils/logger";
import "./App.css";
import type { TaskColor } from "./utils/taskColor";

function App() {
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks());
  const [currentWeek, setCurrentWeek] = useState(() => getMonday(new Date()));
  const [storageError, setStorageError] = useState<string | null>(null);

  const weekDays = getWeekDays(currentWeek);

  const tasksThisWeek = tasks.filter((task) =>
    weekDays.some((day) => formatDateKey(day) === task.date),
  );

  const currentTasks = tasksThisWeek.filter(
    (task) => task.status === "ongoing",
  ).length;

  const completedTasks = getCompletedTaskCount(tasksThisWeek);

  function updateTasks(updatedTasks: Task[]): boolean {
    try {
      saveTasks(updatedTasks);
      setTasks(updatedTasks);
      setStorageError(null);
      return true;
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "An unexpected error occurred while saving tasks.";

      logEvent("error", {
        action: "save_tasks",
        message,
      });

      setStorageError(message);
      return false;
    }
  }

  function handlePreviousWeek() {
    setCurrentWeek((current) => changeWeek(current, -1));
  }

  function handleNextWeek() {
    setCurrentWeek((current) => changeWeek(current, 1));
  }

  function handleToday() {
    setCurrentWeek(getMonday(new Date()));
  }

  function handleAddTask(
    date: string,
    title: string,
    description: string,
    color: TaskColor,
  ) {
    const dayTasks = tasks.filter((task) => task.date === date);

    const nextPosition =
      dayTasks.length > 0
        ? Math.max(...dayTasks.map((task) => task.position)) + 1
        : 0;

    const newTask = createTask(title, description, date, nextPosition, color);

    const updatedTasks = [...tasks, newTask];

    if (updateTasks(updatedTasks)) {
      logEvent("task_created", {
        taskId: newTask.id,
        title: newTask.title,
        date: newTask.date,
      });
    }
  }

  function handleCompleteTask(taskId: string) {
    const updatedTasks = completeTask(tasks, taskId);
    updateTasks(updatedTasks);
  }

  function handleDeleteTask(taskId: string) {
    const updatedTasks = deleteTask(tasks, taskId);

    if (updateTasks(updatedTasks)) {
      logEvent("task_deleted", { taskId });
    }
  }

  function handleReorderTasks(date: string, orderedTasks: Task[]) {
    const reorderedById = new Map(
      orderedTasks.map((task, index) => [
        task.id,
        { ...task, position: index },
      ]),
    );

    const updatedTasks = tasks.map((task) => {
      if (task.date !== date) {
        return task;
      }

      return reorderedById.get(task.id) ?? task;
    });

    updateTasks(updatedTasks);
  }

  return (
    <main className="app-container">
      <header className="app-header">
        <div className="brand">
          <h1>Septem</h1>
          <p>Your seven day planner</p>
        </div>

        <div className="task-summary">
          <div className="summary-item">
            <span>Current tasks</span>
            <strong>{currentTasks}</strong>
          </div>

          <div className="summary-item">
            <span>Completed</span>
            <strong>{completedTasks}</strong>
          </div>
        </div>

        <button
          type="button"
          onClick={downloadMonitoringReport}
          className="download-report-button"
        >
          Download monitoring log
        </button>
      </header>

      <WeekNavigation
        currentWeek={currentWeek}
        onPreviousWeek={handlePreviousWeek}
        onNextWeek={handleNextWeek}
        onToday={handleToday}
      />

      {storageError && (
        <p className="storage-error" role="alert">
          Unable to save your tasks: {storageError}
        </p>
      )}

      <WeekView
        weekDays={weekDays}
        tasks={tasks}
        onAddTask={handleAddTask}
        onComplete={handleCompleteTask}
        onDelete={handleDeleteTask}
        onReorder={handleReorderTasks}
      />
    </main>
  );
}

export default App;
