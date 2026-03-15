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
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
        <p className="text-base text-[var(--color-text-secondary)]">Loading...</p>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <header className="mb-8 sm:mb-12 flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">Watcher</h1>
          <p className="text-sm sm:text-base text-[var(--color-text-secondary)]">Daily developer progress</p>
        </div>
        <Link
          to="/admin"
          className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors"
        >
          Admin →
        </Link>
      </header>

      <section className="mb-10 sm:mb-14">
        <LogForm
          developers={developers}
          onSubmit={submitLog}
          submitting={submitting}
        />
        <div className="mt-4">
          <AddDeveloper onCreate={createDeveloper} />
        </div>
      </section>

      <section>
        <h2 className="text-sm font-medium tracking-wide uppercase text-[var(--color-text-secondary)] mb-5">
          Today's logs
        </h2>
        <DailyLogs logs={logs} loading={logsLoading} />
      </section>
    </div>
  )
}
