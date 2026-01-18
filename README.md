# Next.js Template

## Description

This is the default template at the start of the Next.js project.

## Tech Stack

### Versions

- Next.js v16.1.3
- React v19.2.3

## Architecture

This project adopts a **Hybrid Architecture** that combines **Feature-Sliced Design (FSD)** concepts with the **Container-Presentational** pattern and **Atomic Design** principles. This structure aims to separate business logic from UI rendering while maintaining scalability.

### Directory Structure

```bash
src/
├── app/            # Next.js App Router (Pages, Layouts)
├── widgets/        # FSD Layer: Composition of components (Organisms)
├── containers/     # Logic Layer: Data fetching, State management
├── components/     # UI Layer: Presentational components (Atoms, Molecules)
├── hooks/          # Shared React Hooks
├── utils/          # Helper functions & Utilities
├── stories/        # Storybook documentation
└── widgets/        # Independent, self-contained UI blocks
```

### Containers

The `containers` directory is where the **Separation of Concerns (SoC)** is strictly enforced. Each feature is organized into a dedicated folder containing its logic, API definitions, and view layers.

#### Directory Structure

A typical feature directory (e.g., `login`) is organized as follows:

```bash
src/containers/login/
├── Login.container.tsx          # Logic Aggregator (Entry Point)
├── hook/
│   └── useLogin.ts              # Business Logic (Custom Hooks)
├── api/
│   └── login.api.ts             # Data Layer (API Definitions)
└── presenter/
    ├── module/
    │   └── Login.presenter.module.tsx      # Composite UI Components
    └── micro/
        └── LoginButton.presenter.micro.tsx # Atomic UI Components
```

> 💡 For a detailed code example, please refer to the [Container Example Doc](@docs/examples/container.md).

### Components

The `components` directory manages **Global Shared UI Components** (Design System). These components are pure, reusable, and independent of any specific business logic.

#### Directory Structure

Every component is self-contained in its own directory, co-locating structure, style, and documentation.

```bash
src/components/
├── Button/
│   ├── Button.component.tsx    # React Component (Pure UI)
│   ├── Button.module.css       # Scoped Styles (CSS Modules)
│   └── Button.stories.ts       # Storybook Documentation
├── Modal/
│   ├── Modal.component.tsx
│   ├── Modal.module.css
│   └── Modal.stories.tsx
└── index.ts                    # Barrel File (Public Exports)
```

> 💡 For a detailed code example, please refer to the [Container Example Doc](@docs/examples/component.md).

### Hooks

The `hooks` directory contains **Global Shared Hooks**. These are generic, reusable logic pieces (e.g., UI toggles, window resizing, lifecycle helpers) that are agnostic to specific business features.

#### Directory Structure

```bash
src/hooks/
├── useToggle.ts          # Simple State Logic
├── useMediaQuery.ts      # Browser API Integration
├── useMounted.ts         # Lifecycle Utility
├── useScrollPosition.ts  # Scroll Event Tracking
└── index.ts              # Barrel File (Exports)
```

> 💡 For a detailed code example, please refer to the [Hook Example Doc](@docs/examples/hooks.md).
