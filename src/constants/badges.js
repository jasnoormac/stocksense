export const BADGES = [
  { id: 'first_analysis', name: 'First Look', description: 'Completed your first stock analysis', icon: '👁️', color: 'blue' },
  { id: 'value_hunter', name: 'Value Hunter', description: 'Found a stock trading below its DCF intrinsic value', icon: '🔍', color: 'green' },
  { id: 'diversified', name: 'Diversification Master', description: 'Held stocks in 4+ sectors simultaneously', icon: '🗂️', color: 'blue' },
  { id: 'quiz_streak_3', name: 'Quiz Streak', description: 'Got 3 quiz questions right in a row', icon: '🔥', color: 'yellow' },
  { id: 'quiz_streak_5', name: 'Hot Streak', description: 'Got 5 quiz questions right in a row', icon: '⚡', color: 'yellow' },
  { id: 'bear_spotter', name: 'Bear Spotter', description: 'Identified a bearish stock (score under 40)', icon: '🐻', color: 'red' },
  { id: 'bull_finder', name: 'Bull Finder', description: 'Identified a strongly bullish stock (score over 75)', icon: '🐂', color: 'green' },
  { id: 'news_reader', name: 'Market Pulse', description: 'Read the news feed 5 times', icon: '📰', color: 'blue' },
  { id: 'history_buff', name: 'History Buff', description: 'Read the origin story of 5 companies', icon: '📚', color: 'blue' },
  { id: 'portfolio_profit', name: 'In The Green', description: 'Achieved a positive return in your virtual portfolio', icon: '💰', color: 'green' },
  { id: 'portfolio_10k', name: 'Ten K Club', description: 'Reached $110,000 in virtual portfolio value', icon: '💎', color: 'yellow' },
  { id: 'first_prediction', name: 'Oracle Trainee', description: 'Made your first stock price prediction', icon: '🔮', color: 'blue' },
  { id: 'prediction_correct', name: 'Market Oracle', description: 'Got a price prediction correct', icon: '🎯', color: 'green' },
  { id: 'prediction_streak_3', name: 'Prediction Streak', description: 'Got 3 predictions right in a row', icon: '🏆', color: 'yellow' },
  { id: 'challenge_complete', name: 'Challenge Accepted', description: 'Completed your first weekly challenge', icon: '🎮', color: 'green' },
  { id: 'analyst_5', name: 'Junior Analyst', description: 'Analyzed 5 different stocks', icon: '📊', color: 'blue' },
  { id: 'analyst_10', name: 'Senior Analyst', description: 'Analyzed 10 different stocks', icon: '🧠', color: 'yellow' },
  { id: 'analyst_20', name: 'Chief Analyst', description: 'Analyzed 20 different stocks', icon: '👑', color: 'yellow' },
  { id: 'custom_research', name: 'Treasure Hunter', description: 'Researched a company not in the top 40 list', icon: '🗺️', color: 'blue' },
  { id: 'quiz_master', name: 'Quiz Master', description: 'Answered 25 quiz questions correctly', icon: '🎓', color: 'green' },
  { id: 'first_buy', name: 'First Trade', description: 'Made your first virtual stock purchase', icon: '🛒', color: 'blue' },
  { id: 'macro_reader', name: 'Macro Thinker', description: 'Read the macro factors section 3 times', icon: '🌍', color: 'blue' },
]

export function getBadge(id) {
  return BADGES.find(b => b.id === id)
}

export function getEarnedBadges() {
  try {
    return JSON.parse(localStorage.getItem('stocksense_badges') || '[]')
  } catch {
    return []
  }
}

export function awardBadge(id) {
  const earned = getEarnedBadges()
  if (earned.includes(id)) return false
  localStorage.setItem('stocksense_badges', JSON.stringify([...earned, id]))
  return true
}

export function checkAndAwardBadges(action, data = {}) {
  const awarded = []

  if (action === 'analysis') {
    const history = JSON.parse(localStorage.getItem('stocksense_history') || '[]')
    if (history.length >= 1 && awardBadge('first_analysis')) awarded.push('first_analysis')
    if (history.length >= 5 && awardBadge('analyst_5')) awarded.push('analyst_5')
    if (history.length >= 10 && awardBadge('analyst_10')) awarded.push('analyst_10')
    if (history.length >= 20 && awardBadge('analyst_20')) awarded.push('analyst_20')
    if (data.isCustom && awardBadge('custom_research')) awarded.push('custom_research')
    const score = data.score || 0
    if (score >= 75 && awardBadge('bull_finder')) awarded.push('bull_finder')
    if (score < 40 && awardBadge('bear_spotter')) awarded.push('bear_spotter')
    const verdict = data.dcfVerdict || ''
    if (verdict.toLowerCase().includes('undervalued') && awardBadge('value_hunter')) awarded.push('value_hunter')
  }

  if (action === 'news_read') {
    const count = parseInt(localStorage.getItem('stocksense_news_reads') || '0') + 1
    localStorage.setItem('stocksense_news_reads', String(count))
    if (count >= 5 && awardBadge('news_reader')) awarded.push('news_reader')
  }

  if (action === 'origin_read') {
    const count = parseInt(localStorage.getItem('stocksense_origin_reads') || '0') + 1
    localStorage.setItem('stocksense_origin_reads', String(count))
    if (count >= 5 && awardBadge('history_buff')) awarded.push('history_buff')
  }

  if (action === 'portfolio_buy') {
    if (awardBadge('first_buy')) awarded.push('first_buy')
    if (data.profit > 0 && awardBadge('portfolio_profit')) awarded.push('portfolio_profit')
    if (data.totalValue >= 110000 && awardBadge('portfolio_10k')) awarded.push('portfolio_10k')
  }

  if (action === 'quiz_correct') {
    const total = parseInt(localStorage.getItem('stocksense_quiz_total_correct') || '0') + 1
    localStorage.setItem('stocksense_quiz_total_correct', String(total))
    if (total >= 25 && awardBadge('quiz_master')) awarded.push('quiz_master')
    const streak = parseInt(localStorage.getItem('stocksense_quiz_streak') || '0') + 1
    localStorage.setItem('stocksense_quiz_streak', String(streak))
    if (streak >= 3 && awardBadge('quiz_streak_3')) awarded.push('quiz_streak_3')
    if (streak >= 5 && awardBadge('quiz_streak_5')) awarded.push('quiz_streak_5')
  }

  if (action === 'quiz_wrong') {
    localStorage.setItem('stocksense_quiz_streak', '0')
  }

  if (action === 'prediction_made') {
    if (awardBadge('first_prediction')) awarded.push('first_prediction')
  }

  if (action === 'prediction_correct') {
    if (awardBadge('prediction_correct')) awarded.push('prediction_correct')
    const streak = parseInt(localStorage.getItem('stocksense_pred_streak') || '0') + 1
    localStorage.setItem('stocksense_pred_streak', String(streak))
    if (streak >= 3 && awardBadge('prediction_streak_3')) awarded.push('prediction_streak_3')
  }

  if (action === 'challenge_complete') {
    if (awardBadge('challenge_complete')) awarded.push('challenge_complete')
  }

  return awarded
}
