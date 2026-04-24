import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { getEarnedBadges } from '../../constants/badges'
import { useMode } from '../../context/ModeContext'

const NAV_ITEMS = [
  { path: '/', icon: '⚡', label: 'Dashboard', expertLabel: 'FEED' },
  { path: '/research', icon: '🔬', label: 'Research', expertLabel: 'RESEARCH' },
  { path: '/news', icon: '📡', label: 'News', expertLabel: 'NEWS' },
  { path: '/learn', icon: '🎓', label: 'Learn Finance', expertLabel: 'LEARN' },
  { path: '/game', icon: '🎮', label: 'Game', expertLabel: 'GAME' },
  { path: '/portfolio', icon: '💼', label: 'Portfolio', expertLabel: 'PORTFOLIO' },
  { path: '/leaderboard', icon: '🏆', label: 'Leaderboard', expertLabel: 'SCORES' },
]

export default function Sidebar() {
  const navigate = useNavigate()
  const location = useLocation()
  const { isExpert } = useMode()
  const badges = getEarnedBadges()
  const [editingKey, setEditingKey] = useState(false)
  const [newKey, setNewKey] = useState('')

  const saveKey = () => {
    if (newKey.trim()) {
      localStorage.setItem('stocksense_api_key', newKey.trim())
      setNewKey('')
      setEditingKey(false)
    }
  }

  return (
    <div className="sidebar-panel">
      <div style={{ padding: '16px 16px 8px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: isExpert ? 24 : 18, color: 'var(--accent)' }}>
          StockSense
        </div>
        {!isExpert && (
          <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 2 }}>
            Learn. Research. Play.
          </div>
        )}
      </div>

      <div className="section-label">Navigation</div>

      {NAV_ITEMS.map(item => {
        const isActive = location.pathname === item.path ||
          (item.path !== '/' && location.pathname.startsWith(item.path))
        return (
          <div
            key={item.path}
            className={`nav-item ${isActive ? 'active' : ''}`}
            onClick={() => navigate(item.path)}
          >
            <span>{item.icon}</span>
            <span>{isExpert ? item.expertLabel : item.label}</span>
          </div>
        )
      })}

      <div style={{ flex: 1 }} />

      {badges.length > 0 && (
        <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)' }}>
          <div style={{ fontSize: 10, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 8 }}>
            Badges ({badges.length})
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {badges.slice(0, 6).map(id => (
              <span key={id} style={{ fontSize: 16 }} title={id}>
                {getBadgeIcon(id)}
              </span>
            ))}
            {badges.length > 6 && (
              <span style={{ fontSize: 11, color: 'var(--text-dim)', alignSelf: 'center' }}>+{badges.length - 6}</span>
            )}
          </div>
        </div>
      )}

      <div style={{ padding: '8px 16px 16px', borderTop: '1px solid var(--border)' }}>
        {editingKey ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <input
              className="input"
              style={{ fontSize: 11, padding: '6px 10px' }}
              type="password"
              value={newKey}
              onChange={e => setNewKey(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && saveKey()}
              placeholder="sk-ant-api03-..."
              autoFocus
            />
            <div style={{ display: 'flex', gap: 6 }}>
              <button className="btn btn-primary btn-sm" style={{ flex: 1 }} onClick={saveKey}>Save</button>
              <button className="btn btn-ghost btn-sm" onClick={() => { setEditingKey(false); setNewKey('') }}>Cancel</button>
            </div>
          </div>
        ) : (
          <button
            className="btn btn-ghost btn-sm"
            style={{ width: '100%', fontSize: 11, color: 'var(--text-faint)' }}
            onClick={() => setEditingKey(true)}
          >
            🔑 Update API Key
          </button>
        )}
      </div>
    </div>
  )
}

function getBadgeIcon(id) {
  const icons = {
    first_analysis: '👁️', value_hunter: '🔍', diversified: '🗂️', quiz_streak_3: '🔥',
    quiz_streak_5: '⚡', bear_spotter: '🐻', bull_finder: '🐂', news_reader: '📰',
    history_buff: '📚', portfolio_profit: '💰', portfolio_10k: '💎',
    first_prediction: '🔮', prediction_correct: '🎯', challenge_complete: '🎮',
    analyst_5: '📊', analyst_10: '🧠', analyst_20: '👑', custom_research: '🗺️',
    quiz_master: '🎓', first_buy: '🛒',
  }
  return icons[id] || '🏅'
}
