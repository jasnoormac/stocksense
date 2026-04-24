import { useNavigate } from 'react-router-dom'
import { useMode } from '../../context/ModeContext'
import { impactColor } from '../../utils/formatters'

const CATEGORY_ICONS = {
  Earnings: '📊', Macro: '🌍', Merger: '🤝', IPO: '🚀',
  Policy: '⚖️', Geopolitical: '🌐', Collaboration: '🔗', Product: '📦',
}

const IMPACT_BORDER = {
  Positive: 'var(--accent)',
  Negative: 'var(--red)',
  Neutral: 'var(--yellow)',
}

export default function NewsCard({ item }) {
  const navigate = useNavigate()
  const { isExpert } = useMode()
  const borderColor = IMPACT_BORDER[item.impact] || 'var(--border)'
  const icon = CATEGORY_ICONS[item.category] || '📰'

  return (
    <div style={{
      background: 'var(--surface)',
      border: `1px solid ${borderColor}`,
      borderRadius: 'var(--radius)',
      padding: 16,
      transition: 'all 0.2s',
    }}>
      {/* Header row */}
      <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', marginBottom: 10 }}>
        <span style={{ fontSize: 20 }}>{icon}</span>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 6 }}>
            {item.category && (
              <span className="pill pill-dim">{item.category}</span>
            )}
            <span className={`pill ${impactColor(item.impact)}`}>{item.impact}</span>
            {item.importance === 'High' && (
              <span className="pill pill-red">BREAKING</span>
            )}
            {item.timeAgo && (
              <span style={{ fontSize: 11, color: 'var(--text-faint)', alignSelf: 'center' }}>{item.timeAgo}</span>
            )}
          </div>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', lineHeight: 1.4, marginBottom: 6 }}>
            {item.headline}
          </div>
        </div>
      </div>

      {/* Summary */}
      <div style={{ fontSize: 13, color: 'var(--text-dim)', lineHeight: 1.6, marginBottom: 10 }}>
        {item.summary}
      </div>

      {/* Analyst take */}
      {item.analystTake && (
        <div style={{
          fontSize: 12,
          color: 'var(--text)',
          fontStyle: 'italic',
          padding: '8px 12px',
          background: 'var(--bg2)',
          borderLeft: `2px solid ${borderColor}`,
          marginBottom: 10,
        }}>
          💼 {item.analystTake}
        </div>
      )}

      {/* Beginner "what this means for you" */}
      {!isExpert && item.summary && (
        <div style={{
          fontSize: 12,
          color: 'var(--blue)',
          padding: '6px 10px',
          background: 'var(--blue-dim)',
          borderRadius: 'var(--radius)',
          marginBottom: 10,
        }}>
          💡 What this means: {item.impact === 'Positive' ? 'This is generally good news for investors.' : item.impact === 'Negative' ? 'This could put downward pressure on related stocks.' : 'Markets are watching this closely.'}
        </div>
      )}

      {/* Affected stocks */}
      {item.affectedStocks?.length > 0 && (
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ fontSize: 11, color: 'var(--text-dim)' }}>Affected:</span>
          {item.affectedStocks.map(ticker => (
            <button
              key={ticker}
              className="pill pill-green"
              style={{ cursor: 'pointer' }}
              onClick={() => navigate(`/research/${ticker}`)}
            >
              {ticker} →
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
