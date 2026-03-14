const STATUS_EMOJI = {
  productive: '\u{1F7E2}',
  average: '\u{1F7E1}',
  blocked: '\u{1F534}',
}

export function LogsTable({ logs }) {
  if (logs.length === 0) {
    return (
      <p className="text-sm text-[var(--color-text-secondary)] py-8 text-center">
        No logs found for this filter.
      </p>
    )
  }

  function formatDate(d) {
    return new Date(d + 'T00:00:00').toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    })
  }

  return (
    <div>
      <h3 className="text-xs tracking-wide uppercase text-[var(--color-text-secondary)] mb-4">
        Log entries
      </h3>
      <div className="space-y-0 border border-[var(--color-border)] rounded-md overflow-hidden">
        {logs.map((log, i) => (
          <div
            key={log.id}
            className={`px-4 py-3 bg-white ${i !== logs.length - 1 ? 'border-b border-[var(--color-border)]' : ''}`}
          >
            <div className="flex items-center gap-3 mb-1">
              <span className="text-sm font-medium">{log.developers?.name}</span>
              <span>{STATUS_EMOJI[log.status]}</span>
              <span className="text-xs text-[var(--color-text-secondary)] ml-auto">{formatDate(log.date)}</span>
            </div>
            {log.done_today && (
              <p className="text-sm text-[var(--color-text)]">
                {log.done_today.split('\n').filter(Boolean).map((l, j) => (
                  <span key={j}>• {l}<br /></span>
                ))}
              </p>
            )}
            {log.in_progress && (
              <p className="text-sm text-[var(--color-text-secondary)]">
                {log.in_progress.split('\n').filter(Boolean).map((l, j) => (
                  <span key={j}>→ {l}<br /></span>
                ))}
              </p>
            )}
            {log.blockers && (
              <p className="text-sm" style={{ color: 'var(--color-blocked)' }}>
                {log.blockers.split('\n').filter(Boolean).map((l, j) => (
                  <span key={j}>⚠ {l}<br /></span>
                ))}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
