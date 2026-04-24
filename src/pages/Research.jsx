import { useMode } from '../context/ModeContext'
import StockGrid from '../components/research/StockGrid'
import SearchBar from '../components/research/SearchBar'

export default function Research() {
  const { isExpert } = useMode()

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: isExpert ? 32 : 26, color: 'var(--text)', marginBottom: 6 }}>
          {isExpert ? 'RESEARCH TERMINAL' : 'Stock Research'}
        </div>
        <div style={{ fontSize: 13, color: 'var(--text-dim)' }}>
          {isExpert
            ? 'Full AI analysis: sentiment, fundamentals, technicals, safety score'
            : 'Click any stock to get a full AI-powered analysis — price targets, safety score, and a beginner explanation'}
        </div>
      </div>

      <SearchBar />

      <div style={{ divider: 1, marginBottom: 20 }}>
        <div style={{ fontSize: 11, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 12 }}>
          Top 40 Stocks
        </div>
        <StockGrid />
      </div>
    </div>
  )
}
