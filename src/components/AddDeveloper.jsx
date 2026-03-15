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
        className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors cursor-pointer"
      >
        + Add developer
      </button>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="p-4 border border-[var(--color-border)] rounded-md bg-white">
      <div className="flex flex-col sm:flex-row gap-3 mb-3">
        <div className="flex-1">
          <label className="block text-sm font-medium tracking-wide uppercase text-[var(--color-text-secondary)] mb-1.5">Name</label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Full name"
            autoFocus
            className="w-full px-3 py-2 border border-[var(--color-border)] rounded text-base focus:outline-none focus:border-[var(--color-accent)]"
          />
        </div>
        <div className="flex-1">
          <label className="block text-sm font-medium tracking-wide uppercase text-[var(--color-text-secondary)] mb-1.5">Email</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Optional"
            className="w-full px-3 py-2 border border-[var(--color-border)] rounded text-base focus:outline-none focus:border-[var(--color-accent)]"
          />
        </div>
      </div>
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={saving || !name.trim()}
          className="px-4 py-2 bg-[var(--color-accent)] text-white text-base rounded disabled:opacity-30 cursor-pointer"
        >
          {saving ? '...' : 'Add'}
        </button>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="px-3 py-2 text-base text-[var(--color-text-secondary)] hover:text-[var(--color-text)] cursor-pointer"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
