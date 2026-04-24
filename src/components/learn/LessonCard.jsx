import { useMode } from '../../context/ModeContext'

export default function LessonCard({ learning, symbol }) {
  const { isExpert } = useMode()
  if (!learning) return null

  return (
    <div style={{
      background: isExpert ? 'var(--accent-dim)' : 'var(--blue-dim)',
      border: `1px solid ${isExpert ? 'var(--accent)' : 'var(--blue)'}`,
      borderRadius: 'var(--radius)',
      padding: 20,
    }}>
      <div style={{ fontSize: 11, color: isExpert ? 'var(--accent)' : 'var(--blue)', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 12 }}>
        🎓 Key Lesson from {symbol}
      </div>

      {learning.keyLesson && (
        <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)', lineHeight: 1.5, marginBottom: 12 }}>
          {learning.keyLesson}
        </div>
      )}

      {learning.mostImportantMetric && (
        <div style={{
          display: 'flex',
          gap: 10,
          alignItems: 'flex-start',
          padding: '10px 14px',
          background: 'var(--surface)',
          borderRadius: 'var(--radius)',
          marginBottom: 10,
        }}>
          <span style={{ fontSize: 20 }}>📊</span>
          <div>
            <div style={{ fontSize: 11, color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: 3 }}>
              Most Important Metric for {symbol}
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>
              {learning.mostImportantMetric}
            </div>
            {learning.whyItMatters && (
              <div style={{ fontSize: 12, color: 'var(--text-dim)', marginTop: 4 }}>
                {learning.whyItMatters}
              </div>
            )}
          </div>
        </div>
      )}

      {!isExpert && learning.beginnerSummary && (
        <div style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.7 }}>
          {learning.beginnerSummary}
        </div>
      )}
    </div>
  )
}
