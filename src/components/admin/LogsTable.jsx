const STATUS_EMOJI = {
  productive: '\u{1F7E2}',
  average: '\u{1F7E1}',
  blocked: '\u{1F534}',
}

export function LogsTable({ logs }) {
  if (logs.length === 0) {
    return (
      <p className="text-base text-[var(--color-text-secondary)] py-10 text-center">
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
      <h3 className="text-sm font-medium tracking-wide uppercase text-[var(--color-text-secondary)] mb-5">
        Log entries
      </h3>
      <div className="space-y-0 border border-[var(--color-border)] rounded-md overflow-hidden">
        {logs.map((log, i) => (
          <div
            key={log.id}
            className={`px-5 py-4 bg-white ${i !== logs.length - 1 ? 'border-b border-[var(--color-border)]' : ''}`}
          >
            <div className="flex items-center gap-3 mb-1.5">
              <span className="text-base font-medium">{log.developers?.name}</span>
              <span>{STATUS_EMOJI[log.status]}</span>
              <span className="text-sm text-[var(--color-text-secondary)] ml-auto">{formatDate(log.date)}</span>
            </div>
            {log.done_today && (
              <p className="text-base text-[var(--color-text)]">
                {log.done_today.split('\n').filter(Boolean).map((l, j) => (
                  <span key={j}>• {l}<br />(done today)</span>
                ))}
              </p>
            )}
            {log.in_progress && (
              <p className="text-base text-[var(--color-text-secondary)]">
                {log.in_progress.split('\n').filter(Boolean).map((l, j) => (
                  <span key={j}>→ {l}<br />(in progress)</span>
                ))}
              </p>
            )}
            {log.blockers && (
              <p className="text-base" style={{ color: 'var(--color-blocked)' }}>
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
