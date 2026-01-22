# UI Actions Contract

**Scope**: Browser-only app. No external API endpoints.

## Actions

- **Create task**: Adds a task with `completed=false`, `active=true` and persists.
- **Edit task**: Updates `text`, persists changes.
- **Delete task**: Removes task by `id`, persists changes.
- **Toggle completion**: Flips `completed`, persists changes.
- **Toggle pause/resume**: Flips `active` when not completed, persists changes.
- **Filter**: Applies `all | active | paused | completed` to the in-memory list.
- **Search**: Applies a case-insensitive filter on `text`.

## Persistence Contract

- All actions MUST call persistence immediately after state mutation.
- Storage key: `taskManagerTasks`.
