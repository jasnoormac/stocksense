import { useNavigate } from 'react-router-dom'
import { usePortfolio } from '../../hooks/usePortfolio'
import { formatCurrency } from '../../utils/formatters'

export default function Header() {
  const navigate = useNavigate()
  const { totalValue } = usePortfolio()
  const returnAmt = totalValue - 100000
  const isPositive = returnAmt >= 0

  return (
    <div className="top-header">
      <div
        style={{ display: 'flex', alignItems: 'center', gap: 10, marginRight: 'auto', cursor: 'pointer' }}
        onClick={() => navigate('/welcome')}
      >
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--accent)', letterSpacing: 1 }}>
          StockSense
        </div>
        <span style={{ fontSize: 12, color: 'var(--text-dim)' }}>AI Financial Research</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', fontSize: 12 }}>
        <span style={{ color: 'var(--text-dim)', fontSize: 10, textTransform: 'uppercase', letterSpacing: 1 }}>Portfolio</span>
        <span style={{ color: isPositive ? 'var(--accent)' : 'var(--red)', fontWeight: 600 }}>
          {formatCurrency(totalValue, 0)}
          <span style={{ fontSize: 10, marginLeft: 4 }}>
            {isPositive ? '+' : ''}{formatCurrency(returnAmt, 0)}
          </span>
        </span>
      </div>
    </div>
  )
}
