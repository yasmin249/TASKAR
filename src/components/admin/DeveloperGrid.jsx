const STATUS_COLOR = {
  productive: 'var(--color-productive)',
  average: 'var(--color-average)',
  blocked: 'var(--color-blocked)',
}

export function DeveloperGrid({ logs }) {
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
      <h3 className="text-sm font-medium tracking-wide uppercase text-[var(--color-text-secondary)] mb-5">
        Per developer
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {devs.map(dev => {
          const total = dev.logs.length

          return (
            <div key={dev.name} className="p-4 sm:p-5 border border-[var(--color-border)] rounded-md bg-white">
              <div className="flex items-center justify-between mb-3">
                <span className="text-base font-medium">{dev.name}</span>
              </div>

              {/* Status bar */}
              <div className="flex h-2 rounded-full overflow-hidden mb-3">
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

              <div className="flex flex-wrap gap-3 sm:gap-4 text-sm text-[var(--color-text-secondary)]">
                <span>{total} log{total !== 1 ? 's' : ''}</span>
                <span>{dev.statuses.productive} productive</span>
                <span>{dev.statuses.average} average</span>
                <span>{dev.statuses.blocked} blocked</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
