import { useMode } from '../../context/ModeContext'
import { sentimentColor } from '../../utils/formatters'
import ScoreBar from '../shared/ScoreBar'

const BEGINNER_TRANSLATIONS = {
  'Bullish': 'Most investors feel positive about this stock right now',
  'Bearish': 'Most investors feel negative about this stock right now',
  'Neutral': 'Mixed feelings — investors are unsure which way this stock will go',
}

export default function SentimentPanel({ sentiment }) {
  const { isExpert } = useMode()
  if (!sentiment) return null

  const score = Math.round((sentiment.score || 0.5) * 100)
  const color = sentimentColor(sentiment.label)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Score */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{
          width: 72,
          height: 72,
          borderRadius: '50%',
          background: 'var(--surface)',
          border: `2px solid ${color}`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}>
          <span style={{ fontSize: 22, fontWeight: 800, color, fontFamily: 'var(--font-display)' }}>
            {score}
          </span>
          <span style={{ fontSize: 9, color: 'var(--text-dim)', textTransform: 'uppercase' }}>score</span>
        </div>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, color, marginBottom: 4 }}>
            {sentiment.label}
          </div>
          {!isExpert && BEGINNER_TRANSLATIONS[sentiment.label] && (
            <div style={{ fontSize: 13, color: 'var(--text-dim)' }}>
              {BEGINNER_TRANSLATIONS[sentiment.label]}
            </div>
          )}
          {sentiment.headline && (
            <div style={{ fontSize: 13, color: 'var(--text)', marginTop: 4, fontStyle: 'italic' }}>
              "{sentiment.headline}"
            </div>
          )}
        </div>
      </div>

      <ScoreBar score={score} label="Sentiment Score" />

      {/* Key Events */}
      {sentiment.keyEvents?.length > 0 && (
        <div>
          <div style={{ fontSize: 11, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>
            Key Market Events
          </div>
          {sentiment.keyEvents.map((event, i) => (
            <div key={i} style={{
              display: 'flex',
              gap: 8,
              padding: '8px 0',
              borderBottom: '1px solid var(--border)',
              fontSize: 13,
            }}>
              <span style={{ color: 'var(--accent)', flexShrink: 0 }}>→</span>
              <span style={{ color: 'var(--text)' }}>{event}</span>
            </div>
          ))}
        </div>
      )}

      {/* Recent News Snippets */}
      {sentiment.recentNews?.length > 0 && (
        <div>
          <div style={{ fontSize: 11, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>
            Recent Headlines
          </div>
          {sentiment.recentNews.map((item, i) => (
            <div key={i} style={{
              display: 'flex',
              gap: 8,
              alignItems: 'flex-start',
              padding: '8px 0',
              borderBottom: '1px solid var(--border)',
            }}>
              <span className={`pill ${item.sentiment === 'Positive' ? 'pill-green' : item.sentiment === 'Negative' ? 'pill-red' : 'pill-yellow'}`} style={{ fontSize: 10, flexShrink: 0, marginTop: 2 }}>
                {item.impact}
              </span>
              <span style={{ fontSize: 12, color: 'var(--text)' }}>{item.headline}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
