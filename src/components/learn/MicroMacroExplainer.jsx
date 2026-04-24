import { useState } from 'react'
import { useMode } from '../../context/ModeContext'

const MACRO_EXAMPLES = [
  {
    trigger: 'Fed raises interest rates by 0.25%',
    effects: [
      { sector: 'Tech Stocks', impact: 'Negative', reason: 'Higher discount rate reduces future earnings value. Growth stocks fall hardest.' },
      { sector: 'Banks', impact: 'Positive', reason: 'Banks earn more on loans. Net interest margin expands.' },
      { sector: 'Bonds', impact: 'Negative', reason: 'Existing bond prices fall as new bonds offer higher yields.' },
      { sector: 'Real Estate', impact: 'Negative', reason: 'Mortgage rates rise, reducing housing demand and REIT valuations.' },
    ],
  },
  {
    trigger: 'Inflation rises to 6%',
    effects: [
      { sector: 'Consumer Staples (COST, WMT)', impact: 'Mixed', reason: 'Companies with pricing power pass on costs. Others see margin compression.' },
      { sector: 'Energy (XOM, CVX)', impact: 'Positive', reason: 'Oil/gas prices tend to rise with inflation, boosting energy sector profits.' },
      { sector: 'TIPS / Gold', impact: 'Positive', reason: 'Inflation hedges attract capital. Real assets outperform.' },
      { sector: 'Tech Growth Stocks', impact: 'Negative', reason: 'High inflation leads to rate hikes (see above), hurting growth valuations.' },
    ],
  },
  {
    trigger: 'GDP contracts for 2 quarters (Recession)',
    effects: [
      { sector: 'Cyclicals (TSLA, RIVN)', impact: 'Negative', reason: 'Consumers cut big-ticket purchases first. Auto sales drop.' },
      { sector: 'Defensives (JNJ, UNH)', impact: 'Resilient', reason: 'People still buy medicine and use healthcare regardless of economy.' },
      { sector: 'Financials (JPM)', impact: 'Negative', reason: 'Loan defaults rise. Credit losses hit bank earnings.' },
      { sector: 'Cash & Treasury Bills', impact: 'Positive', reason: 'Safety flight drives investors to risk-free assets.' },
    ],
  },
]

const MICRO_FACTORS = [
  { icon: '🏰', title: 'Competitive Moat', description: 'A durable advantage that protects market share. Apple\'s ecosystem lock-in. Visa\'s payment network. Hard to build, hard to break.' },
  { icon: '👨‍💼', title: 'Management Quality', description: 'Great CEOs compound value. Bad ones destroy it. Study the track record: Did they deliver on promises? Capital allocation skill matters enormously.' },
  { icon: '📦', title: 'Product-Market Fit', description: 'Does the market desperately want what they sell? iPhone in 2007. AWS in 2006. Products that "pull" demand are infinitely better than ones that need to be "pushed."' },
  { icon: '💰', title: 'Cash Flow Generation', description: 'Free cash flow is the lifeblood of a business. Companies that generate strong FCF can invest, buy back shares, pay dividends — compounding value over time.' },
  { icon: '📈', title: 'Addressable Market (TAM)', description: 'A small company in a huge market beats a big company in a tiny market. Shopify\'s TAM is global e-commerce. The ceiling matters as much as current size.' },
  { icon: '⚡', title: 'Pricing Power', description: 'Can they raise prices without losing customers? Apple charges $1,099 for a phone. Their customers still queue outside stores. That\'s pricing power.' },
]

export default function MicroMacroExplainer() {
  const [view, setView] = useState('micro')
  const [scenario, setScenario] = useState(0)
  const { isExpert } = useMode()

  return (
    <div>
      {/* Toggle */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 24, background: 'var(--surface)', borderRadius: 'var(--radius)', padding: 4, maxWidth: 300 }}>
        <button
          className={`btn btn-sm ${view === 'micro' ? 'btn-primary' : 'btn-ghost'}`}
          style={{ flex: 1 }}
          onClick={() => setView('micro')}
        >
          🏢 Micro Economics
        </button>
        <button
          className={`btn btn-sm ${view === 'macro' ? 'btn-primary' : 'btn-ghost'}`}
          style={{ flex: 1 }}
          onClick={() => setView('macro')}
        >
          🌍 Macro Economics
        </button>
      </div>

      {view === 'micro' && (
        <div>
          <div style={{ fontSize: 14, color: 'var(--text-dim)', marginBottom: 20, lineHeight: 1.6 }}>
            {isExpert
              ? 'Microeconomic factors affect individual companies. These are company-specific drivers of value creation or destruction.'
              : '🏢 Micro factors are things specific to ONE company — its products, its boss, its competition. These are what make one company better than another in the same industry.'}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 12 }}>
            {MICRO_FACTORS.map(f => (
              <div key={f.title} className="card" style={{ padding: 16 }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span style={{ fontSize: 24 }}>{f.icon}</span>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 6 }}>{f.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-dim)', lineHeight: 1.5 }}>{f.description}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {view === 'macro' && (
        <div>
          <div style={{ fontSize: 14, color: 'var(--text-dim)', marginBottom: 20, lineHeight: 1.6 }}>
            {isExpert
              ? 'Macroeconomic events create sector-wide opportunities and risks. Understanding macro is essential for timing and portfolio construction.'
              : '🌍 Macro factors are big economic events that affect the WHOLE market — like interest rate changes, inflation, or recessions. They impact all stocks, but differently.'}
          </div>

          {/* Scenario selector */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
            {MACRO_EXAMPLES.map((ex, i) => (
              <button
                key={i}
                className={`btn btn-sm ${scenario === i ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => setScenario(i)}
              >
                {ex.trigger}
              </button>
            ))}
          </div>

          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', marginBottom: 12, padding: '10px 14px', background: 'var(--yellow-dim)', border: '1px solid var(--yellow)', borderRadius: 'var(--radius)' }}>
              📌 Scenario: {MACRO_EXAMPLES[scenario].trigger}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {MACRO_EXAMPLES[scenario].effects.map((effect, i) => (
                <div key={i} style={{
                  display: 'flex',
                  gap: 12,
                  alignItems: 'flex-start',
                  padding: '12px 14px',
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)',
                }}>
                  <span className={`pill ${effect.impact === 'Positive' ? 'pill-green' : effect.impact === 'Negative' ? 'pill-red' : 'pill-yellow'}`} style={{ flexShrink: 0, marginTop: 2 }}>
                    {effect.impact}
                  </span>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 3 }}>{effect.sector}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-dim)', lineHeight: 1.5 }}>{effect.reason}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
