const STATUS_EMOJI = {
  productive: '\u{1F7E2}',
  average: '\u{1F7E1}',
  blocked: '\u{1F534}',
}

const STATUS_COLOR = {
  productive: 'var(--color-productive)',
  average: 'var(--color-average)',
  blocked: 'var(--color-blocked)',
}

export function DeveloperGrid({ logs }) {
  // Group by developer, show latest status + stats
  const byDev = {}
  logs.forEach(log => {
    const name = log.developers?.name || 'Unknown'
    if (!byDev[name]) {
      byDev[name] = { name, logs: [], statuses: { productive: 0, average: 0, blocked: 0 } }
    }
    byDev[name].logs.push(log)
    byDev[name].statuses[log.status]++
  })

  const devs = Object.values(byDev).sort((a, b) => a.name.localeCompare(b.name))

  if (devs.length === 0) return null

  return (
    <div>
      <h3 className="text-xs tracking-wide uppercase text-[var(--color-text-secondary)] mb-4">
        Per developer
      </h3>
      <div className="grid grid-cols-2 gap-3">
        {devs.map(dev => {
          const total = dev.logs.length
          const latest = dev.logs.sort((a, b) => b.date.localeCompare(a.date))[0]

          return (
            <div key={dev.name} className="p-4 border border-[var(--color-border)] rounded-md bg-white">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium">{dev.name}</span>
                <span>{STATUS_EMOJI[latest.status]}</span>
              </div>

              {/* Status bar */}
              <div className="flex h-1.5 rounded-full overflow-hidden mb-2">
                {['productive', 'average', 'blocked'].map(s => {
                  const pct = (dev.statuses[s] / total) * 100
                  if (pct === 0) return null
                  return (
                    <div
                      key={s}
                      style={{ width: `${pct}%`, background: STATUS_COLOR[s] }}
                    />
                  )
                })}
              </div>

              <div className="flex gap-3 text-xs text-[var(--color-text-secondary)]">
                <span>{total} log{total !== 1 ? 's' : ''}</span>
                <span>{dev.statuses.productive} productive</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
