import { beforeEach, describe, expect, it, vi } from "vitest";
import { loadTasks, saveTasks } from "../utils/storage";
import type { Task } from "../types/task.types";

const sampleTasks: Task[] = [
  {
    id: "1",
    title: "Study React",
    description: "Practise hooks",
    status: "ongoing",
    date: "2026-11-27",
    color: "#FFFFFF",
    position: 0,
  },
];

beforeEach(() => {
  localStorage.clear();
});

// Testing the function that saves tasks to localStorage
describe("saveTasks", () => {
  it("should save tasks to localStorage", () => {
    saveTasks(sampleTasks);

    const savedTasks = localStorage.getItem("weekly-planner-tasks");

    expect(savedTasks).not.toBeNull();
    expect(JSON.parse(savedTasks!)).toEqual(sampleTasks);
  });

  it("should throw an error when localStorage fails", () => {
    const setItemSpy = vi
      .spyOn(Storage.prototype, "setItem")
      .mockImplementation(() => {
        throw new Error("Storage unavailable");
      });

    expect(() => saveTasks(sampleTasks)).toThrow("Storage unavailable");

    setItemSpy.mockRestore();
  });
});

// Testing the function that loads tasks from localStorage
describe("loadTasks", () => {
  it("should load saved tasks from localStorage", () => {
    localStorage.setItem("weekly-planner-tasks", JSON.stringify(sampleTasks));

    const result = loadTasks();

    expect(result).toEqual(sampleTasks);
  });

  it("should return an empty array when no tasks are saved", () => {
    const result = loadTasks();

    expect(result).toEqual([]);
  });

  it("should throw an error when localStorage fails", () => {
    const setItemSpy = vi
      .spyOn(Storage.prototype, "setItem")
      .mockImplementation(() => {
        throw new Error("Storage unavailable");
      });

    expect(() => saveTasks(sampleTasks)).toThrow("Storage unavailable");

    setItemSpy.mockRestore();
  });

  it("should return an empty array when saved data is invalid JSON", () => {
    localStorage.setItem("weekly-planner-tasks", "invalid-json");

    const result = loadTasks();

    expect(result).toEqual([]);
  });
});
