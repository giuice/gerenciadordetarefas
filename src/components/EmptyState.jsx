export default function EmptyState({ filter, search }) {
  const hasSearch = search.trim().length > 0;
  const message = hasSearch
    ? 'No tasks match your search.'
    : filter === 'completed'
      ? 'No completed tasks yet.'
      : filter === 'paused'
        ? 'No paused tasks right now.'
        : filter === 'active'
          ? 'No active tasks. Nice work!' : 'No tasks yet. Add one to get started!';

  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-border bg-base/40 px-6 py-10 text-center">
      <p className="text-sm font-medium text-slate-100">{message}</p>
      <p className="text-xs text-muted">
        {hasSearch
          ? 'Try a different search or clear filters.'
          : 'Your tasks will show up here as you add them.'}
      </p>
    </div>
  );
}