import { useState, useCallback } from 'react'
import { checkAndAwardBadges } from '../constants/badges'

export function useGame() {
  const [quizScore, setQuizScore] = useState(
    () => parseInt(localStorage.getItem('stocksense_quiz_score') || '0')
  )

  const addQuizPoints = useCallback((correct) => {
    if (correct) {
      const newScore = quizScore + 10
      setQuizScore(newScore)
      localStorage.setItem('stocksense_quiz_score', String(newScore))
      checkAndAwardBadges('quiz_correct')
    } else {
      checkAndAwardBadges('quiz_wrong')
    }
  }, [quizScore])

  const getPredictions = useCallback(() => {
    try {
      return JSON.parse(localStorage.getItem('stocksense_predictions') || '[]')
    } catch {
      return []
    }
  }, [])

  const addPrediction = useCallback((symbol, direction, reason) => {
    const predictions = getPredictions()
    const pred = {
      id: Date.now(),
      symbol,
      direction,
      reason,
      timestamp: Date.now(),
      resolved: false,
      correct: null,
    }
    localStorage.setItem('stocksense_predictions', JSON.stringify([pred, ...predictions].slice(0, 50)))
    checkAndAwardBadges('prediction_made')
    return pred
  }, [getPredictions])

  const resolvePrediction = useCallback((id, correct) => {
    const predictions = getPredictions()
    const updated = predictions.map(p => p.id === id ? { ...p, resolved: true, correct } : p)
    localStorage.setItem('stocksense_predictions', JSON.stringify(updated))
    if (correct) checkAndAwardBadges('prediction_correct')
  }, [getPredictions])

  const getPendingPredictions = useCallback(() => {
    const predictions = getPredictions()
    const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000
    return predictions.filter(p => !p.resolved && p.timestamp < sevenDaysAgo)
  }, [getPredictions])

  return { quizScore, addQuizPoints, getPredictions, addPrediction, resolvePrediction, getPendingPredictions }
}
