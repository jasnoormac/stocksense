import { useEffect, useState } from 'react'
import { useNews } from '../hooks/useNews'
import { useMode } from '../context/ModeContext'
import MarketPulse from '../components/news/MarketPulse'
import MacroDashboard from '../components/news/MacroDashboard'
import NewsCard from '../components/news/NewsCard'
import LoadingTerminal from '../components/shared/LoadingTerminal'
import LoadingFriendly from '../components/shared/LoadingFriendly'
import ErrorCard from '../components/shared/ErrorCard'
import { timeAgo } from '../utils/formatters'

const CATEGORIES = ['All', 'Earnings', 'Macro', 'Merger', 'IPO', 'Policy', 'Geopolitical', 'Product']
const IMPACTS = ['All', 'Positive', 'Negative', 'Neutral']

export default function News() {
  const { loading, error, news, lastFetch, fetchNews } = useNews()
  const { isExpert } = useMode()
  const [category, setCategory] = useState('All')
  const [impact, setImpact] = useState('All')

  useEffect(() => { fetchNews() }, [])

  const filtered = (news?.breakingNews || []).filter(item => {
    const matchCat = category === 'All' || item.category === category
    const matchImp = impact === 'All' || item.impact === impact
    return matchCat && matchImp
  })

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20, flexWrap: 'wrap', gap: 10 }}>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: isExpert ? 32 : 26, color: 'var(--text)', marginBottom: 4 }}>
            {isExpert ? 'NEWS TERMINAL' : 'Market News'}
          </div>
          {lastFetch && (
            <div style={{ fontSize: 12, color: 'var(--text-dim)' }}>Updated {timeAgo(lastFetch)}</div>
          )}
        </div>
        <button className="btn btn-outline btn-sm" onClick={() => fetchNews(true)} disabled={loading}>
          {loading ? '⏳' : '↻'} Refresh
        </button>
      </div>

      {news?.marketPulse && <MarketPulse pulse={news.marketPulse} />}
      {news?.macroFactors && <MacroDashboard macroFactors={news.macroFactors} />}

      {/* Filters */}
      {news && (
        <div style={{ display: 'flex', gap: 16, marginBottom: 20, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 11, color: 'var(--text-dim)', alignSelf: 'center' }}>Category:</span>
            {CATEGORIES.map(c => (
              <button key={c} className={`btn btn-sm ${category === c ? 'btn-primary' : 'btn-outline'}`} onClick={() => setCategory(c)}>{c}</button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 11, color: 'var(--text-dim)', alignSelf: 'center' }}>Impact:</span>
            {IMPACTS.map(i => (
              <button key={i} className={`btn btn-sm ${impact === i ? 'btn-primary' : 'btn-outline'}`} onClick={() => setImpact(i)}>{i}</button>
            ))}
          </div>
        </div>
      )}

      {loading && (isExpert ? <LoadingTerminal /> : <LoadingFriendly />)}
      {error && !loading && <ErrorCard error={error} onRetry={() => fetchNews(true)} />}

      {filtered.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filtered.map((item, i) => <NewsCard key={i} item={item} />)}
        </div>
      )}

      {news && filtered.length === 0 && !loading && (
        <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-dim)' }}>
          No news items match the current filters.
        </div>
      )}
    </div>
  )
}
