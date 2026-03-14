import { useState, useEffect, useCallback } from 'react'
import { fetchFilteredLogs } from '../services/logs'

function today() {
  return new Date().toISOString().split('T')[0]
}

function yesterday() {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  return d.toISOString().split('T')[0]
}

function daysAgo(n) {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return d.toISOString().split('T')[0]
}

export const QUICK_FILTERS = {
  today: { label: 'Today', getRange: () => ({ dateFrom: today(), dateTo: today() }) },
  yesterday: { label: 'Yesterday', getRange: () => ({ dateFrom: yesterday(), dateTo: yesterday() }) },
  week: { label: 'Last 7 days', getRange: () => ({ dateFrom: daysAgo(6), dateTo: today() }) },
  month: { label: 'Last 30 days', getRange: () => ({ dateFrom: daysAgo(29), dateTo: today() }) },
}

export function useAdminLogs() {
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filters, setFilters] = useState({
    developerId: '',
    dateFrom: daysAgo(6),
    dateTo: today(),
    quick: 'week',
  })

  const applyQuickFilter = useCallback((key) => {
    const range = QUICK_FILTERS[key].getRange()
    setFilters(f => ({ ...f, ...range, quick: key }))
  }, [])

  const setDeveloperFilter = useCallback((developerId) => {
    setFilters(f => ({ ...f, developerId }))
  }, [])

  const setDateRange = useCallback((dateFrom, dateTo) => {
    setFilters(f => ({ ...f, dateFrom, dateTo, quick: '' }))
  }, [])

  const refresh = useCallback(() => {
    setLoading(true)
    fetchFilteredLogs({
      developerId: filters.developerId || undefined,
      dateFrom: filters.dateFrom || undefined,
      dateTo: filters.dateTo || undefined,
    })
      .then(setLogs)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [filters])

  useEffect(() => { refresh() }, [refresh])

  return {
    logs,
    loading,
    error,
    filters,
    applyQuickFilter,
    setDeveloperFilter,
    setDateRange,
  }
}
