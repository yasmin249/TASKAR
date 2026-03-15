const STATUS_MAP = {
  productive: { emoji: '\u{1F7E2}', color: 'var(--color-productive)' },
  average: { emoji: '\u{1F7E1}', color: 'var(--color-average)' },
  blocked: { emoji: '\u{1F534}', color: 'var(--color-blocked)' },
}

export function LogCard({ log }) {
  const status = STATUS_MAP[log.status] || STATUS_MAP.average
  const name = log.developers?.name || 'Unknown'

  return (
    <div className="py-5 border-b border-[var(--color-border)] last:border-b-0">
      <div className="flex items-center gap-2 mb-2">
        <span className="font-medium text-base">{name}</span>
        <span>{status.emoji}</span>
      </div>

      {log.done_today && (
        <div className="ml-1 mb-1.5">
          {log.done_today.split('\n').filter(Boolean).map((line, i) => (
            <p key={i} className="text-base text-[var(--color-text)]">• {line}</p>
          ))}
        </div>
      )}

      {log.in_progress && (
        <div className="ml-1">
          {log.in_progress.split('\n').filter(Boolean).map((line, i) => (
            <p key={i} className="text-base text-[var(--color-text-secondary)]">→ {line}</p>
          ))}
        </div>
      )}

      {log.blockers && (
        <div className="ml-1 mt-1.5">
          {log.blockers.split('\n').filter(Boolean).map((line, i) => (
            <p key={i} className="text-base" style={{ color: STATUS_MAP.blocked.color }}>⚠ {line}</p>
          ))}
        </div>
      )}
    </div>
  )
}
