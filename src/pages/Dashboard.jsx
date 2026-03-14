import { Link } from 'react-router-dom'
import { LogForm } from '../components/LogForm'
import { DailyLogs } from '../components/DailyLogs'
import { AddDeveloper } from '../components/AddDeveloper'
import { useDevelopers } from '../hooks/useDevelopers'
import { useLogs } from '../hooks/useLogs'

export function Dashboard() {
  const { developers, loading: devsLoading, createDeveloper } = useDevelopers()
  const { logs, loading: logsLoading, submitting, submitLog } = useLogs()

  if (devsLoading) {
    return (
      <div className="max-w-xl mx-auto px-6 py-16">
        <p className="text-sm text-[var(--color-text-secondary)]">Loading...</p>
      </div>
    )
  }

  return (
    <div className="max-w-xl mx-auto px-6 py-10">
      <header className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-medium tracking-tight">Watcher</h1>
          <p className="text-sm text-[var(--color-text-secondary)]">Daily developer progress</p>
        </div>
        <Link
          to="/admin"
          className="text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors"
        >
          Admin →
        </Link>
      </header>

      <section className="mb-12">
        <LogForm
          developers={developers}
          onSubmit={submitLog}
          submitting={submitting}
        />
        <div className="mt-3">
          <AddDeveloper onCreate={createDeveloper} />
        </div>
      </section>

      <section>
        <h2 className="text-xs tracking-wide uppercase text-[var(--color-text-secondary)] mb-4">
          Today's logs
        </h2>
        <DailyLogs logs={logs} loading={logsLoading} />
      </section>
    </div>
  )
}
