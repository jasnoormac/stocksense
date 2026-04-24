import { useState, useEffect } from 'react'

const STEPS = [
  'Connecting to market data feeds...',
  'Running sentiment analysis...',
  'Fetching financial fundamentals...',
  'Calculating safety metrics...',
  'Generating analyst recommendation...',
  'Building investment profile...',
]

export default function LoadingTerminal({ step = '' }) {
  const [lines, setLines] = useState([])
  const [dot, setDot] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setDot(d => (d + 1) % 4)
    }, 300)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (step) {
      setLines(prev => [...prev.slice(-6), `> ${step}`])
    }
  }, [step])

  useEffect(() => {
    const messages = [...STEPS]
    let i = 0
    const interval = setInterval(() => {
      if (i < messages.length) {
        setLines(prev => [...prev.slice(-6), `> ${messages[i]}`])
        i++
      }
    }, 800)
    return () => clearInterval(interval)
  }, [])

  return (
    <div style={{
      background: 'var(--bg2)',
      border: '1px solid var(--accent)',
      borderRadius: 'var(--radius)',
      padding: 24,
      fontFamily: 'IBM Plex Mono, monospace',
      maxWidth: 480,
      margin: '0 auto',
    }}>
      <div style={{ color: 'var(--accent)', fontSize: 11, letterSpacing: 2, marginBottom: 16, textTransform: 'uppercase' }}>
        ⚡ StockSense AI Engine
      </div>
      <div style={{ minHeight: 160 }}>
        {lines.map((line, i) => (
          <div key={i} style={{
            color: i === lines.length - 1 ? 'var(--accent)' : 'var(--text-dim)',
            fontSize: 12,
            marginBottom: 4,
            opacity: i === lines.length - 1 ? 1 : 0.5,
          }}>
            {line}
          </div>
        ))}
        <div style={{ color: 'var(--accent)', fontSize: 12 }}>
          {'> '}
          <span style={{ marginLeft: 4 }}>
            {'⠋⠙⠹⠸'[dot]}
          </span>
        </div>
      </div>
      <div style={{ marginTop: 16, height: 2, background: 'var(--text-faint)', borderRadius: 1, overflow: 'hidden' }}>
        <div style={{
          height: '100%',
          background: 'var(--accent)',
          borderRadius: 1,
          width: '60%',
          animation: 'pulse-loading 1.5s ease-in-out infinite',
        }} />
      </div>
    </div>
  )
}
