import { useState, useEffect, useCallback } from 'react'
import { fetchTodayLogs, upsertLog } from '../services/logs'

export function useLogs() {
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const refresh = useCallback(() => {
    setLoading(true)
    fetchTodayLogs()
      .then(setLogs)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => { refresh() }, [refresh])

  const submitLog = useCallback(async (log) => {
    setSubmitting(true)
    try {
      await upsertLog(log)
      refresh()
      return { success: true }
    } catch (err) {
      setError(err)
      return { success: false, error: err }
    } finally {
      setSubmitting(false)
    }
  }, [refresh])

  return { logs, loading, error, submitting, submitLog, refresh }
}
