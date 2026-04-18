import { useState, useCallback, useRef } from 'react'
import { searchCards } from '../lib/api'

export function useCards() {
  const [results, setResults] = useState(null)
  const [isSearching, setIsSearching] = useState(false)
  const [error, setError] = useState(null)
  const cacheRef = useRef(new Map())

  const search = useCallback(async (query) => {
    if (!query.trim()) {
      setResults(null)
      return
    }

    // Check cache
    if (cacheRef.current.has(query)) {
      setResults(cacheRef.current.get(query))
      return
    }

    setIsSearching(true)
    setError(null)

    try {
      const data = await searchCards(query)
      cacheRef.current.set(query, data)
      setResults(data)
    } catch (err) {
      setError('Failed to search cards')
      setResults(null)
    } finally {
      setIsSearching(false)
    }
  }, [])

  const clearResults = useCallback(() => {
    setResults(null)
    setError(null)
  }, [])

  return { results, isSearching, error, search, clearResults }
}
