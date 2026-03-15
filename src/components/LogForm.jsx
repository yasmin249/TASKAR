import { useState, useEffect } from 'react'
import { DeveloperSelect } from './DeveloperSelect'
import { StatusSelector } from './StatusSelector'

const EMPTY_FORM = {
  developer_id: '',
  done_today: '',
  in_progress: '',
  blockers: '',
  tomorrow: '',
  status: '',
}

export function LogForm({ developers, onSubmit, submitting }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    const lastDev = DeveloperSelect.getLastDeveloper()
    if (lastDev && developers.some(d => d.id === lastDev)) {
      setForm(f => ({ ...f, developer_id: lastDev }))
    }
  }, [developers])

  function set(field) {
    return (e) => setForm(f => ({
      ...f,
      [field]: typeof e === 'string' ? e : e.target.value,
    }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.developer_id || !form.status) return

    const result = await onSubmit(form)
    if (result.success) {
      setForm(f => ({ ...EMPTY_FORM, developer_id: f.developer_id }))
      setToast('Log saved')
      setTimeout(() => setToast(null), 2000)
    } else {
      setToast('Failed to save')
      setTimeout(() => setToast(null), 3000)
    }
  }

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-base text-[var(--color-text-secondary)]">{today}</p>
      </div>

      <DeveloperSelect
        developers={developers}
        value={form.developer_id}
        onChange={set('developer_id')}
      />

      <TextArea label="Done Today" value={form.done_today} onChange={set('done_today')} placeholder="What did you complete?" />
      <TextArea label="In Progress" value={form.in_progress} onChange={set('in_progress')} placeholder="What are you working on?" />
      <TextArea label="Blockers" value={form.blockers} onChange={set('blockers')} placeholder="Anything blocking you?" rows={2} />
      <TextArea label="Tomorrow" value={form.tomorrow} onChange={set('tomorrow')} placeholder="What's planned for tomorrow?" rows={2} />

      <StatusSelector value={form.status} onChange={set('status')} />

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={submitting || !form.developer_id || !form.status}
          className="px-8 py-2.5 bg-[var(--color-accent)] text-white text-base rounded-md disabled:opacity-30 hover:opacity-90 transition-opacity cursor-pointer"
        >
          {submitting ? 'Saving...' : 'Submit'}
        </button>
        {toast && (
          <span className="text-base text-[var(--color-text-secondary)] animate-fade-in">
            {toast}
          </span>
        )}
      </div>
    </form>
  )
}

function TextArea({ label, rows = 3, ...props }) {
  return (
    <div>
      <label className="block text-sm font-medium tracking-wide uppercase text-[var(--color-text-secondary)] mb-1.5">
        {label}
      </label>
      <textarea
        rows={rows}
        {...props}
        className="w-full px-4 py-3 border border-[var(--color-border)] rounded-md text-base resize-none focus:outline-none focus:border-[var(--color-accent)]"
      />
    </div>
  )
}
