import { useState, useEffect, useCallback } from 'react'
import { getTrending } from '../lib/api'

export function useMarketData() {
  const [movers, setMovers] = useState([])
  const [sets, setSets] = useState([])
  const [moversLoading, setMoversLoading] = useState(true)
  const [setsLoading, setSetsLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchData = useCallback(async () => {
    setMoversLoading(true)
    setSetsLoading(true)
    setError(null)

    // Fetch independently so one doesn't block the other
    getTrending('sets')
      .then(data => setSets(data.sets || []))
      .catch(() => {})
      .finally(() => setSetsLoading(false))

    getTrending('movers')
      .then(data => setMovers(data.cards || []))
      .catch(() => setError('Failed to load market data'))
      .finally(() => setMoversLoading(false))
  }, [])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const isLoading = moversLoading && setsLoading

  return { movers, sets, isLoading, moversLoading, setsLoading, error, refetch: fetchData }
}
