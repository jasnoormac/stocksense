import { useMode } from '../../context/ModeContext'
import Tooltip from '../learn/Tooltip'
import ScoreBar from '../shared/ScoreBar'

const RSI_LABELS = {
  'Overbought': { color: 'var(--red)', beginner: 'Too many people are buying — the price might drop soon' },
  'Oversold': { color: 'var(--blue)', beginner: 'Too many people are selling — the price might recover soon' },
  'Neutral': { color: 'var(--yellow)', beginner: 'Buying and selling are roughly balanced right now' },
  'Bullish': { color: 'var(--accent)', beginner: 'Momentum is pointing upward' },
}

export default function TechnicalsPanel({ technicals }) {
  const { isExpert } = useMode()
  if (!technicals) return null

  const { rsi, movingAverage, trend, support, resistance, explanation } = technicals
  const rsiMeta = RSI_LABELS[rsi?.signal] || { color: 'var(--text-dim)', beginner: rsi?.explanation }
  const isGolden = movingAverage?.signal?.toLowerCase().includes('golden')
  const isDeath = movingAverage?.signal?.toLowerCase().includes('death')

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* RSI */}
      {rsi && (
        <div className="card" style={{ padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span style={{ fontSize: 12, color: 'var(--text-dim)' }}>
              <Tooltip term="rsi">RSI (Relative Strength Index)</Tooltip>
            </span>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <span style={{ fontWeight: 700, fontSize: 20, color: rsiMeta.color }}>{rsi.value}</span>
              <span className="pill" style={{ background: 'rgba(0,0,0,0.2)', color: rsiMeta.color, fontSize: 10 }}>
                {rsi.signal}
              </span>
            </div>
          </div>
          <div style={{ position: 'relative', height: 8, background: 'var(--text-faint)', borderRadius: 4, marginBottom: 8 }}>
            <div style={{
              position: 'absolute',
              left: '30%',
              right: '30%',
              top: 0,
              bottom: 0,
              background: 'var(--accent-dim)',
              borderRadius: 2,
            }} />
            <div style={{
              position: 'absolute',
              left: `${rsi.value}%`,
              top: -4,
              width: 16,
              height: 16,
              borderRadius: '50%',
              background: rsiMeta.color,
              transform: 'translateX(-50%)',
              border: '2px solid var(--bg2)',
            }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--text-faint)' }}>
            <span>0 — Oversold</span>
            <span>30</span>
            <span>70</span>
            <span>100 — Overbought</span>
          </div>
          {!isExpert && (
            <div style={{ fontSize: 12, color: 'var(--text-dim)', marginTop: 10, padding: '8px', background: 'var(--blue-dim)', borderRadius: 'var(--radius)' }}>
              💡 {rsiMeta.beginner}
            </div>
          )}
          {isExpert && rsi.explanation && (
            <div style={{ fontSize: 11, color: 'var(--text-faint)', marginTop: 8 }}>{rsi.explanation}</div>
          )}
        </div>
      )}

      {/* Moving Average Signal */}
      {movingAverage && (
        <div style={{
          padding: 14,
          background: isGolden ? 'var(--accent-dim)' : isDeath ? 'var(--red-dim)' : 'var(--surface)',
          border: `1px solid ${isGolden ? 'var(--accent)' : isDeath ? 'var(--red)' : 'var(--border)'}`,
          borderRadius: 'var(--radius)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 12, color: 'var(--text-dim)' }}>
              <Tooltip term="moving_average">Moving Average Signal</Tooltip>
            </span>
            <span style={{
              fontWeight: 700,
              color: isGolden ? 'var(--accent)' : isDeath ? 'var(--red)' : 'var(--yellow)',
              fontSize: 14,
            }}>
              {movingAverage.signal}
            </span>
          </div>
          {movingAverage.explanation && !isExpert && (
            <div style={{ fontSize: 12, color: 'var(--text-dim)', marginTop: 8 }}>
              {isGolden ? '✅ Short-term price trend crossed above long-term — a historically bullish signal' :
               isDeath ? '⚠️ Short-term price trend crossed below long-term — a warning sign' :
               movingAverage.explanation}
            </div>
          )}
        </div>
      )}

      {/* Trend + Support/Resistance */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
        {trend && (
          <div className="card" style={{ padding: 12, textAlign: 'center' }}>
            <div style={{ fontSize: 10, color: 'var(--text-dim)', marginBottom: 4 }}>TREND</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: trend.toLowerCase().includes('up') ? 'var(--accent)' : trend.toLowerCase().includes('down') ? 'var(--red)' : 'var(--yellow)' }}>
              {trend}
            </div>
          </div>
        )}
        {support && (
          <div className="card" style={{ padding: 12, textAlign: 'center' }}>
            <div style={{ fontSize: 10, color: 'var(--text-dim)', marginBottom: 4 }}>
              <Tooltip term="support">SUPPORT</Tooltip>
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--accent)' }}>{support}</div>
          </div>
        )}
        {resistance && (
          <div className="card" style={{ padding: 12, textAlign: 'center' }}>
            <div style={{ fontSize: 10, color: 'var(--text-dim)', marginBottom: 4 }}>
              <Tooltip term="resistance">RESISTANCE</Tooltip>
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--red)' }}>{resistance}</div>
          </div>
        )}
      </div>

      {/* Plain English Summary */}
      {explanation && !isExpert && (
        <div style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.6, padding: 14, background: 'var(--surface)', borderRadius: 'var(--radius)' }}>
          📊 {explanation}
        </div>
      )}
    </div>
  )
}
