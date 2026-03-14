import { Link } from 'react-router-dom'
import { Filters } from '../components/admin/Filters'
import { StatusDistribution } from '../components/admin/StatusDistribution'
import { ActivityTimeline } from '../components/admin/ActivityTimeline'
import { DeveloperGrid } from '../components/admin/DeveloperGrid'
import { LogsTable } from '../components/admin/LogsTable'
import { useDevelopers } from '../hooks/useDevelopers'
import { useAdminLogs } from '../hooks/useAdminLogs'

export function Admin() {
  const { developers } = useDevelopers()
  const {
    logs,
    loading,
    filters,
    applyQuickFilter,
    setDeveloperFilter,
    setDateRange,
  } = useAdminLogs()

  const logCount = logs.length
  const devCount = new Set(logs.map(l => l.developer_id)).size

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-medium tracking-tight">Admin</h1>
          <p className="text-sm text-[var(--color-text-secondary)]">Team progress overview</p>
        </div>
        <Link
          to="/"
          className="text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors"
        >
          ← Back to log
        </Link>
      </header>

      <section className="mb-8">
        <Filters
          developers={developers}
          filters={filters}
          onQuickFilter={applyQuickFilter}
          onDeveloperChange={setDeveloperFilter}
          onDateChange={setDateRange}
        />
      </section>

      {loading ? (
        <p className="text-sm text-[var(--color-text-secondary)]">Loading...</p>
      ) : (
        <>
          {/* Summary */}
          <div className="flex gap-6 mb-8 text-sm">
            <div>
              <span className="text-2xl font-medium">{logCount}</span>
              <p className="text-xs text-[var(--color-text-secondary)]">Total logs</p>
            </div>
            <div>
              <span className="text-2xl font-medium">{devCount}</span>
              <p className="text-xs text-[var(--color-text-secondary)]">Developers</p>
            </div>
          </div>

          {/* Charts row */}
          <div className="grid grid-cols-2 gap-8 mb-10">
            <StatusDistribution logs={logs} />
            <ActivityTimeline logs={logs} />
          </div>

          {/* Developer grid */}
          <section className="mb-10">
            <DeveloperGrid logs={logs} />
          </section>

          {/* Full log list */}
          <section>
            <LogsTable logs={logs} />
          </section>
        </>
      )}
    </div>
  )
}
