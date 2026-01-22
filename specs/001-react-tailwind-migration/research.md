# Research: React + Tailwind Migration

**Date**: 2026-01-21
**Feature**: [specs/001-react-tailwind-migration/spec.md](specs/001-react-tailwind-migration/spec.md)

## Decision 1: Framework choice (React 18)

- **Decision**: Use React 18 for UI composition and state management.
- **Rationale**: The feature explicitly requires migration to React. React hooks
  provide predictable state updates for task list interactions while keeping the
  app browser-only.
- **Alternatives considered**:
  - Keep vanilla JS (does not meet the requirement to convert to React).
  - Vue or Svelte (not requested; adds unnecessary adoption cost).

## Decision 2: Build tool (Vite)

- **Decision**: Use Vite for dev server and build pipeline.
- **Rationale**: Vite is lightweight, fast, and works seamlessly with React and
  Tailwind. It avoids the heavier setup of legacy tooling.
- **Alternatives considered**:
  - Create React App (deprecated; slower build chain).
  - Next.js (adds routing/server features that violate the browser-only scope).

## Decision 3: Styling system (Tailwind CSS 3)

- **Decision**: Use Tailwind CSS for a modern, consistent dark UI.
- **Rationale**: Utility classes speed up redesign and enforce visual
  consistency. This directly addresses the requirement to improve the visual
  design while keeping the app lightweight.
- **Alternatives considered**:
  - Custom CSS only (slower to iterate on redesign).
  - UI component libraries (adds dependencies and styles not required here).

## Decision 4: State management (React hooks + LocalStorage adapter)

- **Decision**: Use React `useState`/`useMemo` with a thin LocalStorage
  abstraction to load/save tasks and UI state.
- **Rationale**: Simple, predictable, and aligned with the project’s scale.
  Keeps the single source of truth in memory and persists on each mutation.
- **Alternatives considered**:
  - Redux/Zustand (overkill for a small task list).
  - Persisting all UI state in LocalStorage (unnecessary complexity).

## Decision 5: Data compatibility and migration

- **Decision**: Keep the existing LocalStorage key (`taskManagerTasks`) and
  schema, adding a migration step that defaults `active` to `true` if missing.
- **Rationale**: Guarantees backward compatibility and prevents data loss for
  current users.
- **Alternatives considered**:
  - Introduce a new storage key or schema versioning (unnecessary for this
    simple data model).

## Open Questions Resolved

- **Testing approach**: Manual smoke testing is sufficient for this migration
  because no automated tests were requested.
- **Language choice**: JavaScript (no TypeScript requirement in the spec).
