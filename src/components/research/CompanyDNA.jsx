import { useMode } from '../../context/ModeContext'
import { checkAndAwardBadges } from '../../constants/badges'
import { useEffect } from 'react'

export default function CompanyDNA({ dna, symbol }) {
  const { isExpert } = useMode()

  useEffect(() => {
    if (dna) checkAndAwardBadges('origin_read')
  }, [dna])

  if (!dna) return null

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Origin Story */}
      <div>
        <div style={{ fontSize: 11, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 10 }}>
          Origin Story
        </div>
        {!isExpert && dna.beginner_explainer && (
          <div style={{
            padding: 14,
            background: 'var(--blue-dim)',
            border: '1px solid var(--blue)',
            borderRadius: 'var(--radius)',
            fontSize: 14,
            color: 'var(--text)',
            lineHeight: 1.6,
            marginBottom: 12,
          }}>
            💡 {dna.beginner_explainer}
          </div>
        )}
        <div style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.7 }}>{dna.origin_story}</div>
      </div>

      {/* Quick Facts */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 10 }}>
        {[
          { label: 'Founded', value: dna.founded },
          { label: 'Headquarters', value: dna.headquarters },
          { label: 'CEO', value: dna.ceo },
          { label: 'Employees', value: dna.employees },
          { label: 'Latest Revenue', value: dna.revenue_latest },
        ].filter(f => f.value).map(fact => (
          <div key={fact.label} className="card" style={{ padding: 12 }}>
            <div style={{ fontSize: 10, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>{fact.label}</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{fact.value}</div>
          </div>
        ))}
      </div>

      {/* Business Model */}
      {dna.business_model && (
        <div>
          <div style={{ fontSize: 11, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 8 }}>
            Business Model
          </div>
          <div style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.6, padding: 14, background: 'var(--surface)', borderRadius: 'var(--radius)' }}>
            {dna.business_model}
          </div>
        </div>
      )}

      {/* Competitive Moat */}
      {dna.competitive_moat && (
        <div>
          <div style={{ fontSize: 11, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 8 }}>
            ⚔️ Competitive Moat
          </div>
          <div style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.6, padding: 14, background: 'var(--accent-dim)', border: '1px solid var(--accent)', borderRadius: 'var(--radius)' }}>
            {dna.competitive_moat}
          </div>
        </div>
      )}

      {/* Timeline */}
      {dna.timeline?.length > 0 && (
        <div>
          <div style={{ fontSize: 11, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 16 }}>
            Company Timeline
          </div>
          {dna.timeline.map((item, i) => (
            <div key={i} className="timeline-item">
              <div className="timeline-dot">{item.year ? String(item.year).slice(-2) : String(i + 1)}</div>
              <div style={{ paddingTop: 4 }}>
                <div style={{ fontSize: 12, color: 'var(--accent)', marginBottom: 3 }}>{item.year}</div>
                <div style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.5 }}>{item.event}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Crises Survived */}
      {dna.crises_survived?.length > 0 && (
        <div>
          <div style={{ fontSize: 11, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 8 }}>
            Crises Survived
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {dna.crises_survived.map((crisis, i) => (
              <div key={i} style={{
                display: 'flex',
                gap: 8,
                fontSize: 13,
                color: 'var(--text)',
                padding: '8px 0',
                borderBottom: '1px solid var(--border)',
              }}>
                <span style={{ color: 'var(--accent)' }}>✓</span>
                {crisis}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Founders */}
      {dna.founders?.length > 0 && (
        <div>
          <div style={{ fontSize: 11, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 8 }}>
            Founders
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {dna.founders.map((f, i) => (
              <span key={i} className="pill pill-dim">{f}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
