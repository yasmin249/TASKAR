const OPTIONS = [
  { value: 'productive', label: 'Productive', indicator: 'bg-[var(--color-productive)]' },
  { value: 'average', label: 'Average', indicator: 'bg-[var(--color-average)]' },
  { value: 'blocked', label: 'Blocked', indicator: 'bg-[var(--color-blocked)]' },
]

export function StatusSelector({ value, onChange }) {
  return (
    <div>
      <label className="block text-sm font-medium tracking-wide uppercase text-[var(--color-text-secondary)] mb-1.5">
        Status
      </label>
      <div className="flex flex-wrap gap-2.5 sm:gap-3">
        {OPTIONS.map(opt => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`flex items-center gap-2 sm:gap-2.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-md border text-sm sm:text-base transition-colors cursor-pointer ${
              value === opt.value
                ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-white'
                : 'border-[var(--color-border)] bg-white text-[var(--color-text)] hover:border-[var(--color-text-secondary)]'
            }`}
          >
            <span className={`w-2.5 h-2.5 rounded-full ${opt.indicator}`} />
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  )
}
