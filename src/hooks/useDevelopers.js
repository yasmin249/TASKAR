import { useState, useEffect, useCallback } from 'react'
import { fetchDevelopers, addDeveloper } from '../services/developers'

export function useDevelopers() {
  const [developers, setDevelopers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const refresh = useCallback(() => {
    setLoading(true)
    fetchDevelopers()
      .then(setDevelopers)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => { refresh() }, [refresh])

  const createDeveloper = useCallback(async (name, email) => {
    try {
      const dev = await addDeveloper(name, email)
      refresh()
      return { success: true, developer: dev }
    } catch (err) {
      return { success: false, error: err }
    }
  }, [refresh])

  return { developers, loading, error, createDeveloper }
}
