import { LogCard } from './LogCard'

export function DailyLogs({ logs, loading }) {
  if (loading) {
    return <p className="text-base text-[var(--color-text-secondary)]">Loading...</p>
  }

  if (logs.length === 0) {
    return (
      <p className="text-base text-[var(--color-text-secondary)] py-10 text-center">
        No logs submitted today yet.
      </p>
    )
  }

  return (
    <div>
      {logs.map(log => (
        <LogCard key={log.id} log={log} />
      ))}
    </div>
  )
}
