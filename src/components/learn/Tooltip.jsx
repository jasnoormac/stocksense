import { useState } from 'react'
import { TOOLTIPS } from '../../constants/tooltips'
import { useMode } from '../../context/ModeContext'

export default function Tooltip({ term, children }) {
  const [visible, setVisible] = useState(false)
  const { isExpert } = useMode()
  const data = TOOLTIPS[term]

  if (!data) return <span>{children}</span>

  return (
    <span
      className="tooltip-wrap"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onClick={() => setVisible(v => !v)}
    >
      <span className="tooltip-trigger">{children || data.term}</span>
      {visible && (
        <span className="tooltip-box">
          <span style={{ display: 'block', fontWeight: 700, color: 'var(--accent)', marginBottom: 6, fontSize: 13 }}>
            {data.term}
          </span>
          <span style={{ display: 'block', color: 'var(--text)', fontSize: 12, marginBottom: 8, lineHeight: 1.5 }}>
            {data.definition}
          </span>
          {!isExpert && data.analogy && (
            <span style={{ display: 'block', color: 'var(--blue)', fontSize: 11, fontStyle: 'italic', marginBottom: 6, padding: '6px 8px', background: 'var(--blue-dim)', borderRadius: 4 }}>
              💡 {data.analogy}
            </span>
          )}
          <span style={{ display: 'block', fontSize: 11, color: 'var(--text-dim)', borderTop: '1px solid var(--border)', paddingTop: 6 }}>
            📊 {data.good_range}
          </span>
        </span>
      )}
    </span>
  )
}
