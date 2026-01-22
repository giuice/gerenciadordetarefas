export default function Stats({ stats }) {
  return (
    <footer className="grid grid-cols-2 gap-3 rounded-2xl border border-border bg-surfaceAlt p-4 text-sm text-slate-200 sm:grid-cols-4">
      <div className="flex flex-col items-center gap-1">
        <span className="text-xs uppercase tracking-wide text-muted">Total</span>
        <span className="text-lg font-semibold text-slate-100">{stats.total}</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <span className="text-xs uppercase tracking-wide text-muted">Active</span>
        <span className="text-lg font-semibold text-slate-100">{stats.active}</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <span className="text-xs uppercase tracking-wide text-muted">Paused</span>
        <span className="text-lg font-semibold text-slate-100">{stats.paused}</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <span className="text-xs uppercase tracking-wide text-muted">Completed</span>
        <span className="text-lg font-semibold text-slate-100">{stats.completed}</span>
      </div>
    </footer>
  );
}