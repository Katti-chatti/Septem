import {
  createTask,
  completeTask,
  deleteTask,
  getCompletedTaskCount,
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
