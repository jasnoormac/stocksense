import { useState } from 'react'
import { useGame } from '../../hooks/useGame'
import { useMode } from '../../context/ModeContext'
import { timeAgo } from '../../utils/formatters'

export default function PredictionGame() {
  const { addPrediction, getPredictions, resolvePrediction, getPendingPredictions } = useGame()
  const { isExpert } = useMode()
  const [symbol, setSymbol] = useState('')
  const [direction, setDirection] = useState('')
  const [reason, setReason] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const predictions = getPredictions().slice(0, 10)
  const pending = getPendingPredictions()

  const handleSubmit = () => {
    if (!symbol || !direction) return
    addPrediction(symbol.toUpperCase().trim(), direction, reason)
    setSymbol('')
    setDirection('')
    setReason('')
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 2000)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Pending resolution */}
      {pending.length > 0 && (
        <div style={{ padding: 14, background: 'var(--yellow-dim)', border: '1px solid var(--yellow)', borderRadius: 'var(--radius)' }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--yellow)', marginBottom: 10 }}>
            ⏰ {pending.length} prediction(s) ready to resolve (7+ days old)
          </div>
          {pending.map(p => (
            <div key={p.id} style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontSize: 13, color: 'var(--text)', flex: 1 }}>
                {p.symbol} → {p.direction} ({timeAgo(p.timestamp)})
              </span>
              <button className="btn btn-sm btn-primary" onClick={() => resolvePrediction(p.id, true)}>✅ Correct</button>
              <button className="btn btn-sm btn-danger" onClick={() => resolvePrediction(p.id, false)}>❌ Wrong</button>
            </div>
          ))}
        </div>
      )}

      {/* Make a prediction */}
      <div className="card" style={{ padding: 20 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', marginBottom: 16 }}>
          🔮 Make a Prediction
        </div>
        {!isExpert && (
          <div style={{ fontSize: 12, color: 'var(--text-dim)', marginBottom: 16 }}>
            Pick a stock and predict whether it will be higher, lower, or the same price in 7 days.
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <input
            className="input"
            value={symbol}
            onChange={e => setSymbol(e.target.value)}
            placeholder="Stock ticker (e.g. AAPL, TSLA)"
          />

          <div style={{ display: 'flex', gap: 8 }}>
            {['Higher', 'Lower', 'Same'].map(dir => (
              <button
                key={dir}
                onClick={() => setDirection(dir)}
                style={{
                  flex: 1,
                  padding: '10px 0',
                  background: direction === dir
                    ? (dir === 'Higher' ? 'var(--accent)' : dir === 'Lower' ? 'var(--red)' : 'var(--yellow)')
                    : 'var(--surface)',
                  border: `1px solid ${direction === dir
                    ? (dir === 'Higher' ? 'var(--accent)' : dir === 'Lower' ? 'var(--red)' : 'var(--yellow)')
                    : 'var(--border)'}`,
                  borderRadius: 'var(--radius)',
                  cursor: 'pointer',
                  color: direction === dir ? 'var(--bg)' : 'var(--text-dim)',
                  fontSize: 13,
                  fontWeight: direction === dir ? 700 : 400,
                  transition: 'all 0.2s',
                  fontFamily: 'var(--font-body)',
                }}
              >
                {dir === 'Higher' ? '📈' : dir === 'Lower' ? '📉' : '➡️'} {dir}
              </button>
            ))}
          </div>

          <input
            className="input"
            value={reason}
            onChange={e => setReason(e.target.value)}
            placeholder="Your reasoning (optional but useful)"
          />

          <button
            className="btn btn-primary"
            onClick={handleSubmit}
            disabled={!symbol || !direction}
          >
            {submitted ? '✅ Prediction locked in!' : '🔮 Lock in Prediction'}
          </button>
        </div>
      </div>

      {/* Past predictions */}
      {predictions.length > 0 && (
        <div>
          <div style={{ fontSize: 11, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 10 }}>
            Your Predictions
          </div>
          {predictions.map(p => (
            <div key={p.id} style={{
              display: 'flex',
              gap: 12,
              alignItems: 'flex-start',
              padding: '10px 0',
              borderBottom: '1px solid var(--border)',
            }}>
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: 16,
                color: 'var(--accent)',
                minWidth: 50,
              }}>{p.symbol}</span>
              <span className={`pill ${p.direction === 'Higher' ? 'pill-green' : p.direction === 'Lower' ? 'pill-red' : 'pill-yellow'}`}>
                {p.direction}
              </span>
              {p.resolved && (
                <span className={`pill ${p.correct ? 'pill-green' : 'pill-red'}`}>
                  {p.correct ? '✅ Correct' : '❌ Wrong'}
                </span>
              )}
              <div style={{ flex: 1 }}>
                {p.reason && <div style={{ fontSize: 12, color: 'var(--text-dim)' }}>{p.reason}</div>}
                <div style={{ fontSize: 10, color: 'var(--text-faint)', marginTop: 2 }}>{timeAgo(p.timestamp)}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
