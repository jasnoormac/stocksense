import { useState, useCallback } from 'react'

export function useHistory() {
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('stocksense_history') || '[]')
    } catch {
      return []
    }
  })

  const refresh = useCallback(() => {
    try {
      setHistory(JSON.parse(localStorage.getItem('stocksense_history') || '[]'))
    } catch {
      setHistory([])
    }
  }, [])

  const getAnalysis = useCallback((symbol) => {
    return history.find(h => h.symbol === symbol) || null
  }, [history])

  const clearHistory = useCallback(() => {
    localStorage.removeItem('stocksense_history')
    setHistory([])
  }, [])

  return { history, refresh, getAnalysis, clearHistory }
}
