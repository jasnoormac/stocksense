import { useState } from 'react'
import { getCurrentChallenge } from '../../constants/challenges'
import { getBadge, checkAndAwardBadges } from '../../constants/badges'
import { useMode } from '../../context/ModeContext'

export default function WeeklyChallenge() {
  const challenge = getCurrentChallenge()
  const badge = challenge.reward ? getBadge(challenge.reward) : null
  const { isExpert } = useMode()

  const storageKey = `stocksense_challenge_${challenge.id}`
  const [completed, setCompleted] = useState(() => localStorage.getItem(storageKey) === 'true')

  const handleComplete = () => {
    localStorage.setItem(storageKey, 'true')
    setCompleted(true)
    checkAndAwardBadges('challenge_complete')
  }

  return (
    <div style={{
      background: completed ? 'var(--accent-dim)' : 'var(--surface)',
      border: `1px solid ${completed ? 'var(--accent)' : 'var(--yellow)'}`,
      borderRadius: 'var(--radius)',
      padding: 20,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <div>
          <div style={{ fontSize: 10, color: 'var(--yellow)', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 6 }}>
            📅 Weekly Challenge
          </div>
          <div style={{ fontSize: 17, fontWeight: 700, color: 'var(--text)', lineHeight: 1.3 }}>
            {challenge.title}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span className={`pill ${challenge.difficulty === 'Advanced' ? 'pill-red' : challenge.difficulty === 'Intermediate' ? 'pill-yellow' : 'pill-green'}`}>
            {challenge.difficulty}
          </span>
          <span style={{ fontSize: 12, color: 'var(--accent)', fontWeight: 600 }}>+{challenge.xp} XP</span>
        </div>
      </div>

      <div style={{ fontSize: 13, color: 'var(--text-dim)', lineHeight: 1.6, marginBottom: 12 }}>
        {challenge.description}
      </div>

      {/* Task */}
      <div style={{
        display: 'flex',
        gap: 8,
        padding: '10px 14px',
        background: 'var(--bg2)',
        borderRadius: 'var(--radius)',
        fontSize: 13,
        color: 'var(--text)',
        marginBottom: 12,
      }}>
        <span style={{ color: 'var(--accent)' }}>📋</span>
        <div>
          <div style={{ fontSize: 10, color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: 2 }}>Your Task</div>
          {challenge.task}
        </div>
      </div>

      {/* Hint */}
      {challenge.hint && !isExpert && (
        <div style={{ fontSize: 12, color: 'var(--blue)', padding: '8px 12px', background: 'var(--blue-dim)', borderRadius: 'var(--radius)', marginBottom: 12 }}>
          💡 Hint: {challenge.hint}
        </div>
      )}

      {/* Reward */}
      {badge && (
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 16 }}>
          <span style={{ fontSize: 11, color: 'var(--text-dim)' }}>Reward:</span>
          <span style={{ fontSize: 20 }}>{badge.icon}</span>
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{badge.name} Badge</span>
        </div>
      )}

      <div style={{ display: 'flex', gap: 8 }}>
        {!completed && (
          <button className="btn btn-primary btn-sm" onClick={handleComplete}>
            ✓ Mark Complete
          </button>
        )}
        {completed && (
          <span style={{ fontSize: 12, color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: 4 }}>
            ✅ Completed this week!
          </span>
        )}
      </div>
    </div>
  )
}
