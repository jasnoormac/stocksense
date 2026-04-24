export function computeWeightedScore(recommendation) {
  if (!recommendation) return 0
  const { sentimentScore = 0, fundamentalScore = 0, technicalScore = 0 } = recommendation
  return Math.round(sentimentScore * 0.35 + fundamentalScore * 0.40 + technicalScore * 0.25)
}

export function scoreLabel(score) {
  if (score >= 75) return 'Strong Buy'
  if (score >= 60) return 'Buy'
  if (score >= 45) return 'Hold'
  if (score >= 30) return 'Underperform'
  return 'Sell'
}

export function scoreColorClass(score) {
  if (score >= 65) return 'pill-green'
  if (score >= 45) return 'pill-yellow'
  return 'pill-red'
}

export function portfolioRiskScore(holdings, analyses) {
  if (!holdings.length) return 0
  let total = 0
  holdings.forEach(h => {
    const a = analyses[h.symbol]
    const safety = a?.safetyScore?.score || 50
    total += (100 - safety)
  })
  return Math.round(total / holdings.length)
}

export function diversificationScore(holdings) {
  const sectors = new Set(holdings.map(h => h.sector).filter(Boolean))
  const count = sectors.size
  if (count >= 5) return 100
  if (count === 4) return 80
  if (count === 3) return 60
  if (count === 2) return 40
  if (count === 1) return 20
  return 0
}
