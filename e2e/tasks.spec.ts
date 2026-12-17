import { test, expect } from "@playwright/test";

async function addTask(page: import("@playwright/test").Page, day: string, title: string) {
  const column = page.locator(".day-column").filter({
    has: page.getByRole("heading", { name: day }),
  });
  await column.getByRole("button", { name: /add task/i }).click();
  await column.getByLabel("Task title").fill(title);
  await column.locator('button[type="submit"]').click();
}

async function dragTaskTo(page: import("@playwright/test").Page, title: string, x: number, y: number) {
  const task = page.locator(".task-card").filter({
    has: page.getByRole("heading", { name: title }),
  });
  const box = await task.boundingBox();
  if (!box) throw new Error(`Could not find task card: ${title}`);

  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(x, y, { steps: 15 });
  await page.mouse.up();
}

// Create a task
test("user can create a task", async ({ page }) => {
  await page.goto("/");

  // Find Monday's column
  const mondayColumn = page
    .locator(".day-column")
    .filter({ has: page.getByRole("heading", { name: "Monday" }) });

  // 1. Open the task form
  await mondayColumn.getByRole("button", { name: /add task/i }).click();

  // 2. Fill in the task details
  await mondayColumn.getByLabel("Task title").fill("Study React");

  await mondayColumn
    .getByLabel("Description")
    .fill("Practise React testing with Playwright");

  // 3. Submit the form
  await mondayColumn.locator('button[type="submit"]').click();

  // 4. Verify that the task appears
  await expect(
    mondayColumn.getByRole("heading", { name: "Study React" }),
  ).toBeVisible();

  await expect(
    mondayColumn.getByText("Practise React testing with Playwright"),
  ).toBeVisible();
});

// Complete a task
test("user can complete a task", async ({ page }) => {
  await page.goto("/");

  const mondayColumn = page
    .locator(".day-column")
    .filter({ has: page.getByRole("heading", { name: "Monday" }) });

  // Open the task form
  await mondayColumn.getByRole("button", { name: /add task/i }).click();

  // Create a task
  await mondayColumn.getByLabel("Task title").fill("Finish assignment");
  await mondayColumn.locator('button[type="submit"]').click();

  // Mark the task as completed
  await mondayColumn
    .getByRole("checkbox", { name: "Mark Finish assignment as completed" })
    .check();

  // Verify that the checkbox is checked
  await expect(
    mondayColumn.getByRole("checkbox", {
      name: "Mark Finish assignment as completed",
    }),
  ).toBeChecked();
});

// Delete a task
test("user can delete a task", async ({ page }) => {
  await page.goto("/");

  const mondayColumn = page
    .locator(".day-column")
    .filter({ has: page.getByRole("heading", { name: "Monday" }) });

  // Open the task form
  await mondayColumn.getByRole("button", { name: /add task/i }).click();

  // Create a task
  await mondayColumn.getByLabel("Task title").fill("Delete this task");
  await mondayColumn.locator('button[type="submit"]').click();

  // Verify that the task exists
  await expect(
    mondayColumn.getByRole("heading", { name: "Delete this task" }),
  ).toBeVisible();

  // Delete the task
  await mondayColumn.locator(".delete-task-button").click();

  // Verify that the task is gone
  await expect(
    mondayColumn.getByRole("heading", { name: "Delete this task" }),
  ).toHaveCount(0);
});

// Verify that tasks persist after a page refresh
test("tasks remain after refreshing the page", async ({ page }) => {
  await page.goto("/");

  const mondayColumn = page
    .locator(".day-column")
    .filter({ has: page.getByRole("heading", { name: "Monday" }) });

  await mondayColumn.getByRole("button", { name: /add task/i }).click();

  await mondayColumn.getByLabel("Task title").fill("Persistent task");

  await mondayColumn.locator('button[type="submit"]').click();

  await expect(
    mondayColumn.getByRole("heading", { name: "Persistent task" }),
  ).toBeVisible();

  // Refresh the browser
  await page.reload();

  // Verify that the task is still there
  const refreshedMondayColumn = page
    .locator(".day-column")
    .filter({ has: page.getByRole("heading", { name: "Monday" }) });

  await expect(
    refreshedMondayColumn.getByRole("heading", {
      name: "Persistent task",
    }),
  ).toBeVisible();
});

// Verify that a user can choose a colour for a task
test("user can choose a colour for a task", async ({ page }) => {
  await page.goto("/");

  const mondayColumn = page
    .locator(".day-column")
    .filter({ has: page.getByRole("heading", { name: "Monday" }) });

  // Open the task form
  await mondayColumn.getByRole("button", { name: /add task/i }).click();

  // Enter a task title
  await mondayColumn.getByLabel("Task title").fill("Colourful task");

  // Select Lavender
  await mondayColumn.locator('label[title="Lavender"]').click();
  await expect(
    mondayColumn.getByRole("radio", { name: "Lavender" }),
  ).toBeChecked();

  // Submit the task
  await mondayColumn.locator('button[type="submit"]').click();

  // Find the created task card
  const taskCard = mondayColumn
    .locator(".task-card")
    .filter({ has: page.getByRole("heading", { name: "Colourful task" }) });

  // Verify that the selected colour was applied
  await expect(taskCard).toHaveCSS("background-color", "rgb(233, 221, 252)");
});

// Verify that tasks can be reordered using drag and drop
test("user can reorder tasks within a day", async ({ page }) => {
  await page.goto("/");

  const mondayColumn = page
    .locator(".day-column")
    .filter({ has: page.getByRole("heading", { name: "Monday" }) });

  // Create the first task
  await mondayColumn.getByRole("button", { name: /add task/i }).click();
  await mondayColumn.getByLabel("Task title").fill("First task");
  await mondayColumn.locator('button[type="submit"]').click();

  // Create the second task
  await mondayColumn.getByRole("button", { name: /add task/i }).click();
  await mondayColumn.getByLabel("Task title").fill("Second task");
  await mondayColumn.locator('button[type="submit"]').click();

  // Find the task cards
  const firstTask = mondayColumn
    .locator(".task-card")
    .filter({ has: page.getByRole("heading", { name: "First task" }) });

  const secondTask = mondayColumn
    .locator(".task-card")
    .filter({ has: page.getByRole("heading", { name: "Second task" }) });

  // Get the positions of both task cards
  const firstBox = await firstTask.boundingBox();
  const secondBox = await secondTask.boundingBox();

  if (!firstBox || !secondBox) {
    throw new Error("Could not find task card positions");
  }

  // Start dragging from the centre of the second task
  await page.mouse.move(
    secondBox.x + secondBox.width / 2,
    secondBox.y + secondBox.height / 2,
  );

  await page.mouse.down();

  // Move gradually towards the first task
  await page.mouse.move(
    firstBox.x + firstBox.width / 2,
    firstBox.y + firstBox.height / 2,
    { steps: 15 },
  );

  await page.mouse.up();

  // Verify the new order
  const taskTitles = mondayColumn.locator(".task-list .task-card h3");

  await expect(taskTitles).toHaveText(["Second task", "First task"]);

  // Refresh the page
  await page.reload();

  // Verify that the new order persists
  const refreshedMondayColumn = page
    .locator(".day-column")
    .filter({ has: page.getByRole("heading", { name: "Monday" }) });

  await expect(
    refreshedMondayColumn.locator(".task-list .task-card h3"),
  ).toHaveText(["Second task", "First task"]);
});

test("moving a task below the last task preserves the new order after reload", async ({ page }) => {
  await page.goto("/");
  await addTask(page, "Monday", "Task 1");
  await addTask(page, "Monday", "Task 2");
  await addTask(page, "Monday", "Task 3");

  const monday = page.locator(".day-column").filter({
    has: page.getByRole("heading", { name: "Monday" }),
  });
  const task3 = monday.locator(".task-card").filter({
    has: page.getByRole("heading", { name: "Task 3" }),
  });
  const task3Box = await task3.boundingBox();
  if (!task3Box) throw new Error("Could not find Task 3 card");

  await dragTaskTo(
    page,
    "Task 2",
    task3Box.x + task3Box.width / 2,
    task3Box.y + task3Box.height - 2,
  );

  const taskTitles = monday.locator(".task-list .task-card h3");
  await expect(taskTitles).toHaveText(["Task 1", "Task 3", "Task 2"]);

  await page.reload();
  const refreshedMonday = page.locator(".day-column").filter({
    has: page.getByRole("heading", { name: "Monday" }),
  });
  await expect(refreshedMonday.locator(".task-list .task-card h3")).toHaveText([
    "Task 1",
    "Task 3",
    "Task 2",
  ]);
});

test("user can move a task before a task in another day", async ({ page }) => {
  await page.goto("/");
  await addTask(page, "Monday", "Move before target");
  await addTask(page, "Tuesday", "Tuesday target");

  const target = page.locator(".task-card").filter({
    has: page.getByRole("heading", { name: "Tuesday target" }),
  });
  const targetBox = await target.boundingBox();
  if (!targetBox) throw new Error("Could not find destination task card");

  await dragTaskTo(
    page,
    "Move before target",
    targetBox.x + targetBox.width / 2,
    targetBox.y + targetBox.height / 2,
  );

  const tuesday = page.locator(".day-column").filter({
    has: page.getByRole("heading", { name: "Tuesday" }),
  });
  await expect(tuesday.locator(".task-list h3")).toHaveText([
    "Move before target",
    "Tuesday target",
  ]);
  await expect(
    page.locator(".day-column").filter({
      has: page.getByRole("heading", { name: "Monday" }),
    }).locator(".task-list h3"),
  ).toHaveCount(0);

  await page.reload();
  await expect(tuesday.locator(".task-list h3")).toHaveText([
    "Move before target",
    "Tuesday target",
  ]);
});

test("user can drop a task into an empty day column", async ({ page }) => {
  await page.goto("/");
  await addTask(page, "Monday", "Move to empty day");

  const wednesday = page.locator(".day-column").filter({
    has: page.getByRole("heading", { name: "Wednesday" }),
  });
  const targetBox = await wednesday.boundingBox();
  if (!targetBox) throw new Error("Could not find empty destination column");

  await dragTaskTo(
    page,
    "Move to empty day",
    targetBox.x + targetBox.width / 2,
    targetBox.y + targetBox.height / 2,
  );

  await expect(wednesday.locator(".task-list h3")).toHaveText([
    "Move to empty day",
  ]);
  await expect(wednesday.locator(".task-card")).toHaveAttribute(
    "style",
    /background-color/,
  );
});

test("dropping in the general area of a populated day appends the task", async ({ page }) => {
  await page.goto("/");
  await addTask(page, "Monday", "Append by column drop");
  await addTask(page, "Tuesday", "Existing first");
  await addTask(page, "Tuesday", "Existing second");

  const tuesday = page.locator(".day-column").filter({
    has: page.getByRole("heading", { name: "Tuesday" }),
  });
  const columnBox = await tuesday.boundingBox();
  if (!columnBox) throw new Error("Could not find populated destination column");

  await dragTaskTo(
    page,
    "Append by column drop",
    columnBox.x + columnBox.width / 2,
    columnBox.y + columnBox.height - 18,
  );

  await expect(tuesday.locator(".task-list h3")).toHaveText([
    "Existing first",
    "Existing second",
    "Append by column drop",
  ]);
});

test("keyboard dragging can move a task between day columns", async ({ page }) => {
  await page.goto("/");
  await addTask(page, "Monday", "Keyboard move");
  await addTask(page, "Tuesday", "Keyboard target");

  const monday = page.locator(".day-column").filter({
    has: page.getByRole("heading", { name: "Monday" }),
  });
  const draggable = monday.locator(".task-list > div").first();
  await draggable.focus();
  await page.keyboard.press("Space");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Space");

  const tuesday = page.locator(".day-column").filter({
    has: page.getByRole("heading", { name: "Tuesday" }),
  });
  await expect(tuesday.locator(".task-list h3")).toHaveText([
    "Keyboard move",
    "Keyboard target",
  ]);
});

test("failed task saves leave a dragged task in its previous day", async ({ page }) => {
  await page.goto("/");
  await addTask(page, "Monday", "Task with failed move");
  await page.evaluate(() => {
    const originalSetItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (key === "weekly-planner-tasks") throw new Error("Storage unavailable");
      return originalSetItem.call(this, key, value);
    };
  });

  const tuesday = page.locator(".day-column").filter({
    has: page.getByRole("heading", { name: "Tuesday" }),
  });
  const targetBox = await tuesday.boundingBox();
  if (!targetBox) throw new Error("Could not find destination day column");
  await dragTaskTo(
    page,
    "Task with failed move",
    targetBox.x + targetBox.width / 2,
    targetBox.y + targetBox.height / 2,
  );

  await expect(page.getByRole("alert")).toContainText("Storage unavailable");
  await expect(
    page.locator(".day-column").filter({
      has: page.getByRole("heading", { name: "Monday" }),
    }).locator(".task-list h3"),
  ).toHaveText(["Task with failed move"]);
  await expect(tuesday.locator(".task-list h3")).toHaveCount(0);
});
