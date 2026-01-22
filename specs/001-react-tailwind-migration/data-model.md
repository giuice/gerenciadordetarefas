# Data Model: React + Tailwind Migration

**Date**: 2026-01-21
**Feature**: [specs/001-react-tailwind-migration/spec.md](specs/001-react-tailwind-migration/spec.md)

## Entities

### Task

**Represents**: A single user task in the list.

**Fields**:
- `id` (string, required): Unique identifier (existing format preserved).
- `text` (string, required): Task description (trimmed, non-empty).
- `completed` (boolean, required): Completion status.
- `active` (boolean, required): Active vs paused state.
- `createdAt` (number, required): Timestamp (ms) when created.

**Validation Rules**:
- `text` MUST be non-empty after trimming.
- `completed` and `active` MUST be booleans.

**State Transitions**:
- Active → Completed (checkbox)
- Active → Paused (pause toggle)
- Paused → Active (resume toggle)
- Completed → Active (uncheck)

### TaskListState

**Represents**: UI state that affects rendering.

**Fields**:
- `filter` (enum): `all | active | paused | completed`
- `search` (string): case-insensitive query

**Validation Rules**:
- `filter` MUST be one of the defined enum values.

## Relationships

- A `TaskListState` governs a filtered view of many `Task` items.

## Persistence

- `Task[]` is persisted under LocalStorage key `taskManagerTasks`.
- Migration: if stored tasks are missing `active`, default it to `true`.
