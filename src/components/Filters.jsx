export default function Filters({ filter, options, onChange }) {
  return (
    <section className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-border bg-surfaceAlt p-3">
      {options.map((option) => {
        const isActive = option === filter;
        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            aria-pressed={isActive}
            className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wide transition sm:text-sm ${
              isActive
                ? 'bg-accent text-base'
                : 'border border-border bg-base text-slate-200 hover:border-accent hover:text-slate-100'
            }`}
          >
            {option}
          </button>
        );
      })}
    </section>
  );
}