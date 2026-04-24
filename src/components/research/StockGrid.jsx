import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { STOCKS, SECTORS } from '../../constants/stocks'
import { useMode } from '../../context/ModeContext'

export default function StockGrid() {
  const [sector, setSector] = useState('All')
  const navigate = useNavigate()
  const { isExpert } = useMode()

  const filtered = sector === 'All' ? STOCKS : STOCKS.filter(s => s.sector === sector)

  return (
    <div>
      {/* Sector filters */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
        <button
          className={`btn btn-sm ${sector === 'All' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setSector('All')}
        >All ({STOCKS.length})</button>
        {SECTORS.map(s => (
          <button
            key={s}
            className={`btn btn-sm ${sector === s ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setSector(s)}
          >
            {s} ({STOCKS.filter(st => st.sector === s).length})
          </button>
        ))}
      </div>

      {/* Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: 12,
      }}>
        {filtered.map(stock => (
          <div
            key={stock.symbol}
            className="card card-hover"
            onClick={() => navigate(`/research/${stock.symbol}`)}
            style={{ padding: 14 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: isExpert ? 22 : 18,
                color: 'var(--accent)',
                letterSpacing: isExpert ? 1 : 0,
              }}>
                {stock.symbol}
              </span>
              <span className="pill pill-dim" style={{ fontSize: 10 }}>{stock.sector}</span>
            </div>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)', marginBottom: 4 }}>
              {stock.name}
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-dim)' }}>
              {stock.description}
            </div>
            <div style={{ fontSize: 10, color: 'var(--text-faint)', marginTop: 8 }}>
              Founded {stock.founded}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
