import { useMode } from '../../context/ModeContext'

const MACRO_ICONS = {
  fedStance: '🏦',
  inflationTrend: '📈',
  gdpOutlook: '🌍',
  keyRisk: '⚠️',
}

const MACRO_LABELS = {
  fedStance: 'Fed Stance',
  inflationTrend: 'Inflation Trend',
  gdpOutlook: 'GDP Outlook',
  keyRisk: 'Key Risk',
}

export default function MacroDashboard({ macroFactors }) {
  const { isExpert } = useMode()
  if (!macroFactors) return null

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
      gap: 10,
      marginBottom: 20,
    }}>
      {Object.entries(macroFactors).map(([key, value]) => (
        value && (
          <div key={key} className="card" style={{ padding: 12 }}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
              <span style={{ fontSize: 18 }}>{MACRO_ICONS[key]}</span>
              <div>
                <div style={{ fontSize: 10, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>
                  {MACRO_LABELS[key]}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text)', lineHeight: 1.4 }}>{value}</div>
              </div>
            </div>
          </div>
        )
      ))}
    </div>
  )
}
