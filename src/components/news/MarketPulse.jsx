import { useMode } from '../../context/ModeContext'

export default function MarketPulse({ pulse }) {
  const { isExpert } = useMode()
  if (!pulse) return null

  const { sentiment, topMover, biggestDrop, keyTheme } = pulse
  const isPos = sentiment === 'Bullish'
  const isNeg = sentiment === 'Bearish'

  return (
    <div style={{
      background: 'var(--surface)',
      border: `1px solid ${isPos ? 'var(--accent)' : isNeg ? 'var(--red)' : 'var(--yellow)'}`,
      borderRadius: 'var(--radius)',
      padding: '12px 16px',
      display: 'flex',
      gap: 16,
      alignItems: 'center',
      flexWrap: 'wrap',
      marginBottom: 16,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span className="live-dot" />
        <span style={{ fontSize: 11, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1 }}>Market Pulse</span>
        <span style={{
          fontSize: 13,
          fontWeight: 700,
          color: isPos ? 'var(--accent)' : isNeg ? 'var(--red)' : 'var(--yellow)',
        }}>
          {sentiment}
        </span>
      </div>

      <div style={{ height: 20, width: 1, background: 'var(--border)' }} />

      {topMover && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 11, color: 'var(--text-dim)' }}>Top Mover:</span>
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent)' }}>{topMover}</span>
        </div>
      )}

      {biggestDrop && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 11, color: 'var(--text-dim)' }}>Biggest Drop:</span>
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--red)' }}>{biggestDrop}</span>
        </div>
      )}

      {keyTheme && (
        <div style={{ flex: 1, minWidth: 0, marginLeft: 8 }}>
          <span style={{ fontSize: 12, color: 'var(--text-dim)', fontStyle: 'italic' }}>{keyTheme}</span>
        </div>
      )}
    </div>
  )
}
