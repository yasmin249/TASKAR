import { QUICK_FILTERS } from '../../hooks/useAdminLogs'

export function Filters({
  developers,
  filters,
  onQuickFilter,
  onDeveloperChange,
  onDateChange,
}) {
  return (
    <div className="space-y-4">
      {/* Quick filters */}
      <div className="flex gap-2">
        {Object.entries(QUICK_FILTERS).map(([key, { label }]) => (
          <button
            key={key}
            type="button"
            onClick={() => onQuickFilter(key)}
            className={`px-3 py-1.5 text-xs rounded-md border transition-colors cursor-pointer ${
              filters.quick === key
                ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-white'
                : 'border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-text-secondary)]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Developer + date range */}
      <div className="flex gap-3 items-end">
        <div>
          <label className="block text-xs tracking-wide uppercase text-[var(--color-text-secondary)] mb-1">
            Developer
          </label>
          <select
            value={filters.developerId}
            onChange={e => onDeveloperChange(e.target.value)}
            className="px-3 py-1.5 border border-[var(--color-border)] rounded-md bg-white text-sm focus:outline-none focus:border-[var(--color-accent)]"
          >
            <option value="">All developers</option>
            {developers.map(d => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs tracking-wide uppercase text-[var(--color-text-secondary)] mb-1">
            From
          </label>
          <input
            type="date"
            value={filters.dateFrom}
            onChange={e => onDateChange(e.target.value, filters.dateTo)}
            className="px-3 py-1.5 border border-[var(--color-border)] rounded-md text-sm focus:outline-none focus:border-[var(--color-accent)]"
          />
        </div>

        <div>
          <label className="block text-xs tracking-wide uppercase text-[var(--color-text-secondary)] mb-1">
            To
          </label>
          <input
            type="date"
            value={filters.dateTo}
            onChange={e => onDateChange(filters.dateFrom, e.target.value)}
            className="px-3 py-1.5 border border-[var(--color-border)] rounded-md text-sm focus:outline-none focus:border-[var(--color-accent)]"
          />
        </div>
      </div>
    </div>
  )
}
