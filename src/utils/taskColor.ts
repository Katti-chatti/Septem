export const TASK_COLORS = [
  { name: "White", value: "#FFFFFF" },
  { name: "Lavender", value: "#E9DDFC" },
  { name: "Peach", value: "#FFE2D5" },
  { name: "Mint", value: "#D9F3E5" },
  { name: "Baby blue", value: "#DCEBFF" },
  { name: "Pink", value: "#FCE4EC" },
  { name: "Butter yellow", value: "#FFF1C9" },
  { name: "Soft teal", value: "#DDF0F0" },
] as const;

export type TaskColor = (typeof TASK_COLORS)[number]["value"];

export const DEFAULT_TASK_COLOR: TaskColor = "#FFFFFF";
