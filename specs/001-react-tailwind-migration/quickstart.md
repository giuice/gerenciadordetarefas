# Quickstart: React + Tailwind Migration

**Date**: 2026-01-21
**Feature**: [specs/001-react-tailwind-migration/spec.md](specs/001-react-tailwind-migration/spec.md)

## Prerequisites

- Node.js 20 LTS (or newer)
- npm (bundled with Node.js)

## Install

1. Install dependencies:
   - `npm install`

## Run (Development)

- Start dev server:
  - `npm run dev`

## Build

- Create production build:
  - `npm run build`

## Preview Production Build

- Preview locally:
  - `npm run preview`

## Data Compatibility

- Existing tasks are loaded from LocalStorage key `taskManagerTasks`.
- Migration rule: if a task is missing `active`, it is set to `true`.

## Smoke Test Checklist

- [ ] Open the app and confirm existing tasks load.
- [ ] Add a new task and confirm it appears immediately.
- [ ] Edit a task and confirm the text is updated.
- [ ] Toggle completion on/off and confirm persistence.
- [ ] Pause and resume an active task.
- [ ] Use filters (all, active, paused, completed).
- [ ] Use search to filter tasks by text.
- [ ] Refresh the page and confirm data persists.

## Migration Notes

- LocalStorage key remains `taskManagerTasks`.
- Existing tasks without `active` are auto-migrated to `active=true`.
