# TaskFlow

A responsive, accessibility-focused task management application built with React and TypeScript, featuring a modular architecture, persistent data management, automated testing and a CI/CD workflow.

**[Live Demo](https://task-flow-weld-alpha.vercel.app/) | [Source Code](https://github.com/ninalix/task-flow)**

[![Task Flow CI](https://github.com/ninalix/task-flow/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/ninalix/task-flow/actions/workflows/ci.yml)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![SCSS](https://img.shields.io/badge/SCSS-CC6699?logo=sass&logoColor=white)
![Vitest](https://img.shields.io/badge/Testing-Vitest-6E9F18)
![Playwright](https://img.shields.io/badge/E2E-Playwright-2EAD33)
![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?logo=vercel)

![TaskFlow dashboard showing task statistics, upcoming tasks and active projects](docs/screenshots/dashboard.png)

## Overview

TaskFlow is an independently developed portfolio project designed to demonstrate practical front-end engineering skills through a complete task management application.

The project focuses on maintainable React architecture, type-safe data management, accessible user interactions, responsive interface design and automated quality assurance.

It supports two interchangeable data sources: a REST API for local development and automated testing, and browser-based persistence for the deployed demo.

## Key Features

- Dashboard with task statistics, upcoming tasks and active projects.
- Complete task CRUD operations.
- Task search, filtering, sorting and pagination.
- Task status, priority, project assignment and optional due dates.
- Project overview and related task information.
- Reusable form components with client-side validation.
- Accessible delete confirmation dialog.
- Loading, error, empty and not-found states.
- Responsive desktop and mobile layouts.
- Persistent browser storage in the deployed demo.

## Screenshots

### Task Management

Search, filter, sort and manage tasks through a structured table interface.

![Task list with search, filters, sorting and pagination](docs/screenshots/tasks.png)

### Task Details

View individual task information, including its description, status, priority, associated project and due date.

![Task detail page](docs/screenshots/task-detail.png)

### Task Form

Reusable form components support task creation and editing, with validation and accessible error handling.

![Edit task form](docs/screenshots/task-form.png)

### Accessible Confirmation Dialog

Destructive actions require explicit confirmation. The dialog supports keyboard interaction, focus management and Escape-key dismissal.

![Delete task confirmation dialog](docs/screenshots/delete-dialog.png)

### Responsive Design

The interface adapts to smaller screens through responsive navigation, flexible layouts, stacked cards and horizontally scrollable tables.

<img src="docs/screenshots/mobile.png" alt="TaskFlow dashboard on a mobile screen" width="300">

## Tech Stack

| Category               | Technologies                |
| ---------------------- | --------------------------- |
| Front-end              | React, TypeScript           |
| Build Tool             | Vite                        |
| Routing                | React Router                |
| Styling                | SCSS, CSS Custom Properties |
| Icons                  | Lucide React                |
| Development API        | JSON Server                 |
| Production Persistence | LocalStorage                |
| Unit Testing           | Vitest                      |
| Component Testing      | React Testing Library       |
| End-to-End Testing     | Playwright                  |
| Code Quality           | ESLint, TypeScript          |
| CI/CD                  | GitHub Actions, Vercel      |
| Version Control        | Git, GitHub                 |

## Architecture

TaskFlow follows a modular architecture that separates presentation, application state and data access responsibilities.

```text
Pages and Components
         |
         v
Custom Hooks and Event Handlers
         |
         v
Repository Interface
         |
         v
Environment-based Repository Selection
         |
         +-------------------+
         |                   |
         v                   v
HTTP Repository      LocalStorage Repository
         |                   |
         v                   v
REST API              Browser Storage
```

### Component Architecture

- Reusable UI and form components.
- Page-level components for application routes.
- Custom hooks for data fetching and request state management.
- TypeScript interfaces and utility types for consistent data contracts.
- Separation of presentation logic from data access.

### Repository Pattern

The repository layer decouples React components and hooks from the underlying data source.

Both the HTTP and LocalStorage implementations follow a shared TypeScript interface.

```ts
export interface TaskRepository {
  getTasks(signal?: AbortSignal): Promise<Task[]>;

  getTask(id: string, signal?: AbortSignal): Promise<Task | null>;

  createTask(task: CreateTaskInput): Promise<Task>;

  updateTask(id: string, task: UpdateTaskInput): Promise<Task>;

  deleteTask(id: string): Promise<void>;
}
```

This approach allows the application to switch between REST API requests and browser-based persistence without changing its UI components.

### Data Management

- Environment-based data source selection.
- Asynchronous repository interfaces.
- AbortController support for cancellable HTTP requests.
- UUID generation for locally created tasks.
- Seed data initialisation for first-time visitors.
- Explicit handling of optional values and partial updates.

## Design and Styling

The visual design uses a warm neutral colour palette, editorial typography and consistent spacing to create a distinctive task management interface.

The styling architecture includes:

- SCSS-based styling.
- Reusable design tokens and CSS custom properties.
- Consistent typography, colour and spacing.
- Responsive grid and flexbox layouts.
- Reusable buttons, cards, forms and status indicators.
- Visual feedback for interactive elements.

## Accessibility

Accessibility is incorporated into the application's component design and interaction patterns.

Implemented features include:

- Semantic HTML and meaningful heading structure.
- Explicit form labels and required-field indicators.
- Accessible validation messages.
- Focus management for invalid form submissions.
- Keyboard-accessible interactive controls.
- ARIA attributes for custom dialog semantics.
- Initial focus placement within confirmation dialogs.
- Keyboard focus trapping using Tab and Shift+Tab.
- Escape-key dismissal.
- Focus restoration when a confirmation dialog is cancelled.

Selected accessibility behaviours are covered by automated component and end-to-end tests.

## Testing Strategy

The project uses multiple testing layers to validate application behaviour and reduce regression risks.

### Unit Testing — Vitest

Unit tests cover application logic and the LocalStorage repository, including:

- Seed data initialisation.
- CRUD operations.
- Empty storage states.
- Unique ID generation.
- Partial updates.
- Data persistence.
- Missing-resource error handling.
- Optional due date handling.

### Component Testing — React Testing Library

Component tests focus on user-facing behaviour, including:

- Component rendering.
- Form interactions and validation.
- User events.
- Accessible interactions.
- Error and state handling.

### End-to-End Testing — Playwright

End-to-end tests validate complete application workflows, including:

- Task creation.
- Task editing.
- Task deletion and cancellation.
- Form validation.
- Dialog keyboard interactions.
- Focus management and restoration.
- Clearing an existing due date.

E2E tests use a dedicated JSON Server instance and a separate test database to avoid modifying development data.

## CI/CD

GitHub Actions provides automated continuous integration, while Vercel handles application deployment.

```text
Feature Branch
      |
      v
Pull Request
      |
      +------------------------+
      |                        |
      v                        v
GitHub Actions CI       Vercel Preview
      |
      v
Required Status Checks
      |
      v
Merge to main
      |
      v
Vercel Production Deployment
```

### Continuous Integration

The GitHub Actions workflow runs:

1. Dependency installation using npm ci.
2. ESLint checks.
3. Unit and component tests.
4. TypeScript checks and production build.
5. Playwright end-to-end tests.

### Branch Protection

The main branch is configured with a GitHub ruleset requiring pull requests and designated CI status checks before merging.

### Deployment

Vercel is connected to the GitHub repository for preview and production deployments.

The production application uses LocalStorage, allowing visitors to explore the complete task management workflow without requiring a hosted backend.

SPA URL rewrites are configured to support direct navigation and page refresh on React Router routes.

## Getting Started

### Prerequisites

- Node.js 22.x
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/ninalix/task-flow.git
cd task-flow
```

Install dependencies:

```bash
npm ci
```

### Local Development

Start JSON Server in one terminal:

```bash
npm run server
```

Start the Vite development server in another terminal:

```bash
npm run dev
```

The application is normally available at:

http://localhost:5173

The development REST API runs at:

http://localhost:3000

### Production Preview

Build and preview the production application:

```bash
npm run build
npm run preview
```

The production build uses LocalStorage and does not require JSON Server.

## Available Scripts

| Command            | Description                                         |
| ------------------ | --------------------------------------------------- |
| npm run dev        | Start the Vite development server                   |
| npm run server     | Start the development REST API                      |
| npm run build      | Run TypeScript checks and create a production build |
| npm run preview    | Preview the production build                        |
| npm run lint       | Run ESLint                                          |
| npm run test       | Run Vitest in watch mode                            |
| npm run test:run   | Run unit and component tests                        |
| npm run server:e2e | Start the isolated E2E test API                     |
| npm run test:e2e   | Run Playwright end-to-end tests                     |

Install the required Playwright browser before running E2E tests for the first time:

```bash
npx playwright install chromium
```

Stop existing development servers before running E2E tests to avoid port conflicts.

## Environment Configuration

TaskFlow uses Vite environment variables to configure its data source.

| Environment  | Data Source     | API                   |
| ------------ | --------------- | --------------------- |
| Development  | HTTP            | localhost:3000        |
| Unit Testing | HTTP by default | Mocked where required |
| E2E Testing  | HTTP            | 127.0.0.1:3001        |
| Production   | LocalStorage    | Not required          |

Development configuration:

```env
VITE_DATA_SOURCE=http
VITE_API_BASE_URL=http://localhost:3000
```

Production configuration:

```env
VITE_DATA_SOURCE=local
```

The production demo initialises sample data on first use and persists subsequent changes within the visitor's browser.

## Technical Decisions

### Why use the Repository Pattern?

To keep the UI independent of the underlying data source and make data access logic easier to maintain and test.

### Why use LocalStorage in production?

The deployed portfolio demo is intended to be immediately accessible without authentication or a separately hosted backend.

LocalStorage allows visitors to explore CRUD operations while keeping their changes isolated within their own browser.

### Why use multiple testing layers?

Unit, component and end-to-end tests provide different levels of confidence.

Unit tests validate individual logic, component tests validate user-facing interactions, and end-to-end tests validate complete application workflows.

### Why use SCSS and design tokens?

To maintain visual consistency, reduce styling duplication and provide a reusable foundation for future interface development.

## Limitations and Future Improvements

TaskFlow is a front-end portfolio application rather than a multi-user production task management service.

Current limitations include:

- Browser-specific data persistence.
- No user authentication or shared backend database.
- No cross-device synchronisation.
- Read-only project management.
- No formal WCAG conformance audit.

Potential future improvements include:

- Backend API and database integration.
- Authentication and user-specific workspaces.
- Server-side filtering and pagination.
- Expanded automated accessibility testing.
- Improved handling of invalid or unavailable browser storage.

## Author

**Nina Li**

Front-end Developer with an interest in accessible digital products, maintainable front-end architecture and design systems.

[GitHub](https://github.com/ninalix)
