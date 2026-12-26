import {
  createTask,
  completeTask,
  deleteTask,
  getCompletedTaskCount,
  moveTask,
  reorderTasks,
  updateTask,
} from "../utils/taskUtils";

import type { Task } from "../types/task.types";

describe("createTask", () => {
  it("should create a task with the correct properties", () => {
    const result = createTask(
      "Study React",
      "Practise components",
      "2026-11-27",
      0,
    );

    expect(result.title).toBe("Study React");
    expect(result.description).toBe("Practise components");
    expect(result.date).toBe("2026-11-27");
    expect(result.status).toBe("ongoing");
    expect(result.color).toBe("#FFFFFF");
    expect(result.id).toBeDefined();
  });

  // Testing that the title and description are trimmed of whitespace
  it("should trim whitespace from the title and description", () => {
    const result = createTask(
      "  Study React  ",
      "  Practise components  ",
      "2026-11-27",
      0,
    );

    expect(result.title).toBe("Study React");
    expect(result.description).toBe("Practise components");
  });

  it("should use the supplied task colour", () => {
    const result = createTask("Study React", "", "2026-11-27", 0, "#E9DDFC");

    expect(result.color).toBe("#E9DDFC");
  });

  it("should throw an error when the title is empty", () => {
    expect(() => createTask("", "", "2026-11-27", 0)).toThrow(
      "Task title cannot be empty",
    );
  });

  it("should throw an error when the title contains only whitespace", () => {
    expect(() => createTask("   ", "", "2026-11-27", 0)).toThrow(
      "Task title cannot be empty",
    );
  });
});

describe("updateTask", () => {
  const tasks: Task[] = [
    {
      id: "1",
      title: "Study React",
      description: "Practise hooks",
      status: "ongoing",
      date: "2026-11-27",
      color: "#FFFFFF",
      position: 0,
    },
    {
      id: "2",
      title: "Study TypeScript",
      description: "Review types",
      status: "completed",
      date: "2026-11-28",
      color: "#E9DDFC",
      position: 3,
    },
    {
      id: "3",
      title: "Other task",
      description: "",
      status: "ongoing",
      date: "2026-11-27",
      color: "#FFE2D5",
      position: 1,
    },
  ];

  it("updates the title", () => {
    const result = updateTask(tasks, "1", "Read React", "Practise hooks", "#FFFFFF");

    expect(result[0].title).toBe("Read React");
  });

  it("updates the description and colour", () => {
    const result = updateTask(tasks, "1", "Study React", "Build an app", "#D9F3E5");

    expect(result[0].description).toBe("Build an app");
    expect(result[0].color).toBe("#D9F3E5");
  });

  it("updates all editable properties and preserves task metadata", () => {
    const result = updateTask(tasks, "2", "Finish project", "Polish UI", "#DCEBFF");

    expect(result[1]).toEqual({
      ...tasks[1],
      title: "Finish project",
      description: "Polish UI",
      color: "#DCEBFF",
    });
    expect(result[1].status).toBe("completed");
  });

  it("leaves other tasks unchanged and preserves array order", () => {
    const result = updateTask(tasks, "2", "Finish project", "Polish UI", "#DCEBFF");

    expect(result.map((task) => task.id)).toEqual(["1", "2", "3"]);
    expect(result[0]).toBe(tasks[0]);
    expect(result[2]).toBe(tasks[2]);
  });

  it("does not mutate the original array or updated task", () => {
    const originalArray = [...tasks];
    const originalTask = { ...tasks[0] };

    const result = updateTask(tasks, "1", "Read React", "New description", "#E9DDFC");

    expect(result).not.toBe(tasks);
    expect(result[0]).not.toBe(tasks[0]);
    expect(tasks).toEqual(originalArray);
    expect(tasks[0]).toEqual(originalTask);
  });

  it("trims the title and description", () => {
    const result = updateTask(tasks, "1", "  Read React  ", "  Build an app  ", "#FFFFFF");

    expect(result[0].title).toBe("Read React");
    expect(result[0].description).toBe("Build an app");
  });

  it.each(["", "   "])("rejects an empty title %j", (title) => {
    expect(() => updateTask(tasks, "1", title, "Description", "#FFFFFF")).toThrow(
      "Task title cannot be empty",
    );
  });

  it("returns the original array when the task ID does not exist", () => {
    const result = updateTask(tasks, "missing", "New title", "Description", "#FFFFFF");

    expect(result).toBe(tasks);
  });
});

// Testing the function that marks a task as completed or uncompleted
describe("completeTask", () => {
  const tasks: Task[] = [
    {
      id: "1",
      title: "Study React",
      description: "Practise hooks",
      status: "ongoing",
      date: "2026-11-27",
      color: "#FFFFFF",
      position: 0,
    },
    {
      id: "2",
      title: "Study TypeScript",
      description: "",
      status: "completed",
      date: "2026-11-27",
      color: "#E9DDFC",
      position: 1,
    },
  ];

  it("should mark an ongoing task as completed", () => {
    const result = completeTask(tasks, "1");

    expect(result[0].status).toBe("completed");
  });

  it("should reopen a completed task", () => {
    const result = completeTask(tasks, "2");

    expect(result[1].status).toBe("ongoing");
  });

  it("should leave other tasks unchanged", () => {
    const result = completeTask(tasks, "1");

    expect(result[1]).toEqual(tasks[1]);
  });
});

// Testing the function that deletes a task
describe("deleteTask", () => {
  const tasks: Task[] = [
    {
      id: "1",
      title: "Study React",
      description: "Practise hooks",
      status: "ongoing",
      date: "2026-11-27",
      color: "#FFFFFF",
      position: 0,
    },
    {
      id: "2",
      title: "Study TypeScript",
      description: "",
      status: "completed",
      date: "2026-11-27",
      color: "#E9DDFC",
      position: 1,
    },
  ];

  it("should delete the selected task", () => {
    const result = deleteTask(tasks, "1");

    expect(result).toHaveLength(1);
    expect(result.some((task) => task.id === "1")).toBe(false);
  });

  it("should leave other tasks unchanged", () => {
    const result = deleteTask(tasks, "1");

    expect(result[0]).toEqual(tasks[1]);
  });

  it("should return the original tasks if the ID does not exist", () => {
    const result = deleteTask(tasks, "999");

    expect(result).toEqual(tasks);
  });
});

// Testing the count function
describe("getCompletedTaskCount", () => {
  const tasks: Task[] = [
    {
      id: "1",
      title: "Study React",
      description: "",
      status: "completed",
      date: "2026-11-27",
      color: "#FFFFFF",
      position: 0,
    },
    {
      id: "2",
      title: "Study TypeScript",
      description: "",
      status: "ongoing",
      date: "2026-11-27",
      color: "#E9DDFC",
      position: 1,
    },
    {
      id: "3",
      title: "Practise testing",
      description: "",
      status: "completed",
      date: "2026-11-27",
      color: "#FFE2D5",
      position: 2,
    },
  ];

  it("should count completed tasks correctly", () => {
    expect(getCompletedTaskCount(tasks)).toBe(2);
  });

  it("should return zero when no tasks are completed", () => {
    const ongoingTasks = tasks.map((task) => ({
      ...task,
      status: "ongoing" as const,
    }));

    expect(getCompletedTaskCount(ongoingTasks)).toBe(0);
  });

  it("should return zero when the task list is empty", () => {
    expect(getCompletedTaskCount([])).toBe(0);
  });
});

describe("moveTask", () => {
  const tasks: Task[] = [
    {
      id: "source-1",
      title: "Source one",
      description: "Keep this description",
      status: "completed",
      date: "2026-11-23",
      color: "#E9DDFC",
      position: 0,
    },
    {
      id: "source-2",
      title: "Source two",
      description: "",
      status: "ongoing",
      date: "2026-11-23",
      color: "#FFFFFF",
      position: 1,
    },
    {
      id: "destination-1",
      title: "Destination one",
      description: "Existing task",
      status: "ongoing",
      date: "2026-11-24",
      color: "#FFE2D5",
      position: 0,
    },
    {
      id: "unrelated",
      title: "Unrelated task",
      description: "Must remain untouched",
      status: "ongoing",
      date: "2026-11-25",
      color: "#D9F3E5",
      position: 3,
    },
  ];

  it("moves before the target, renumbers both days, and preserves other properties", () => {
    const result = moveTask(tasks, "source-1", "2026-11-24", "destination-1");
    const movedTask = result.find((task) => task.id === "source-1");

    expect(movedTask).toEqual({
      ...tasks[0],
      date: "2026-11-24",
      position: 0,
    });
    expect(result.filter((task) => task.date === "2026-11-23")).toEqual([
      { ...tasks[1], position: 0 },
    ]);
    expect(result.filter((task) => task.date === "2026-11-24")).toEqual([
      { ...tasks[0], date: "2026-11-24", position: 0 },
      { ...tasks[2], position: 1 },
    ]);
    expect(result.find((task) => task.id === "unrelated")).toBe(tasks[3]);
  });

  it("appends to an empty destination with position zero", () => {
    const result = moveTask(tasks, "source-1", "2026-11-26");
    expect(result.find((task) => task.id === "source-1")).toEqual({
      ...tasks[0],
      date: "2026-11-26",
      position: 0,
    });
    expect(result.filter((task) => task.date === "2026-11-23").map((task) => task.position)).toEqual([0]);
  });

  it("appends to the end of a populated destination when there is no task target", () => {
    const result = moveTask(tasks, "source-1", "2026-11-24");
    expect(result.filter((task) => task.date === "2026-11-24")).toEqual([
      { ...tasks[2], position: 0 },
      { ...tasks[0], date: "2026-11-24", position: 1 },
    ]);
  });

  it("reorders within the same day and keeps positions contiguous", () => {
    const result = moveTask(tasks, "source-2", "2026-11-23", "source-1");
    expect(result
      .filter((task) => task.date === "2026-11-23")
      .sort((a, b) => a.position - b.position)).toEqual([
      { ...tasks[1], position: 0 },
      { ...tasks[0], position: 1 },
    ]);
  });

  it("returns the original tasks if the task or target does not exist", () => {
    expect(moveTask(tasks, "missing", "2026-11-24")).toBe(tasks);
    expect(moveTask(tasks, "source-1", "2026-11-24", "missing")).toBe(tasks);
  });
});

describe("reorderTasks", () => {
  it("sets contiguous positions for the specified date and leaves other dates untouched", () => {
    const tasks: Task[] = [
      { id: "a", title: "A", description: "", status: "ongoing", date: "2026-11-23", color: "#FFFFFF", position: 4 },
      { id: "other", title: "Other", description: "", status: "ongoing", date: "2026-11-24", color: "#FFFFFF", position: 8 },
      { id: "b", title: "B", description: "", status: "completed", date: "2026-11-23", color: "#E9DDFC", position: 9 },
    ];

    const result = reorderTasks(tasks, "2026-11-23", ["b", "a"]);
    expect(result).toEqual([
      { ...tasks[0], position: 1 },
      tasks[1],
      { ...tasks[2], position: 0 },
    ]);
  });
});
