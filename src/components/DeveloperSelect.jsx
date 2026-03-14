const STORAGE_KEY = 'watcher_last_developer'

export function DeveloperSelect({ developers, value, onChange }) {
  function handleChange(e) {
    const id = e.target.value
    onChange(id)
    if (id) localStorage.setItem(STORAGE_KEY, id)
  }

  return (
    <div>
      <label className="block text-xs tracking-wide uppercase text-[var(--color-text-secondary)] mb-1">
        Developer
      </label>
      <select
        value={value}
        onChange={handleChange}
        className="w-full px-3 py-2 border border-[var(--color-border)] rounded-md bg-white text-sm focus:outline-none focus:border-[var(--color-accent)]"
      >
        <option value="">Select developer</option>
        {developers.map(d => (
          <option key={d.id} value={d.id}>{d.name}</option>
        ))}
      </select>
    </div>
  )
}

DeveloperSelect.getLastDeveloper = () => localStorage.getItem(STORAGE_KEY)
