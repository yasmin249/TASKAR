import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'

const STATUS_CONFIG = {
  productive: { label: 'Productive', color: 'var(--color-productive)' },
  average: { label: 'Average', color: 'var(--color-average)' },
  blocked: { label: 'Blocked', color: 'var(--color-blocked)' },
}

export function StatusDistribution({ logs }) {
  const counts = logs.reduce((acc, log) => {
    acc[log.status] = (acc[log.status] || 0) + 1
    return acc
  }, {})

  const data = Object.entries(STATUS_CONFIG)
    .map(([key, config]) => ({
      name: config.label,
      value: counts[key] || 0,
      color: config.color,
    }))
    .filter(d => d.value > 0)

  if (data.length === 0) return null

  const total = data.reduce((s, d) => s + d.value, 0)

  return (
    <div>
      <h3 className="text-sm font-medium tracking-wide uppercase text-[var(--color-text-secondary)] mb-5">
        Status distribution
      </h3>
      <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
        <div className="w-36 h-36 sm:w-44 sm:h-44">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={28}
                outerRadius={55}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => [`${value} logs`, '']}
                contentStyle={{ fontSize: '14px', border: '1px solid var(--color-border)', borderRadius: '6px' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-2 sm:space-y-3">
          {data.map(d => (
            <div key={d.name} className="flex items-center gap-2.5 text-sm sm:text-base">
              <span className="w-3 h-3 rounded-full" style={{ background: d.color }} />
              <span className="text-[var(--color-text)]">{d.name}</span>
              <span className="text-[var(--color-text-secondary)]">
                {d.value} ({Math.round((d.value / total) * 100)}%)
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
