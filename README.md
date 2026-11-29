# Septem – Your Weekly Planner

A simple and responsive weekly task planner built with React and TypeScript. Septem helps users organize their week, manage tasks, and keep track of their progress from Monday to Sunday. Septem is the Latin word for the number seven, and we have seven days in a week.

The project was developed as part of a course assignment focusing on frontend development, automated testing, CI/CD, logging, and monitoring.

## Live Demo

Try Septem here:

**[https://septemplanner.onrender.com/](https://septemplanner.onrender.com/)**

## Features

- **Weekly overview:** View tasks organized into seven daily columns, Monday through Sunday.
- **Task management:** Create, complete, reopen, and delete tasks.
- **Task descriptions:** Add additional information to individual tasks.
- **Task colours:** Choose a colour for each task.
- **Drag and drop:** Reorder tasks within the same day using drag and drop.
- **Keyboard accessibility:** Reorder tasks using keyboard controls.
- **Persistent task order:** Task positions are saved in localStorage and restored after refreshing the page.
- **Week navigation:** Navigate between weeks or return to the current week.
- **Task summaries:** See the number of ongoing and completed tasks for the selected week.
- **Persistent storage:** Tasks are saved in localStorage and remain available after refreshing the page.
- **Responsive design:** Layout adapts to desktop, tablet, and mobile screens.
- **Monitoring report:** Download a `log.txt` file containing monitoring metrics and event history.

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
git clone <repository-url>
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
- Date and week calculations.
- Saving and loading tasks.
- Empty and invalid input.
- Storage failures and invalid stored data.

### End-to-end tests – Playwright

Run the end-to-end tests:

```bash
npm run test:e2e
```

The Playwright tests verify important user workflows, including:

- Creating tasks.
- Completing tasks.
- Deleting tasks.
- Persisting tasks after refreshing the page.
- Selecting task colours.
- Reordering tasks using drag and drop.
- Persisting the new task order after refreshing the page.

These tests verify that the application works correctly from the user's perspective.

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
| Vitest     |           36 |
| Playwright |            6 |
| **Total**  |       **42** |

Both test suites completed successfully during local testing.

## Analysis and Reflection

### What types of errors were discovered through unit tests versus E2E tests?

The unit tests using Vitest focused on identifying problems in individual functions and utilities. They covered invalid or empty input, task creation and deletion, status changes, date calculations, and localStorage behaviour, including storage failures.

The E2E tests using Playwright focused on complete user workflows. They verified that users could create, complete, and delete tasks, that tasks persisted after refreshing the page, that task colour selection worked correctly, and that tasks could be reordered using drag and drop.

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
