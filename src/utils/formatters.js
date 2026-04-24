export function formatCurrency(n, decimals = 2) {
  if (n == null) return '$—'
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(n)
}

export function formatLargeCurrency(n) {
  if (n == null) return '$—'
  if (n >= 1e12) return `$${(n / 1e12).toFixed(2)}T`
  if (n >= 1e9) return `$${(n / 1e9).toFixed(2)}B`
  if (n >= 1e6) return `$${(n / 1e6).toFixed(2)}M`
  return formatCurrency(n)
}

export function formatPercent(n, showSign = true) {
  if (n == null) return '—'
  const formatted = `${Math.abs(n).toFixed(1)}%`
  if (!showSign) return formatted
  return n >= 0 ? `+${formatted}` : `-${formatted}`
}

export function formatNumber(n) {
  if (n == null) return '—'
  return new Intl.NumberFormat('en-US').format(n)
}

export function scoreColor(score) {
  if (score >= 70) return 'var(--accent)'
  if (score >= 50) return 'var(--yellow)'
  return 'var(--red)'
}

export function sentimentColor(label) {
  const l = (label || '').toLowerCase()
  if (l.includes('bull') || l.includes('positive')) return 'var(--accent)'
  if (l.includes('bear') || l.includes('negative')) return 'var(--red)'
  return 'var(--yellow)'
}

export function impactColor(impact) {
  const i = (impact || '').toLowerCase()
  if (i === 'positive') return 'pill-green'
  if (i === 'negative') return 'pill-red'
  return 'pill-yellow'
}

export function timeAgo(timestamp) {
  if (!timestamp) return ''
  const diff = Date.now() - timestamp
  const m = Math.floor(diff / 60000)
  if (m < 1) return 'just now'
  if (m < 60) return `${m}m ago`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h}h ago`
  return `${Math.floor(h / 24)}d ago`
}

export function safetyLabel(score) {
  if (score >= 81) return { label: 'Very Safe', color: 'var(--accent)' }
  if (score >= 61) return { label: 'Moderately Safe', color: 'var(--accent)' }
  if (score >= 31) return { label: 'Moderate Risk', color: 'var(--yellow)' }
  return { label: 'High Risk', color: 'var(--red)' }
}

export function verdictColor(verdict) {
  const v = (verdict || '').toLowerCase()
  if (v === 'buy' || v === 'strong buy') return 'var(--accent)'
  if (v === 'sell' || v === 'strong sell') return 'var(--red)'
  return 'var(--yellow)'
}
