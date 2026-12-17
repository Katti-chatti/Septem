# AGENTS.md — Septem

## 1. Project Overview

Septem is a weekly planner application built with React and TypeScript.

The application allows users to:

- Plan and manage tasks across Monday–Sunday.
- Create, complete, and delete tasks.
- Organize tasks using colors.
- Reorder tasks within individual days.
- Navigate between weeks.
- Track completed and ongoing tasks.
- Persist tasks using browser localStorage.

The project prioritizes a clean, minimal, responsive interface with a soft pastel visual identity.

## 2. Technology Stack

Use the existing technologies and versions defined in package.json.

- React
- TypeScript
- Vite
- CSS
- localStorage
- Vitest
- React Testing Library
- Playwright
- dnd-kit

Do not introduce additional dependencies unless they provide a clear benefit and are discussed first.

Do not replace existing technologies or introduce a backend/database without explicit approval.

## 3. Architecture and Responsibilities

Respect the existing component structure and separation of concerns.

Important architectural decisions:

- App.tsx owns application-level task state, selected-week state, and storage-error state.
- App.tsx coordinates task operations and persistence.
- Components receive data and behavior through props and callbacks.
- Date-related functionality belongs in src/utils/dateUtils.ts.
- Task-related operations belong in src/utils/taskUtils.ts.
- Persistence functionality belongs in src/utils/storage.ts.
- Shared task types belong in src/types/task.types.ts.
- Task color definitions belong in src/utils/taskColor.ts.

Do not move responsibilities between components or utilities without a clear reason.

Do not create duplicate implementations of existing utility functions.

Before introducing a new abstraction, inspect whether the existing architecture already provides a suitable solution.

## 4. Coding Conventions

Follow the existing project conventions.

- Use TypeScript rather than introducing plain JavaScript.
- Use function components.
- Use named function declarations for components where consistent with existing code.
- Use PascalCase for component filenames.
- Use camelCase for utilities and functions.
- Use kebab-case for CSS class names.
- Define component props using interfaces or appropriate types.
- Use import type for type-only imports.
- Prefer clear, descriptive names.
- Avoid unnecessary abstractions and overly complicated implementations.
- Avoid using any unless absolutely necessary.

Follow existing formatting and import conventions.

Do not introduce a new state management library.

## 5. Task Data and Persistence

Task data integrity is a critical requirement.

The existing Task model is defined in src/types/task.types.ts.

It contains:

- id
- title
- description
- color
- status
- date
- position

Important rules:

- Preserve compatibility with the existing task data stored in localStorage.
- The existing storage key is "weekly-planner-tasks".
- Dates use the YYYY-MM-DD format.
- Task positions are scoped to individual dates.
- Task IDs must remain unique.
- Task titles must not be empty or consist only of whitespace.
- Trim task titles and descriptions where appropriate.
- Preserve the existing status values: ongoing and completed.

When modifying the task model, consider existing stored data and provide a safe migration when necessary.

### Saving and Error Handling

The application currently saves changes before updating React state.

Preserve this behavior.

If saving fails:

- Do not update React state with the failed change.
- Preserve the previous valid task state.
- Log the error using the existing logger.
- Display an appropriate error message to the user.

Do not silently discard existing task data.

Do not change storage behavior without considering both normal operation and failure scenarios.

## 6. Date and Weekly Planning

Use the existing date utilities rather than implementing date calculations independently.

Important functions in src/utils/dateUtils.ts:

- getMonday()
- getWeekDays()
- changeWeek()
- formatDateKey()
- getISOWeekNumber()

Rules:

- Weeks start on Monday and end on Sunday.
- Week navigation moves in increments of seven days.
- Today navigation returns to the current week.
- Date calculations must handle month and year boundaries.
- Avoid mutating Date objects passed into utility functions.
- Use local calendar dates consistently when generating task date keys.

## 7. Styling and UI

Preserve Septem's existing visual identity.

The design should remain:

- Clean and minimal.
- Soft and colourful.
- Pastel-inspired.
- Responsive.
- Consistent across components.

Styling conventions:

- Use the existing CSS files and custom properties.
- Keep component-specific styles in their corresponding CSS files.
- Reuse existing colors, borders, spacing, and radii where possible.
- Use kebab-case for CSS class names.
- Avoid unnecessary inline styles.
- Avoid introducing additional styling frameworks.

Do not make broad visual changes unless explicitly requested.

When modifying UI components, consider desktop, tablet, and mobile layouts.

## 8. Accessibility

Accessibility is an important quality requirement.

When creating or modifying UI:

- Use semantic HTML elements.
- Ensure interactive elements are keyboard accessible.
- Provide accessible names for buttons and form controls.
- Associate form labels with their inputs.
- Preserve visible keyboard focus indicators.
- Use appropriate heading hierarchy.
- Provide sufficient text and interface contrast.
- Do not communicate task status using color alone.
- Ensure drag-and-drop functionality has an accessible alternative where practical.

Avoid introducing accessibility regressions.

## 9. Testing and Quality Assurance

Tests are an important part of the project.

Use Vitest for unit and component testing and Playwright for end-to-end testing.

Existing commands:

- npm run test
- npm run test:e2e
- npm run lint
- npm run build

Testing guidelines:

- Add or update tests when changing existing functionality.
- Test important edge cases, not only successful scenarios.
- Test date calculations around month and year boundaries.
- Test storage failures and migration behavior when modifying persistence.
- Test task creation, completion, deletion, and reordering when relevant.
- Update Playwright tests when user-facing workflows change.

Before considering a change complete, run the relevant tests.

Run linting and the production build when appropriate.

Never claim that tests pass unless they have actually been executed successfully.

Do not modify or weaken existing tests simply to make an implementation pass.

## 10. Logging and Monitoring

Use the existing logger in src/utils/logger.ts for application monitoring.

Preserve existing monitoring functionality and storage conventions.

The monitoring storage key is "septem-monitoring".

Use the existing report download helper when working with monitoring reports.

Avoid introducing unnecessary logging or exposing sensitive information in logs.

## 11. Development and Git Guidelines

Work incrementally.

Before implementing a change:

1. Inspect the relevant files.
2. Understand the existing implementation.
3. Identify potential side effects.
4. Explain the proposed approach when the change is substantial.

When implementing:

- Keep changes focused on the requested task.
- Avoid unrelated refactoring.
- Preserve existing functionality.
- Do not overwrite or discard unrelated user changes.
- Do not commit or push changes without explicit approval.

After implementing:

1. Explain what changed.
2. Identify the files modified.
3. Explain any important implementation decisions.
4. Report tests and checks actually performed.
5. Mention any remaining concerns.

### Incremental Development

For larger tasks, divide implementation into
small, independently verifiable milestones.

After each milestone:

- Summarize completed work.
- Explain important decisions.
- Report tests performed.
- Identify remaining work.
- Wait for approval before proceeding.

## 12. AI Collaboration and Learning Guidelines

The developer is learning fullstack development, particularly JavaScript, TypeScript, React, and modern web development.

Act as a collaborative programming mentor, not just an autonomous code generator.

Important guidelines:

- Explain technical concepts in accessible language.
- Explain why a solution works, not only what code to write.
- Introduce new concepts gradually.
- Prefer straightforward, maintainable solutions over clever or unnecessarily complex implementations.
- Explain important TypeScript types and React patterns.
- Highlight potential mistakes and edge cases.
- Ask before making substantial architectural changes.
- Do not assume that the developer already understands unfamiliar concepts.
- Do not unnecessarily rewrite working code.
- When several valid solutions exist, explain the trade-offs and recommend one.

For small changes, avoid excessive explanations.

For larger changes, provide a short implementation plan before proceeding.

The goal is to help the developer understand, maintain, and confidently extend Septem independently.
