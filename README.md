# Septem – Your Weekly Planner

A simple and responsive weekly task planner built with React and TypeScript. Septem helps users organize their week, manage tasks, and keep track of their progress from Monday to Sunday. Septem is the Latin word for the number seven, and we have seven days in a week.

The project was developed as part of a course assignment focusing on frontend development, automated testing, CI/CD, logging, and monitoring.

## Live Demo

Try Septem here:

**[https://septemplanner.onrender.com/](https://septemplanner.onrender.com/)**

## Features

- **Weekly overview:** View tasks organized into seven daily columns, Monday through Sunday.
- **Task management:** Create, complete, reopen, edit, and delete tasks.
- **Task descriptions:** Add additional information to individual tasks.
- **Inline task editing:** Edit a task's title, description, and colour within its day column. Save or cancel the draft; ongoing and completed tasks remain in their original day and position, with their ID and completion status preserved. Successfully saved changes are persisted in localStorage. If saving fails, the editor stays open with the draft.
- **Live colour previews:** Add and Edit forms immediately preview the selected task colour across the full rounded form card. Previewing does not create, update, or save a task; Cancel discards the draft, while Add or Save commits the selected colour through the existing storage flow.
- **Task colours:** Choose from Septem's existing pastel palette for each task.
- **Compact task cards:** The task title and description stay prominent, with Delete above Edit in a compact vertical action area.
- **Drag and drop:** Reorder tasks within a day or move tasks between days. Dropping on a task inserts before it; dropping elsewhere in a day appends the task, including when the day is empty.
- **Keyboard drag and drop:** Start and finish a drag with the keyboard, use the arrow keys to navigate, and move tasks between days.
- **Persistent task order:** Task positions are saved in localStorage and restored after refreshing the page.
- **Week navigation:** Navigate between weeks or return to the current week.
- **Task summaries:** See the number of ongoing and completed tasks for the selected week.
- **Persistent storage:** Tasks are saved in localStorage and remain available after refreshing the page.
- **Responsive design:** Day columns adapt to the available screen space and use wider columns when the planner has room. The layout supports desktop, tablet, and mobile screens, with horizontal scrolling where needed.
- **Monitoring report:** Download a `log.txt` file containing monitoring metrics and event history.

Drag and drop is implemented with `@dnd-kit/core` sensors and `DndContext`, `@dnd-kit/sortable`'s `SortableContext` and `useSortable`, and `@dnd-kit/utilities` for transforms. Each day is a droppable container; task movement and contiguous position updates are handled by the task utilities before the updated task list is saved to localStorage.

## Accessibility

Recent accessibility work was guided by WCAG 2.2 AA contrast and target-size requirements. This describes the improvements made; it is not a claim that every WCAG criterion or audit passes.

- Darker complementary purple and muted text colors improve contrast for headings, labels, navigation, and buttons while keeping the pastel task colors.
- Keyboard focus indicators are provided for navigation, buttons, form controls, task checkboxes, and task color choices.
- Task cards provide keyboard-accessible Edit and Delete actions with task-specific accessible names and visible focus indicators. The actions are stacked vertically, with Delete above Edit.
- Task checkboxes have a 24 × 24 CSS pixel hit area with a smaller visible control. Primary buttons and task color choices use larger touch areas where practical.
- The selected task color has a checkmark indicator, so selection is not shown by color alone.
- Completed cards use a muted background while keeping task text readable; completion is also shown by the checked checkbox and struck-through title.
- Dragging displays a task overlay, highlights the destination day, and shows insertion or empty-day feedback.
- Responsive layouts and enlarged control hit areas support touch use on mobile, tablet, and desktop.

The Playwright suite includes a keyboard drag-and-drop test. It does not currently include automated contrast-ratio, focus-appearance, responsive viewport, or touch-target-size assertions. No current Lighthouse score is documented here.

## Security

The live production response for the Render demo was checked on 2026-12-21. It currently returns these headers:

- **Content-Security-Policy:** `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; require-trusted-types-for 'script'`. This restricts script and other resource sources, blocks plugins and framing, and requires Trusted Types for script-related DOM injection sinks in supporting browsers. The policy permits inline styles through `style-src 'unsafe-inline'`.
- **Cross-Origin-Opener-Policy:** `same-origin`. This separates the page's browsing context group from cross-origin documents.

`require-trusted-types-for 'script'` is a directive in the CSP header, not a separate response header. The repository does not contain the Render header configuration; the values above were verified from the live response.

Task titles and descriptions are rendered as ordinary React text in `TaskCard`, rather than injected as HTML. The application source does not use `innerHTML`, `outerHTML`, `insertAdjacentHTML`, or `dangerouslySetInnerHTML`, and it does not define a custom Trusted Types policy.

## HTML metadata

`index.html` sets the document language to English, a viewport for responsive sizing, a page title, and a meta description. It also declares the light color scheme and pastel theme color, links the ICO and 16 × 16 / 32 × 32 PNG favicons, and links an Apple touch icon. Open Graph title, description, type, and URL metadata are present as well.

## Technologies

- React
- TypeScript
- Vite
- CSS
- localStorage
- Vitest
- Playwright
- dnd-kit
- GitHub Actions

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/Katti-chatti/Septem.git
```

Navigate to the project folder:

```bash
cd septem
```

Install dependencies:

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Testing

Septem uses Vitest for unit testing and Playwright for end-to-end testing.

### Unit tests – Vitest

Run the unit tests:

```bash
npm run test -- --run
```

The unit tests cover:

- Task creation and validation.
- Task completion and reopening.
- Task deletion.
- Completed task counting.
- Task reordering and cross-day moves, including contiguous positions and preservation of unrelated task properties.
- Updating task titles, descriptions, and colours while preserving task metadata and completion status.
- Date and week calculations.
- Saving and loading tasks.
- Empty and invalid input, including edit-title validation.
- Storage failures and invalid stored data.
- Form colour previews and retaining an edit draft when saving fails.

### End-to-end tests – Playwright

Run the end-to-end tests:

```bash
npm run test:e2e
```

The Playwright tests verify important user workflows, including:

- Creating tasks.
- Editing task details inline, cancelling edits, and preserving task position and completion status.
- Persisting edits after refreshing the page and retaining a draft after a simulated storage failure.
- Selecting task colours when creating or editing tasks, and returning keyboard focus after editing.
- Completing tasks.
- Deleting tasks.
- Persisting tasks after refreshing the page.
- Selecting task colours.
- Reordering tasks within a day and persisting their order after refreshing.
- Moving tasks between days, including insertion before a task, dropping into an empty day, and appending in a populated day.
- Persisting a cross-day move after refreshing the page.
- Moving a task between days with the keyboard.
- Preserving the previous task state when a drag-and-drop save fails.
- Confirming edit controls do not initiate dragging and that other tasks remain draggable.

The current Playwright configuration runs these end-to-end tests in Chromium. It does not contain dedicated tests for accessibility contrast, focus-ring appearance, or responsive touch-target measurements.

## Logging and Monitoring

Septem includes a simple logging and monitoring solution implemented in TypeScript.

The logger records the following events:

- `task_created`
- `task_deleted`
- `error`

Each event includes a timestamp and relevant information.

Logs are also written to the browser console using `console.info()` and `console.error()`.

### Monitoring metrics

The application tracks:

- **Tasks created:** Total number of tasks created.
- **Errors detected:** Total number of recorded errors.

Monitoring data and event history are stored separately from task data in localStorage, allowing the information to survive page refreshes.

### Monitoring report

Users can download a `log.txt` file directly from the application.

The report contains:

- Monitoring summary.
- Number of tasks created.
- Number of errors detected.
- Timestamped event history.
- Relevant event details.

## Incident Simulation and Recovery

A controlled storage failure was simulated to verify that Septem could detect and record errors.

### Incident

The browser's `localStorage.setItem()` method was temporarily modified to throw an error when Septem attempted to save task data.

This simulated a situation where the application could no longer save tasks to localStorage.

### Detection

When a task was created during the simulation:

1. The storage operation failed.
2. The application caught the error.
3. An error event was recorded with a timestamp and error details.
4. The error counter increased.
5. The user received an error message in the application.

The monitoring report confirmed that the error had been recorded.

### Resolution

The original browser storage method was restored, allowing Septem to save tasks normally again.

### Verification

After restoring the storage method:

- A new task was successfully created.
- The task was saved to localStorage.
- The task remained available after refreshing the page.
- Normal application functionality was restored.

This confirmed that the application could detect, record, and recover from the simulated incident.

## Test Results

The following results have been achieved during development:

| Test suite | Tests passed |
| ---------- | -----------: |
| Vitest     |           63 |
| Playwright |           20 |
| **Total**  |       **83** |

Both suites completed successfully during local testing on 2026-12-26. The Playwright suite includes same-day and cross-day drag-and-drop coverage, plus a keyboard cross-day move. It does not include dedicated Lighthouse, contrast-ratio, or responsive touch-target tests.

## Analysis and Reflection

### What types of errors were discovered through unit tests versus E2E tests?

The unit tests using Vitest focused on identifying problems in individual functions and utilities. They covered invalid or empty input, task creation and deletion, status changes, date calculations, and localStorage behaviour, including storage failures.

The E2E tests using Playwright focused on complete user workflows. They cover task creation, completion and deletion, colour selection, refresh persistence, same-day reordering, cross-day movement (including keyboard movement), empty-day drops, and failed saves.

The main difference is that unit tests verify individual parts of the application, while E2E tests verify that multiple parts work together from the user's perspective.

### How did logging help you identify the incident?

During the simulated storage failure, an error occurred when the application attempted to save tasks to localStorage.

The logging system recorded an ERROR event containing a timestamp and details about the failed operation. This made it possible to identify that the problem occurred during task storage rather than during task creation itself.

### What could you see in the monitoring information?

The monitoring system displayed the number of created tasks and the number of recorded errors.

It also stored an event history containing task creation, task deletion, and error events. Each event included a timestamp and relevant details.

When the storage failure was simulated, the error counter increased and the event appeared in the downloadable `log.txt` report. The monitoring information was stored in localStorage and remained available after refreshing the page.

### How did you verify that the problem was resolved?

After the simulation, the original localStorage method was restored.

A new task was then created to verify that saving worked again. The page was refreshed, and the task was still available.

This confirmed that the application had returned to normal operation after the incident.

### How could testing and monitoring be improved in a larger system?

In a larger system, testing could be improved by adding more automated tests covering scenarios such as concurrent users, network failures, performance, and more complex user workflows.

Monitoring could be improved by using a centralized logging service to collect logs from different parts of the system. Automated alerts could also be introduced to notify developers about repeated errors. Additional monitoring could track application performance and availability.

These improvements would make it easier to detect problems early and handle incidents before they affect more users.

### GitHub Actions – CI/CD

Septem uses GitHub Actions to automatically validate the application whenever changes are pushed to the repository or a pull request is created.

The workflow performs the following steps:

1. Installs project dependencies.
2. Runs ESLint to check code quality.
3. Builds the application.
4. Runs Vitest unit tests.
5. Installs Playwright browsers.
6. Runs Playwright end-to-end tests.
7. Uploads the Playwright HTML report as a workflow artifact.
