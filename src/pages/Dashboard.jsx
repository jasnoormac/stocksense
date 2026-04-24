import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useNews } from '../hooks/useNews'
import { useMode } from '../context/ModeContext'
import MarketPulse from '../components/news/MarketPulse'
import MacroDashboard from '../components/news/MacroDashboard'
import NewsCard from '../components/news/NewsCard'
import ErrorCard from '../components/shared/ErrorCard'
import LoadingTerminal from '../components/shared/LoadingTerminal'
import LoadingFriendly from '../components/shared/LoadingFriendly'
import { timeAgo } from '../utils/formatters'

export default function Dashboard() {
  const { loading, error, news, lastFetch, fetchNews } = useNews()
  const { isExpert } = useMode()
  const navigate = useNavigate()

  useEffect(() => { fetchNews() }, [])

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20, flexWrap: 'wrap', gap: 10 }}>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: isExpert ? 32 : 26, color: 'var(--text)', marginBottom: 4 }}>
            {isExpert ? 'MARKET INTEL' : 'Today\'s Market News'}
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-dim)' }}>
            {lastFetch ? `Last updated ${timeAgo(lastFetch)}` : 'Fetching latest market data...'}
          </div>
        </div>
        <button
          className="btn btn-outline btn-sm"
          onClick={() => fetchNews(true)}
          disabled={loading}
        >
          {loading ? '⏳ Refreshing...' : '↻ Refresh Feed'}
        </button>
      </div>

      {loading && (
        <div style={{ marginTop: 32 }}>
          {isExpert ? <LoadingTerminal /> : <LoadingFriendly />}
        </div>
      )}

      {error && !loading && (
        <ErrorCard error={error} onRetry={() => fetchNews(true)} />
      )}

      {news && !loading && (
        <div>
          {/* Market Pulse */}
          <MarketPulse pulse={news.marketPulse} />

          {/* Macro Dashboard */}
          {news.macroFactors && <MacroDashboard macroFactors={news.macroFactors} />}

          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: 20, alignItems: 'start' }}>
            {/* Breaking News */}
            <div>
              <div style={{ fontSize: 11, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 12 }}>
                Breaking News
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {news.breakingNews?.map((item, i) => (
                  <NewsCard key={i} item={item} />
                ))}
              </div>
            </div>

            {/* Right column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {/* New companies */}
              {news.newCompanies?.length > 0 && (
                <div>
                  <div style={{ fontSize: 11, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 12 }}>
                    📡 On The Radar
                  </div>
                  {news.newCompanies.map((co, i) => (
                    <div key={i} className="card" style={{ marginBottom: 10, padding: 14 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>{co.name}</div>
                        <span className="pill pill-blue">{co.fundingStage}</span>
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--text-dim)', marginBottom: 6 }}>{co.what}</div>
                      <div style={{ fontSize: 12, color: 'var(--text)', fontStyle: 'italic' }}>{co.why_it_matters}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Collaborations */}
              {news.collaborations?.length > 0 && (
                <div>
                  <div style={{ fontSize: 11, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 12 }}>
                    🤝 Market Movers
                  </div>
                  {news.collaborations.map((collab, i) => (
                    <div key={i} style={{
                      padding: 14,
                      background: 'var(--blue-dim)',
                      border: '1px solid var(--blue)',
                      borderRadius: 'var(--radius)',
                      marginBottom: 10,
                    }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', marginBottom: 6 }}>
                        {collab.companies?.join(' × ')}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--text-dim)', marginBottom: 6 }}>{collab.deal}</div>
                      <div style={{ fontSize: 12, color: 'var(--blue)' }}>{collab.marketImpact}</div>
                      {collab.affectedStocks?.length > 0 && (
                        <div style={{ display: 'flex', gap: 6, marginTop: 8, flexWrap: 'wrap' }}>
                          {collab.affectedStocks.map(t => (
                            <button key={t} className="pill pill-blue" style={{ cursor: 'pointer' }} onClick={() => navigate(`/research/${t}`)}>
                              {t} →
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Quick access */}
              <div className="card" style={{ padding: 16 }}>
                <div style={{ fontSize: 11, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 12 }}>
                  Quick Research
                </div>
                {['AAPL', 'MSFT', 'NVDA', 'TSLA', 'AMZN', 'GOOGL'].map(t => (
                  <div
                    key={t}
                    onClick={() => navigate(`/research/${t}`)}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '8px 0',
                      borderBottom: '1px solid var(--border)',
                      cursor: 'pointer',
                      fontSize: 13,
                    }}
                  >
                    <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-display)', fontSize: 15 }}>{t}</span>
                    <span style={{ color: 'var(--text-dim)' }}>Analyze →</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {!news && !loading && !error && (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-dim)' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>📡</div>
          <div style={{ marginBottom: 16 }}>Ready to fetch the latest market news.</div>
          <button className="btn btn-primary" onClick={() => fetchNews(true)}>
            Load News Feed
          </button>
        </div>
      )}
    </div>
  )
}
