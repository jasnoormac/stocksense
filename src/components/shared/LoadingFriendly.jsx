import { useState, useEffect } from 'react'

const MESSAGES = [
  { emoji: '🔍', text: 'Researching the company for you...' },
  { emoji: '📰', text: 'Reading the latest news...' },
  { emoji: '📊', text: 'Analyzing financial health...' },
  { emoji: '🛡️', text: 'Calculating safety score...' },
  { emoji: '🎯', text: 'Building your investment report...' },
  { emoji: '✨', text: 'Almost done! Polishing results...' },
]

export default function LoadingFriendly({ step = '' }) {
  const [msgIndex, setMsgIndex] = useState(0)
  const [progress, setProgress] = useState(10)

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex(i => (i + 1) % MESSAGES.length)
      setProgress(p => Math.min(p + 14, 90))
    }, 1200)
    return () => clearInterval(interval)
  }, [])

  const current = MESSAGES[msgIndex]

  return (
    <div style={{
      background: 'var(--bg2)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius)',
      padding: 32,
      textAlign: 'center',
      maxWidth: 360,
      margin: '0 auto',
    }}>
      <div style={{ fontSize: 48, marginBottom: 16 }}>{current.emoji}</div>
      <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text)', marginBottom: 8 }}>
        Analyzing with AI
      </div>
      <div style={{ fontSize: 14, color: 'var(--text-dim)', marginBottom: 24 }}>
        {step || current.text}
      </div>
      <div style={{
        height: 8,
        background: 'var(--surface)',
        borderRadius: 4,
        overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          width: `${progress}%`,
          background: 'var(--accent)',
          borderRadius: 4,
          transition: 'width 1s ease',
        }} />
      </div>
      <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 8 }}>
        This takes 20–40 seconds with real web search
      </div>
    </div>
  )
}
