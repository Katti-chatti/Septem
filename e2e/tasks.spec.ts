import { test, expect } from "@playwright/test";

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
  await mondayColumn
    .getByRole("button", { name: "Delete Delete this task" })
    .click();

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
