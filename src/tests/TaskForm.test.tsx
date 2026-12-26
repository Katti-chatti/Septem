import { fireEvent, render, screen, within } from "@testing-library/react";
import TaskForm from "../components/TaskForm";

describe("TaskForm add mode", () => {
  it("keeps the existing empty fields, default colour, date and action labels", () => {
    const onAddTask = vi.fn();

    render(
      <TaskForm
        date="2026-11-27"
        onAddTask={onAddTask}
        onCancel={vi.fn()}
      />,
    );

    expect(screen.getByText("Adding task for: 2026-11-27")).toBeInTheDocument();
    expect(screen.getByLabelText("Task title")).toHaveValue("");
    expect(screen.getByLabelText(/Description/)).toHaveValue("");
    expect(screen.getByRole("radio", { name: "White" })).toBeChecked();
    expect(screen.getByRole("button", { name: "Add task" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Cancel" })).toBeInTheDocument();
    expect(onAddTask).not.toHaveBeenCalled();
  });

  it("previews the selected colour without creating a task", () => {
    const onAddTask = vi.fn();
    const onCancel = vi.fn();

    render(
      <TaskForm
        date="2026-11-27"
        onAddTask={onAddTask}
        onCancel={onCancel}
      />,
    );

    const form = screen.getByRole("button", { name: "Add task" }).closest("form");
    expect(form).toHaveStyle({ backgroundColor: "#FFFFFF" });

    fireEvent.click(screen.getByRole("radio", { name: "Mint" }));

    expect(form).toHaveStyle({ backgroundColor: "#D9F3E5" });
    expect(onAddTask).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));

    expect(onCancel).toHaveBeenCalledOnce();
    expect(onAddTask).not.toHaveBeenCalled();
  });

  it("submits add-mode values and resets the form", () => {
    const onAddTask = vi.fn();

    render(
      <TaskForm
        date="2026-11-27"
        onAddTask={onAddTask}
        onCancel={vi.fn()}
      />,
    );

    fireEvent.change(screen.getByLabelText("Task title"), {
      target: { value: "  Study React  " },
    });
    fireEvent.change(screen.getByLabelText(/Description/), {
      target: { value: "  Practise hooks  " },
    });
    fireEvent.click(screen.getByRole("radio", { name: "Lavender" }));
    fireEvent.click(screen.getByRole("button", { name: "Add task" }));

    expect(onAddTask).toHaveBeenCalledWith(
      "  Study React  ",
      "  Practise hooks  ",
      "#E9DDFC",
    );
    expect(screen.getByLabelText("Task title")).toHaveValue("");
    expect(screen.getByLabelText(/Description/)).toHaveValue("");
    expect(screen.getByRole("radio", { name: "White" })).toBeChecked();
  });
});

describe("TaskForm edit mode", () => {
  const initialValues = {
    title: "Study React",
    description: "Practise hooks",
    color: "#E9DDFC" as const,
  };

  it("prepopulates editable values and shows edit action labels", () => {
    render(
      <TaskForm
        mode="edit"
        initialValues={initialValues}
        onSaveChanges={vi.fn(() => true)}
        onCancel={vi.fn()}
      />,
    );

    expect(screen.getByText("Editing task information")).toBeInTheDocument();
    expect(screen.getByLabelText("Task title")).toHaveValue("Study React");
    expect(screen.getByLabelText(/Description/)).toHaveValue("Practise hooks");
    expect(screen.getByRole("radio", { name: "Lavender" })).toBeChecked();
    expect(
      screen.getByRole("button", { name: "Save changes" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Cancel" })).toBeInTheDocument();
  });

  it("previews colour changes without saving the existing task", () => {
    const onSaveChanges = vi.fn(() => true);

    render(
      <TaskForm
        mode="edit"
        initialValues={initialValues}
        onSaveChanges={onSaveChanges}
        onCancel={vi.fn()}
      />,
    );

    const form = screen.getByLabelText("Task title").closest("form");
    expect(form).toHaveStyle({ backgroundColor: "#E9DDFC" });

    fireEvent.click(screen.getByRole("radio", { name: "Mint" }));

    expect(form).toHaveStyle({ backgroundColor: "#D9F3E5" });
    expect(onSaveChanges).not.toHaveBeenCalled();
  });

  it("retains the selected colour and draft when saving fails", () => {
    const onSaveChanges = vi.fn(() => false);

    render(
      <TaskForm
        mode="edit"
        initialValues={initialValues}
        onSaveChanges={onSaveChanges}
        onCancel={vi.fn()}
      />,
    );

    const form = screen.getByLabelText("Task title").closest("form");
    fireEvent.change(screen.getByLabelText("Task title"), {
      target: { value: "Updated task" },
    });
    fireEvent.click(screen.getByRole("radio", { name: "Mint" }));
    fireEvent.submit(form!);

    expect(onSaveChanges).toHaveBeenCalledWith(
      "Updated task",
      "Practise hooks",
      "#D9F3E5",
    );
    expect(screen.getByLabelText("Task title")).toHaveValue("Updated task");
    expect(screen.getByRole("radio", { name: "Mint" })).toBeChecked();
    expect(form).toHaveStyle({ backgroundColor: "#D9F3E5" });
  });

  it("submits trimmed edit values", () => {
    const onSaveChanges = vi.fn(() => true);

    render(
      <TaskForm
        mode="edit"
        initialValues={initialValues}
        onSaveChanges={onSaveChanges}
        onCancel={vi.fn()}
      />,
    );

    fireEvent.change(screen.getByLabelText("Task title"), {
      target: { value: "  Read React  " },
    });
    fireEvent.change(screen.getByLabelText(/Description/), {
      target: { value: "  Build an app  " },
    });
    fireEvent.click(screen.getByRole("radio", { name: "Mint" }));
    fireEvent.click(screen.getByRole("button", { name: "Save changes" }));

    expect(onSaveChanges).toHaveBeenCalledWith(
      "Read React",
      "Build an app",
      "#D9F3E5",
    );
  });

  it.each(["", "   "])(
    "does not submit an empty edit title and exposes an accessible error",
    (title) => {
      const onSaveChanges = vi.fn(() => true);
      render(
        <TaskForm
          mode="edit"
          initialValues={initialValues}
          onSaveChanges={onSaveChanges}
          onCancel={vi.fn()}
        />,
      );

      fireEvent.change(screen.getByLabelText("Task title"), {
        target: { value: title },
      });
      fireEvent.click(screen.getByRole("button", { name: "Save changes" }));

      const titleInput = screen.getByLabelText("Task title");
      const error = screen.getByRole("alert");
      expect(onSaveChanges).not.toHaveBeenCalled();
      expect(titleInput).toHaveAttribute("aria-invalid", "true");
      expect(titleInput).toHaveAttribute(
        "aria-describedby",
        error.getAttribute("id"),
      );
      expect(error).toHaveTextContent("Task title cannot be empty");
    },
  );

  it("cancels without submitting", () => {
    const onSaveChanges = vi.fn(() => true);
    const onCancel = vi.fn();

    render(
      <TaskForm
        mode="edit"
        initialValues={initialValues}
        onSaveChanges={onSaveChanges}
        onCancel={onCancel}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));

    expect(onCancel).toHaveBeenCalledOnce();
    expect(onSaveChanges).not.toHaveBeenCalled();
  });

  it("uses unique field and colour-group IDs alongside an add form", () => {
    const { container } = render(
      <>
        <TaskForm
          date="2026-11-27"
          onAddTask={vi.fn()}
          onCancel={vi.fn()}
        />
        <TaskForm
          mode="edit"
          initialValues={initialValues}
          onSaveChanges={vi.fn(() => true)}
          onCancel={vi.fn()}
        />
      </>,
    );

    const forms = container.querySelectorAll("form");
    const addForm = within(forms[0]);
    const editForm = within(forms[1]);
    const addTitle = addForm.getByLabelText("Task title");
    const editTitle = editForm.getByLabelText("Task title");

    expect(addTitle.id).not.toBe(editTitle.id);
    expect(addForm.getByLabelText(/Description/).id).not.toBe(
      editForm.getByLabelText(/Description/).id,
    );
    expect(
      addForm.getByRole("radio", { name: "White" }).getAttribute("name"),
    ).not.toBe(editForm.getByRole("radio", { name: "White" }).getAttribute("name"));
  });

  it("focuses the title input when opened in edit mode", () => {
    render(
      <TaskForm
        mode="edit"
        initialValues={initialValues}
        onSaveChanges={vi.fn(() => true)}
        onCancel={vi.fn()}
      />,
    );

    expect(screen.getByLabelText("Task title")).toHaveFocus();
  });
});
