import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'

const STATUS_COLORS = {
  productive: 'var(--color-productive)',
  average: 'var(--color-average)',
  blocked: 'var(--color-blocked)',
}

export function ActivityTimeline({ logs }) {
  // Group logs by date, count statuses
  const byDate = {}
  logs.forEach(log => {
    if (!byDate[log.date]) byDate[log.date] = { date: log.date, productive: 0, average: 0, blocked: 0, total: 0 }
    byDate[log.date][log.status]++
    byDate[log.date].total++
  })

  const data = Object.values(byDate).sort((a, b) => a.date.localeCompare(b.date))

  if (data.length === 0) return null

  function formatDate(d) {
    const date = new Date(d + 'T00:00:00')
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  return (
    <div>
      <h3 className="text-xs tracking-wide uppercase text-[var(--color-text-secondary)] mb-4">
        Daily activity
      </h3>
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barGap={0}>
            <XAxis
              dataKey="date"
              tickFormatter={formatDate}
              tick={{ fontSize: 11, fill: 'var(--color-text-secondary)' }}
              axisLine={{ stroke: 'var(--color-border)' }}
              tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fontSize: 11, fill: 'var(--color-text-secondary)' }}
              axisLine={false}
              tickLine={false}
              width={24}
            />
            <Tooltip
              labelFormatter={formatDate}
              contentStyle={{ fontSize: '12px', border: '1px solid var(--color-border)', borderRadius: '6px' }}
            />
            <Bar dataKey="productive" stackId="status" fill={STATUS_COLORS.productive} radius={[0, 0, 0, 0]} />
            <Bar dataKey="average" stackId="status" fill={STATUS_COLORS.average} />
            <Bar dataKey="blocked" stackId="status" fill={STATUS_COLORS.blocked} radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
