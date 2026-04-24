import { useMode } from '../context/ModeContext'
import { useGame } from '../hooks/useGame'
import { getBadge, getEarnedBadges, BADGES } from '../constants/badges'
import WeeklyChallenge from '../components/game/WeeklyChallenge'
import PredictionGame from '../components/game/PredictionGame'

export default function Game() {
  const { isExpert } = useMode()
  const { quizScore } = useGame()
  const earned = getEarnedBadges()
  const totalPredictions = JSON.parse(localStorage.getItem('stocksense_predictions') || '[]')
  const correctPredictions = totalPredictions.filter(p => p.correct === true).length

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: isExpert ? 32 : 26, color: 'var(--text)', marginBottom: 6 }}>
          {isExpert ? 'GAME HUB' : 'Finance Game'}
        </div>
        <div style={{ fontSize: 13, color: 'var(--text-dim)' }}>
          {isExpert ? 'Weekly challenges, prediction game, and achievement system' : 'Test your knowledge, make predictions, and earn badges!'}
        </div>
      </div>

      {/* Stats bar */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
        {[
          { label: 'Badges Earned', value: earned.length, icon: '🏅' },
          { label: 'Quiz Score', value: quizScore, icon: '🧠' },
          { label: 'Correct Predictions', value: correctPredictions, icon: '🎯' },
          { label: 'Total Predictions', value: totalPredictions.length, icon: '🔮' },
        ].map(stat => (
          <div key={stat.label} className="card" style={{ padding: 16, minWidth: 120, flex: 1 }}>
            <div style={{ fontSize: 24, marginBottom: 6 }}>{stat.icon}</div>
            <div style={{ fontSize: 24, fontFamily: 'var(--font-display)', color: 'var(--accent)' }}>{stat.value}</div>
            <div style={{ fontSize: 11, color: 'var(--text-dim)' }}>{stat.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: 20, alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <WeeklyChallenge />
          <PredictionGame />
        </div>

        <div>
          {/* Badge showcase */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', marginBottom: 16 }}>
              🏆 Badge Collection
            </div>

            {/* Earned */}
            {earned.length > 0 && (
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 10, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 10 }}>
                  Earned ({earned.length})
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {earned.map(id => {
                    const badge = getBadge(id)
                    if (!badge) return null
                    return (
                      <div key={id} title={badge.description} style={{
                        padding: '8px 12px',
                        background: 'var(--accent-dim)',
                        border: '1px solid var(--accent)',
                        borderRadius: 'var(--radius)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                      }}>
                        <span style={{ fontSize: 18 }}>{badge.icon}</span>
                        <span style={{ fontSize: 11, color: 'var(--accent)', fontWeight: 600 }}>{badge.name}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Locked badges */}
            <div>
              <div style={{ fontSize: 10, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 10 }}>
                Still to Earn ({BADGES.length - earned.length})
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {BADGES.filter(b => !earned.includes(b.id)).map(badge => (
                  <div key={badge.id} title={badge.description} style={{
                    padding: '8px 12px',
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    opacity: 0.5,
                  }}>
                    <span style={{ fontSize: 18, filter: 'grayscale(1)' }}>{badge.icon}</span>
                    <span style={{ fontSize: 11, color: 'var(--text-dim)' }}>{badge.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* How to earn */}
          {!isExpert && (
            <div className="card" style={{ padding: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 12 }}>💡 How to Earn Badges</div>
              {[
                { icon: '🔬', text: 'Analyze stocks to earn Analyst badges' },
                { icon: '📰', text: 'Read news 5 times for Market Pulse badge' },
                { icon: '🧠', text: 'Answer quiz questions for Quiz badges' },
                { icon: '🔮', text: 'Make predictions to earn Oracle badges' },
                { icon: '💰', text: 'Profit in your portfolio to go In The Green' },
              ].map((tip, i) => (
                <div key={i} style={{ display: 'flex', gap: 8, padding: '6px 0', borderBottom: '1px solid var(--border)', fontSize: 12, color: 'var(--text-dim)' }}>
                  <span>{tip.icon}</span>
                  {tip.text}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
