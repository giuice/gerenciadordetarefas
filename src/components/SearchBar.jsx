export default function SearchBar({ value, onChange }) {
  return (
    <section className="rounded-2xl border border-border bg-surfaceAlt p-4">
      <label className="sr-only" htmlFor="search-input">
        Search tasks
      </label>
      <input
        id="search-input"
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search tasks..."
        className="w-full rounded-xl border border-border bg-base px-4 py-3 text-sm text-slate-100 placeholder:text-muted shadow-inner"
        autoComplete="off"
      />
    </section>
  );
}