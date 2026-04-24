import { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { usePortfolio } from '../hooks/usePortfolio'
import { useAnalysis } from '../hooks/useAnalysis'
import { useMode } from '../context/ModeContext'
import { getPortfolioHistory } from '../utils/gameEngine'
import { formatCurrency, formatPercent, scoreColor } from '../utils/formatters'
import { diversificationScore } from '../utils/scoring'
import { STOCKS } from '../constants/stocks'
import ErrorCard from '../components/shared/ErrorCard'
import LoadingFriendly from '../components/shared/LoadingFriendly'
import LoadingTerminal from '../components/shared/LoadingTerminal'
import Disclaimer from '../components/shared/Disclaimer'

const SECTOR_COLORS = ['#0aff6e', '#3b82f6', '#ffd600', '#ff2d55', '#a855f7', '#06b6d4', '#f97316', '#84cc16']

export default function Portfolio() {
  const { portfolio, holdings, totalValue, totalReturn, returnPct, buy, sell, refresh } = usePortfolio()
  const { getPortfolioAdvice, loading: adviceLoading, error: adviceError } = useAnalysis()
  const { isExpert } = useMode()

  const [buySymbol, setBuySymbol] = useState('')
  const [buyShares, setBuyShares] = useState(1)
  const [buyPrice, setBuyPrice] = useState('')
  const [sellSymbol, setSellSymbol] = useState('')
  const [sellShares, setSellShares] = useState(1)
  const [sellPrice, setSellPrice] = useState('')
  const [feedback, setFeedback] = useState('')
  const [advice, setAdvice] = useState(null)
  const [activeTab, setActiveTab] = useState('holdings')

  const chartData = getPortfolioHistory()
  const divScore = diversificationScore(holdings)

  const sectorCounts = {}
  holdings.forEach(h => {
    const stock = STOCKS.find(s => s.symbol === h.symbol)
    const sector = h.sector || stock?.sector || 'Other'
    sectorCounts[sector] = (sectorCounts[sector] || 0) + h.shares * h.avgBuyPrice
  })
  const pieData = Object.entries(sectorCounts).map(([name, value]) => ({ name, value: Math.round(value) }))

  const handleBuy = () => {
    if (!buySymbol || !buyShares || !buyPrice) return
    try {
      const stock = STOCKS.find(s => s.symbol === buySymbol.toUpperCase())
      buy(buySymbol.toUpperCase(), parseInt(buyShares), parseFloat(buyPrice), stock?.sector)
      setFeedback(`✅ Bought ${buyShares} × ${buySymbol.toUpperCase()} @ $${buyPrice}`)
      setBuySymbol(''); setBuyShares(1); setBuyPrice('')
    } catch (e) {
      setFeedback(`❌ ${e.message}`)
    }
    setTimeout(() => setFeedback(''), 3000)
  }

  const handleSell = () => {
    if (!sellSymbol || !sellShares || !sellPrice) return
    try {
      sell(sellSymbol.toUpperCase(), parseInt(sellShares), parseFloat(sellPrice))
      setFeedback(`✅ Sold ${sellShares} × ${sellSymbol.toUpperCase()} @ $${sellPrice}`)
      setSellSymbol(''); setSellShares(1); setSellPrice('')
    } catch (e) {
      setFeedback(`❌ ${e.message}`)
    }
    setTimeout(() => setFeedback(''), 3000)
  }

  const handleGetAdvice = async () => {
    try {
      const data = await getPortfolioAdvice(holdings)
      setAdvice(data)
    } catch {}
  }

  const isPositive = totalReturn >= 0

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: isExpert ? 32 : 26, color: 'var(--text)', marginBottom: 6 }}>
          {isExpert ? 'VIRTUAL PORTFOLIO' : 'My Portfolio'}
        </div>
        <div style={{ fontSize: 13, color: 'var(--text-dim)' }}>
          {isExpert ? 'Track positions, P&L, and sector allocation' : 'Your virtual $100,000 investment portfolio — no real money involved!'}
        </div>
      </div>

      {/* Portfolio Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 12, marginBottom: 24 }}>
        {[
          { label: 'Total Value', value: formatCurrency(totalValue, 0), color: isPositive ? 'var(--accent)' : 'var(--red)' },
          { label: 'Cash Available', value: formatCurrency(portfolio.cash, 0), color: 'var(--text)' },
          { label: 'Total Return', value: `${isPositive ? '+' : ''}${formatCurrency(totalReturn, 0)}`, color: isPositive ? 'var(--accent)' : 'var(--red)' },
          { label: 'Return %', value: `${isPositive ? '+' : ''}${returnPct}%`, color: isPositive ? 'var(--accent)' : 'var(--red)' },
          { label: 'Positions', value: holdings.length, color: 'var(--text)' },
          { label: 'Diversification', value: `${divScore}/100`, color: scoreColor(divScore) },
        ].map(card => (
          <div key={card.label} className="card" style={{ padding: 16 }}>
            <div style={{ fontSize: 10, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>{card.label}</div>
            <div style={{ fontSize: 22, fontFamily: 'var(--font-display)', color: card.color }}>{card.value}</div>
          </div>
        ))}
      </div>

      {feedback && (
        <div style={{
          padding: '10px 16px',
          background: feedback.startsWith('✅') ? 'var(--accent-dim)' : 'var(--red-dim)',
          border: `1px solid ${feedback.startsWith('✅') ? 'var(--accent)' : 'var(--red)'}`,
          borderRadius: 'var(--radius)',
          marginBottom: 16,
          fontSize: 13,
          color: feedback.startsWith('✅') ? 'var(--accent)' : 'var(--red)',
        }}>{feedback}</div>
      )}

      {/* Tabs */}
      <div className="tab-bar">
        {['holdings', 'chart', 'trade', 'advice'].map(t => (
          <button key={t} className={`tab ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>
            {t === 'holdings' ? '📋 Holdings' : t === 'chart' ? '📈 Performance' : t === 'trade' ? '🔄 Trade' : '🤖 AI Advice'}
          </button>
        ))}
      </div>

      {/* Holdings Table */}
      {activeTab === 'holdings' && (
        <div>
          {holdings.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-dim)' }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>💼</div>
              <div style={{ marginBottom: 8 }}>Your portfolio is empty.</div>
              <div style={{ fontSize: 12 }}>Use the Trade tab to buy your first stock!</div>
            </div>
          ) : (
            <div>
              {/* Table header */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '80px 1fr 80px 90px 90px 90px',
                gap: 12,
                padding: '8px 12px',
                fontSize: 10,
                color: 'var(--text-dim)',
                textTransform: 'uppercase',
                letterSpacing: 1,
                borderBottom: '1px solid var(--border)',
                marginBottom: 4,
              }}>
                <span>Symbol</span>
                <span>Company</span>
                <span>Shares</span>
                <span>Avg Price</span>
                <span>Value</span>
                <span>Sector</span>
              </div>
              {holdings.map(h => {
                const stock = STOCKS.find(s => s.symbol === h.symbol)
                const value = h.shares * h.avgBuyPrice
                return (
                  <div key={h.symbol} style={{
                    display: 'grid',
                    gridTemplateColumns: '80px 1fr 80px 90px 90px 90px',
                    gap: 12,
                    padding: '12px',
                    borderBottom: '1px solid var(--border)',
                    fontSize: 13,
                    alignItems: 'center',
                  }}>
                    <span style={{ fontFamily: 'var(--font-display)', color: 'var(--accent)', fontSize: 16 }}>{h.symbol}</span>
                    <span style={{ color: 'var(--text)' }}>{stock?.name || h.symbol}</span>
                    <span style={{ color: 'var(--text)' }}>{h.shares}</span>
                    <span style={{ color: 'var(--text)' }}>{formatCurrency(h.avgBuyPrice)}</span>
                    <span style={{ color: 'var(--text)', fontWeight: 600 }}>{formatCurrency(value, 0)}</span>
                    <span className="pill pill-dim" style={{ fontSize: 10 }}>{h.sector || stock?.sector || '—'}</span>
                  </div>
                )
              })}

              {/* Sector pie */}
              {pieData.length > 0 && (
                <div style={{ marginTop: 24 }}>
                  <div style={{ fontSize: 11, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 12 }}>
                    Sector Distribution
                  </div>
                  <div style={{ display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap' }}>
                    <PieChart width={180} height={180}>
                      <Pie data={pieData} cx={90} cy={90} innerRadius={50} outerRadius={80} dataKey="value">
                        {pieData.map((_, i) => <Cell key={i} fill={SECTOR_COLORS[i % SECTOR_COLORS.length]} />)}
                      </Pie>
                    </PieChart>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      {pieData.map((entry, i) => (
                        <div key={entry.name} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
                          <div style={{ width: 10, height: 10, borderRadius: 2, background: SECTOR_COLORS[i % SECTOR_COLORS.length] }} />
                          <span style={{ color: 'var(--text)' }}>{entry.name}</span>
                          <span style={{ color: 'var(--text-dim)' }}>{formatCurrency(entry.value, 0)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Performance Chart */}
      {activeTab === 'chart' && (
        <div style={{ height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="date" stroke="var(--text-dim)" fontSize={11} />
              <YAxis stroke="var(--text-dim)" fontSize={11} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip
                formatter={v => [formatCurrency(v, 0), 'Portfolio Value']}
                contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', color: 'var(--text)' }}
              />
              <Line type="monotone" dataKey="value" stroke="var(--accent)" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Trade */}
      {activeTab === 'trade' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {/* Buy */}
          <div className="card" style={{ padding: 20 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--accent)', marginBottom: 16 }}>📈 Buy Stock</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <input className="input" value={buySymbol} onChange={e => setBuySymbol(e.target.value)} placeholder="Ticker (e.g. AAPL)" />
              <input className="input" type="number" value={buyShares} min="1" onChange={e => setBuyShares(e.target.value)} placeholder="Number of shares" />
              <input className="input" type="number" value={buyPrice} onChange={e => setBuyPrice(e.target.value)} placeholder="Price per share ($)" />
              <div style={{ fontSize: 12, color: 'var(--text-dim)' }}>
                Cost: {buyShares && buyPrice ? formatCurrency(parseFloat(buyShares) * parseFloat(buyPrice), 2) : '—'}
                &nbsp;| Cash: {formatCurrency(portfolio.cash, 0)}
              </div>
              <button className="btn btn-primary" onClick={handleBuy} disabled={!buySymbol || !buyShares || !buyPrice || parseFloat(buyShares) * parseFloat(buyPrice) > portfolio.cash}>
                Buy Shares
              </button>
            </div>
          </div>

          {/* Sell */}
          <div className="card" style={{ padding: 20 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--red)', marginBottom: 16 }}>📉 Sell Stock</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <input className="input" value={sellSymbol} onChange={e => setSellSymbol(e.target.value)} placeholder="Ticker (e.g. AAPL)" />
              <input className="input" type="number" value={sellShares} min="1" onChange={e => setSellShares(e.target.value)} placeholder="Number of shares" />
              <input className="input" type="number" value={sellPrice} onChange={e => setSellPrice(e.target.value)} placeholder="Current price ($)" />
              {sellSymbol && (
                <div style={{ fontSize: 12, color: 'var(--text-dim)' }}>
                  You own: {holdings.find(h => h.symbol === sellSymbol.toUpperCase())?.shares || 0} shares
                </div>
              )}
              <button className="btn btn-danger" onClick={handleSell} disabled={!sellSymbol || !sellShares || !sellPrice}>
                Sell Shares
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI Advice */}
      {activeTab === 'advice' && (
        <div>
          {!advice && !adviceLoading && (
            <div style={{ textAlign: 'center', padding: 40 }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🤖</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)', marginBottom: 8 }}>Get AI Portfolio Analysis</div>
              <div style={{ fontSize: 13, color: 'var(--text-dim)', marginBottom: 24, maxWidth: 400, margin: '0 auto 24px' }}>
                Claude AI will analyze your current holdings and provide personalized rebalancing suggestions.
              </div>
              <button className="btn btn-primary" onClick={handleGetAdvice} disabled={holdings.length === 0}>
                {holdings.length === 0 ? 'Add holdings first' : '🤖 Analyze My Portfolio'}
              </button>
            </div>
          )}

          {adviceLoading && (isExpert ? <LoadingTerminal /> : <LoadingFriendly />)}
          {adviceError && <ErrorCard error={adviceError} />}

          {advice && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                {[
                  { label: 'Overall Health', value: advice.overallHealth },
                  { label: 'Diversification', value: `${advice.diversificationScore}/100` },
                  { label: 'Risk Level', value: advice.riskLevel },
                ].map(item => (
                  <div key={item.label} className="card" style={{ padding: 14, flex: 1, minWidth: 120 }}>
                    <div style={{ fontSize: 10, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>{item.label}</div>
                    <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--accent)' }}>{item.value}</div>
                  </div>
                ))}
              </div>

              {advice.verdict && (
                <div style={{ padding: 16, background: 'var(--accent-dim)', border: '1px solid var(--accent)', borderRadius: 'var(--radius)', fontSize: 14, color: 'var(--text)', lineHeight: 1.6 }}>
                  {advice.verdict}
                </div>
              )}

              {advice.suggestions?.length > 0 && (
                <div>
                  <div style={{ fontSize: 11, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 10 }}>Recommendations</div>
                  {advice.suggestions.map((s, i) => (
                    <div key={i} style={{
                      display: 'flex',
                      gap: 12,
                      padding: '12px 0',
                      borderBottom: '1px solid var(--border)',
                      alignItems: 'flex-start',
                    }}>
                      <span className={`pill ${s.action === 'Buy' ? 'pill-green' : s.action === 'Sell' ? 'pill-red' : 'pill-yellow'}`}>
                        {s.action}
                      </span>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent)', marginBottom: 3 }}>{s.symbol}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-dim)' }}>{s.reason}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <button className="btn btn-outline btn-sm" onClick={() => setAdvice(null)}>
                ↻ Get Fresh Advice
              </button>
            </div>
          )}
        </div>
      )}

      <Disclaimer />
    </div>
  )
}
