import { useState } from 'react'

export function AddDeveloper({ onCreate }) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [saving, setSaving] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim()) return

    setSaving(true)
    const result = await onCreate(name.trim(), email.trim())
    setSaving(false)

    if (result.success) {
      setName('')
      setEmail('')
      setOpen(false)
    }
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors cursor-pointer"
      >
        + Add developer
      </button>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-end gap-2 p-3 border border-[var(--color-border)] rounded-md bg-white">
      <div className="flex-1">
        <label className="block text-xs tracking-wide uppercase text-[var(--color-text-secondary)] mb-1">Name</label>
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Full name"
          autoFocus
          className="w-full px-2 py-1.5 border border-[var(--color-border)] rounded text-sm focus:outline-none focus:border-[var(--color-accent)]"
        />
      </div>
      <div className="flex-1">
        <label className="block text-xs tracking-wide uppercase text-[var(--color-text-secondary)] mb-1">Email</label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Optional"
          className="w-full px-2 py-1.5 border border-[var(--color-border)] rounded text-sm focus:outline-none focus:border-[var(--color-accent)]"
        />
      </div>
      <button
        type="submit"
        disabled={saving || !name.trim()}
        className="px-3 py-1.5 bg-[var(--color-accent)] text-white text-sm rounded disabled:opacity-30 cursor-pointer"
      >
        {saving ? '...' : 'Add'}
      </button>
      <button
        type="button"
        onClick={() => setOpen(false)}
        className="px-2 py-1.5 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)] cursor-pointer"
      >
        Cancel
      </button>
    </form>
  )
}
