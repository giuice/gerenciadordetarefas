import { useEffect, useState } from 'react';

export default function TaskItem({ task, onToggleComplete, onToggleActive, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.text);

  useEffect(() => {
    setDraft(task.text);
  }, [task.text]);

  const handleSave = () => {
    const text = draft.trim();
    if (!text) {
      alert('Task description cannot be empty');
      return;
    }
    onEdit(task.id, text);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setDraft(task.text);
    setIsEditing(false);
  };

  const statusStyles = task.completed
    ? 'border-border/60 bg-base/60 text-muted line-through'
    : task.active
      ? 'border-border bg-base'
      : 'border-border/60 bg-base/70 text-muted italic';

  return (
    <li
      className={`flex flex-col gap-3 rounded-2xl border p-4 transition hover:border-accent/70 sm:flex-row sm:items-center ${statusStyles}`}
      data-task-id={task.id}
    >
      <div className="flex flex-1 items-start gap-3">
        <input
          id={`checkbox-${task.id}`}
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleComplete(task.id)}
          aria-label={task.completed ? 'Mark task as incomplete' : 'Mark task as complete'}
          className="mt-1 h-5 w-5 rounded border-border bg-surfaceAlt text-accent focus:ring-accent"
        />
        <div className="flex-1">
          {isEditing ? (
            <input
              type="text"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onBlur={handleSave}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  handleSave();
                }
                if (event.key === 'Escape') {
                  handleCancel();
                }
              }}
              aria-label="Edit task description"
              className="w-full rounded-lg border border-border bg-surfaceAlt px-3 py-2 text-sm text-slate-100"
              autoFocus
            />
          ) : (
            <button
              type="button"
              onDoubleClick={() => setIsEditing(true)}
              className="text-left text-sm font-medium text-slate-100 hover:text-accent"
            >
              {task.text}
            </button>
          )}
          <p className="mt-1 text-xs text-muted">
            Created {new Date(task.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2 sm:justify-end">
        <button
          type="button"
          onClick={() => onToggleActive(task.id)}
          disabled={task.completed}
          className="rounded-lg border border-border bg-surfaceAlt px-3 py-2 text-xs font-semibold uppercase tracking-wide text-slate-200 transition hover:border-accentStrong hover:text-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
          aria-label={task.active ? 'Pause task' : 'Resume task'}
          title={task.active ? 'Pause task' : 'Resume task'}
        >
          {task.active ? 'Pause' : 'Resume'}
        </button>
        <button
          type="button"
          onClick={() => setIsEditing(true)}
          className="rounded-lg border border-border bg-surfaceAlt px-3 py-2 text-xs font-semibold uppercase tracking-wide text-slate-200 transition hover:border-accent hover:text-slate-100"
          aria-label="Edit task"
          title="Edit task"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(task.id)}
          className="rounded-lg border border-border bg-surfaceAlt px-3 py-2 text-xs font-semibold uppercase tracking-wide text-slate-200 transition hover:border-danger hover:text-danger"
          aria-label="Delete task"
          title="Delete task"
        >
          Delete
        </button>
      </div>
    </li>
  );
}