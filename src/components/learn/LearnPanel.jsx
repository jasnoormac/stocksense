import { useState } from 'react'
import LessonCard from './LessonCard'

export default function LearnPanel({ analysis, symbol }) {
  const [open, setOpen] = useState(true)

  if (!analysis?.learning) return null

  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius)',
      overflow: 'hidden',
    }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '12px 16px',
          cursor: 'pointer',
          borderBottom: open ? '1px solid var(--border)' : 'none',
        }}
        onClick={() => setOpen(o => !o)}
      >
        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>
          🎓 Learning Panel
        </span>
        <span style={{ color: 'var(--text-dim)', transition: 'transform 0.2s', transform: open ? 'rotate(180deg)' : '' }}>▼</span>
      </div>

      {open && (
        <div style={{ padding: 16 }}>
          <LessonCard learning={analysis.learning} symbol={symbol} />

          {analysis.bullThesis && (
            <div style={{ marginTop: 12 }}>
              <div style={{ fontSize: 11, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>🐂 Bull Thesis</div>
              <div style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.6 }}>{analysis.bullThesis}</div>
            </div>
          )}

          {analysis.bearThesis && (
            <div style={{ marginTop: 12 }}>
              <div style={{ fontSize: 11, color: 'var(--red)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>🐻 Bear Thesis</div>
              <div style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.6 }}>{analysis.bearThesis}</div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
