import { useEffect, useState } from 'react'
import { scoreColor } from '../../utils/formatters'

export default function ScoreBar({ score, max = 100, label, showNumber = true, height = 6 }) {
  const [width, setWidth] = useState(0)
  const color = scoreColor(score)

  useEffect(() => {
    const t = setTimeout(() => setWidth((score / max) * 100), 120)
    return () => clearTimeout(t)
  }, [score, max])

  return (
    <div style={{ width: '100%' }}>
      {(label || showNumber) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 12 }}>
          {label && <span style={{ color: 'var(--text-dim)' }}>{label}</span>}
          {showNumber && <span style={{ color, fontWeight: 600 }}>{score}</span>}
        </div>
      )}
      <div className="score-bar-track" style={{ height }}>
        <div
          className="score-bar-fill"
          style={{ width: `${width}%`, background: color }}
        />
      </div>
    </div>
  )
}
