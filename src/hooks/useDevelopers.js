import { useState, useEffect } from 'react'
import { fetchDevelopers } from '../services/developers'

export function useDevelopers() {
  const [developers, setDevelopers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchDevelopers()
      .then(setDevelopers)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [])

  return { developers, loading, error }
}
