const STATUS_EMOJI = {
  productive: '\u{1F7E2}',
  average: '\u{1F7E1}',
  blocked: '\u{1F534}',
}

const STATUS_LABEL = {
  productive: 'Productive',
  average: 'Average',
  blocked: 'Blocked',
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
            className={`px-4 sm:px-6 py-4 sm:py-5 bg-white ${i !== logs.length - 1 ? 'border-b border-[var(--color-border)]' : ''}`}
          >
            {/* Header: name, status, date */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
              <span className="text-base sm:text-lg font-medium">{log.developers?.name}</span>
              <span className="text-sm sm:text-base">{STATUS_EMOJI[log.status]} {STATUS_LABEL[log.status]}</span>
              <span className="text-sm text-[var(--color-text-secondary)] sm:ml-auto">{formatDate(log.date)}</span>
            </div>

            {/* Full log details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 sm:gap-y-4">
              <Section label="Done Today" text={log.done_today} />
              <Section label="In Progress" text={log.in_progress} />
              <Section label="Blockers" text={log.blockers} empty="None" highlight />
              <Section label="Tomorrow" text={log.tomorrow} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Section({ label, text, empty, highlight }) {
  const hasContent = text && text.trim()

  return (
    <div>
      <p className="text-sm font-medium tracking-wide uppercase text-[var(--color-text-secondary)] mb-1">
        {label}
      </p>
      {hasContent ? (
        <div className={highlight ? 'text-[var(--color-blocked)]' : ''}>
          {text.split('\n').filter(Boolean).map((line, i) => (
            <p key={i} className="text-base">{line}</p>
          ))}
        </div>
      ) : (
        <p className="text-base text-[var(--color-text-secondary)] italic">
          {empty || '—'}
        </p>
      )}
    </div>
  )
}
