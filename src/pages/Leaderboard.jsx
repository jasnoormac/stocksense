import { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useGame } from '../hooks/useGame'
import { usePortfolio } from '../hooks/usePortfolio'
import { getEarnedBadges, getBadge, BADGES } from '../constants/badges'
import { useMode } from '../context/ModeContext'
import { formatCurrency } from '../utils/formatters'

const MOCK_RIVALS = [
  { name: 'QuantKing99', quizScore: 340, predictions: 8, badges: 12, portfolio: 118500 },
  { name: 'BullMarketBro', quizScore: 280, predictions: 6, badges: 9, portfolio: 113200 },
  { name: 'ValueVicki', quizScore: 220, predictions: 5, badges: 7, portfolio: 109800 },
  { name: 'TechTraderTom', quizScore: 190, predictions: 4, badges: 6, portfolio: 107400 },
  { name: 'DivDave', quizScore: 150, predictions: 3, badges: 5, portfolio: 104500 },
]

export default function Leaderboard() {
  const [tab, setTab] = useState('overall')
  const { isExpert } = useMode()
  const { quizScore, getPredictions } = useGame()
  const { totalValue } = usePortfolio()
  const earned = getEarnedBadges()
  const predictions = getPredictions()
  const correctPredictions = predictions.filter(p => p.correct === true).length

  const myStats = {
    name: 'You',
    quizScore,
    predictions: correctPredictions,
    badges: earned.length,
    portfolio: Math.round(totalValue),
  }

  const myOverallScore = quizScore + correctPredictions * 50 + earned.length * 30 + Math.max(0, Math.round(totalValue - 100000) / 100)

  const rivals = MOCK_RIVALS.map(r => ({
    ...r,
    overallScore: r.quizScore + r.predictions * 50 + r.badges * 30 + Math.max(0, r.portfolio - 100000) / 100,
  }))

  const myRivalScore = { ...myStats, overallScore: myOverallScore }
  const allPlayers = [myRivalScore, ...rivals].sort((a, b) => b.overallScore - a.overallScore)
  const myRank = allPlayers.findIndex(p => p.name === 'You') + 1

  const chartData = allPlayers.slice(0, 6).map(p => ({
    name: p.name === 'You' ? 'YOU' : p.name.slice(0, 8),
    score: Math.round(p.overallScore),
    isMe: p.name === 'You',
  }))

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: isExpert ? 32 : 26, color: 'var(--text)', marginBottom: 6 }}>
          {isExpert ? 'LEADERBOARD' : 'Rankings'}
        </div>
        <div style={{ fontSize: 13, color: 'var(--text-dim)' }}>
          {isExpert ? 'Performance rankings across all metrics' : 'See how you stack up against other investors!'}
        </div>
      </div>

      {/* Your rank highlight */}
      <div style={{
        padding: 20,
        background: 'var(--accent-dim)',
        border: '1px solid var(--accent)',
        borderRadius: 'var(--radius)',
        marginBottom: 24,
        display: 'flex',
        gap: 20,
        alignItems: 'center',
        flexWrap: 'wrap',
      }}>
        <div style={{ textAlign: 'center', minWidth: 80 }}>
          <div style={{ fontSize: 48, fontFamily: 'var(--font-display)', color: 'var(--accent)' }}>#{myRank}</div>
          <div style={{ fontSize: 11, color: 'var(--text-dim)' }}>Your Rank</div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text)', marginBottom: 8 }}>Your Stats</div>
          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
            {[
              { label: 'Quiz Score', value: quizScore },
              { label: 'Correct Predictions', value: correctPredictions },
              { label: 'Badges', value: earned.length },
              { label: 'Portfolio', value: formatCurrency(totalValue, 0) },
              { label: 'Overall Score', value: Math.round(myOverallScore) },
            ].map(s => (
              <div key={s.label}>
                <div style={{ fontSize: 10, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1 }}>{s.label}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--accent)' }}>{s.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="tab-bar">
        {['overall', 'portfolio', 'quiz', 'predictions', 'badges'].map(t => (
          <button key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Bar Chart */}
      <div style={{ height: 220, marginBottom: 24 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="name" stroke="var(--text-dim)" fontSize={11} />
            <YAxis stroke="var(--text-dim)" fontSize={11} />
            <Tooltip
              contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', color: 'var(--text)' }}
            />
            <Bar dataKey="score" fill="var(--accent)" radius={[4, 4, 0, 0]}
              label={false}
              isAnimationActive
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Rankings table */}
      <div>
        {/* Header */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '40px 1fr 80px 80px 60px 100px',
          gap: 12,
          padding: '8px 12px',
          fontSize: 10,
          color: 'var(--text-dim)',
          textTransform: 'uppercase',
          letterSpacing: 1,
          borderBottom: '1px solid var(--border)',
        }}>
          <span>Rank</span>
          <span>Player</span>
          <span>Quiz</span>
          <span>Preds.</span>
          <span>Badges</span>
          <span>Portfolio</span>
        </div>

        {allPlayers.slice(0, 8).map((player, i) => {
          const isMe = player.name === 'You'
          return (
            <div key={player.name} style={{
              display: 'grid',
              gridTemplateColumns: '40px 1fr 80px 80px 60px 100px',
              gap: 12,
              padding: '12px',
              borderBottom: '1px solid var(--border)',
              fontSize: 13,
              alignItems: 'center',
              background: isMe ? 'var(--accent-dim)' : 'transparent',
            }}>
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: 18,
                color: i === 0 ? 'var(--yellow)' : i === 1 ? 'var(--text-dim)' : i === 2 ? '#cd7f32' : 'var(--text-faint)',
              }}>
                #{i + 1}
              </span>
              <span style={{ fontWeight: isMe ? 700 : 400, color: isMe ? 'var(--accent)' : 'var(--text)' }}>
                {player.name} {isMe && '(You)'}
              </span>
              <span style={{ color: 'var(--text)' }}>{player.quizScore}</span>
              <span style={{ color: 'var(--text)' }}>{player.predictions}</span>
              <span style={{ color: 'var(--text)' }}>{player.badges}</span>
              <span style={{ color: player.portfolio >= 100000 ? 'var(--accent)' : 'var(--red)', fontWeight: 600 }}>
                {formatCurrency(player.portfolio, 0)}
              </span>
            </div>
          )
        })}
      </div>

      {!isExpert && (
        <div style={{ marginTop: 24, padding: 16, background: 'var(--blue-dim)', border: '1px solid var(--blue)', borderRadius: 'var(--radius)', fontSize: 13, color: 'var(--text)', lineHeight: 1.6 }}>
          💡 <strong>How to climb the leaderboard:</strong> Analyze more stocks (+badges), ace quizzes (+quiz score), make correct predictions (+50 pts each), and grow your virtual portfolio!
        </div>
      )}

      {/* Badge achievements */}
      {earned.length > 0 && (
        <div style={{ marginTop: 24 }}>
          <div style={{ fontSize: 11, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 12 }}>
            Your Achievements
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {earned.map(id => {
              const badge = getBadge(id)
              if (!badge) return null
              return (
                <div key={id} title={badge.description} style={{
                  padding: '8px 14px',
                  background: 'var(--surface)',
                  border: '1px solid var(--accent)',
                  borderRadius: 'var(--radius)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}>
                  <span style={{ fontSize: 20 }}>{badge.icon}</span>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent)' }}>{badge.name}</div>
                    <div style={{ fontSize: 10, color: 'var(--text-dim)' }}>{badge.description}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
