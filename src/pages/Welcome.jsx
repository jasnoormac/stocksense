import { useNavigate } from 'react-router-dom'

export default function Welcome() {
  const navigate = useNavigate()

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: '48px 24px', textAlign: 'center' }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 64, color: 'var(--accent)', marginBottom: 8, letterSpacing: 2 }}>
        StockSense
      </div>
      <div style={{ fontSize: 18, color: 'var(--text)', marginBottom: 8 }}>
        Learn Finance. Research Stocks. Think Like an Analyst.
      </div>
      <div style={{ fontSize: 14, color: 'var(--text-dim)', marginBottom: 48 }}>
        AI-powered financial intelligence — free to use, runs in your browser.
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 48 }}>
        {[
          { icon: '📡', title: 'Live News', desc: 'Real-time market news powered by AI' },
          { icon: '🔬', title: 'Deep Research', desc: 'Full company analysis with P/E, DCF, RSI and safety scores' },
          { icon: '🎮', title: 'Finance Game', desc: '$100k virtual portfolio + weekly challenges + leaderboard' },
          { icon: '📚', title: 'Learn Finance', desc: 'Every financial concept explained in plain English' },
          { icon: '💼', title: 'Portfolio', desc: 'Track your virtual investments and get AI rebalancing advice' },
          { icon: '🏆', title: 'Leaderboard', desc: 'Compete with others across quiz score, predictions and portfolio value' },
        ].map(f => (
          <div key={f.title} className="card" style={{ padding: 16, textAlign: 'left' }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>{f.icon}</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>{f.title}</div>
            <div style={{ fontSize: 12, color: 'var(--text-dim)', lineHeight: 1.4 }}>{f.desc}</div>
          </div>
        ))}
      </div>

      <button className="btn btn-primary btn-lg" onClick={() => navigate('/')}>
        Go to Dashboard →
      </button>
    </div>
  )
}
