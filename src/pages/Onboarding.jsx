import { useState } from 'react'
import { useAnalysis } from '../hooks/useAnalysis'

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(1)
  const [apiKey, setApiKey] = useState('')
  const [testing, setTesting] = useState(false)
  const [testResult, setTestResult] = useState(null)
  const [showKey, setShowKey] = useState(false)
  const { testConnection } = useAnalysis()

  const handleTestKey = async () => {
    if (!apiKey.trim()) return
    setTesting(true)
    setTestResult(null)
    try {
      await testConnection(apiKey.trim())
      setTestResult({ ok: true, msg: 'Connection successful! API key is valid.' })
    } catch (e) {
      setTestResult({ ok: false, msg: e.message })
    } finally {
      setTesting(false)
    }
  }

  const handleFinish = () => {
    localStorage.setItem('stocksense_api_key', apiKey.trim())
    localStorage.setItem('stocksense_onboarded', 'true')
    onComplete()
  }

  return (
    <div className="onboarding-bg">
      <div style={{ width: '100%', maxWidth: 560 }}>

        {/* Step indicator */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 32 }}>
          {[1, 2].map(s => (
            <div key={s} style={{
              width: s === step ? 28 : 8,
              height: 8,
              borderRadius: 4,
              background: s === step ? 'var(--accent)' : s < step ? 'var(--text-dim)' : 'var(--text-faint)',
              transition: 'all 0.3s',
            }} />
          ))}
        </div>

        {step === 1 && (
          <div className="animate-fade-in" style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 56, color: 'var(--accent)', marginBottom: 8, letterSpacing: 2 }}>
              StockSense
            </div>
            <div style={{ fontSize: 18, color: 'var(--text)', marginBottom: 8 }}>
              Learn Finance. Research Stocks. Think Like an Analyst.
            </div>
            <div style={{ fontSize: 14, color: 'var(--text-dim)', marginBottom: 40 }}>
              AI-powered financial intelligence — free to use, runs in your browser.
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 40 }}>
              {[
                { icon: '📡', title: 'Live News', desc: 'Real-time market news powered by AI' },
                { icon: '🔬', title: 'Deep Research', desc: 'Full company analysis with P/E, DCF, RSI and safety scores' },
                { icon: '🎮', title: 'Finance Game', desc: '$100k virtual portfolio + weekly challenges + leaderboard' },
              ].map(f => (
                <div key={f.title} className="card" style={{ padding: 16, textAlign: 'left' }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{f.icon}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>{f.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-dim)', lineHeight: 1.4 }}>{f.desc}</div>
                </div>
              ))}
            </div>

            <button className="btn btn-primary btn-lg" onClick={() => setStep(2)}>
              Get Started →
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="animate-fade-in">
            <div style={{ fontSize: 28, fontFamily: 'var(--font-display)', color: 'var(--text)', marginBottom: 8 }}>
              Connect to Claude AI
            </div>
            <div style={{ fontSize: 14, color: 'var(--text-dim)', marginBottom: 24, lineHeight: 1.6 }}>
              StockSense uses Claude AI to analyze stocks in real time. You need a free Anthropic API key to proceed.
            </div>

            <div className="card" style={{ marginBottom: 20, padding: 16 }}>
              <div style={{ fontSize: 12, color: 'var(--text-dim)', marginBottom: 12, lineHeight: 1.6 }}>
                <strong style={{ color: 'var(--text)' }}>Why do I need this?</strong><br />
                Claude AI analyzes financial data for you. Your key is stored only in your browser — never on any server.
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-dim)' }}>
                <strong style={{ color: 'var(--text)' }}>How to get one:</strong>
                <ol style={{ marginTop: 8, paddingLeft: 16 }}>
                  <li>Visit console.anthropic.com</li>
                  <li>Create a free account</li>
                  <li>Go to API Keys and create a new key</li>
                  <li>Paste it below</li>
                </ol>
              </div>
            </div>

            <div style={{ position: 'relative', marginBottom: 12 }}>
              <input
                className="input"
                type={showKey ? 'text' : 'password'}
                value={apiKey}
                onChange={e => setApiKey(e.target.value)}
                placeholder="sk-ant-api03-..."
              />
              <button
                className="btn btn-ghost btn-sm"
                style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)' }}
                onClick={() => setShowKey(s => !s)}
              >
                {showKey ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>

            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
              <button className="btn btn-outline" onClick={handleTestKey} disabled={!apiKey.trim() || testing}>
                {testing ? '⏳ Testing...' : '🔌 Test Connection'}
              </button>
              <button className="btn btn-primary" onClick={handleFinish} disabled={!apiKey.trim()}>
                Enter StockSense →
              </button>
            </div>

            {testResult && (
              <div style={{
                padding: '10px 14px',
                background: testResult.ok ? 'var(--accent-dim)' : 'var(--red-dim)',
                border: `1px solid ${testResult.ok ? 'var(--accent)' : 'var(--red)'}`,
                borderRadius: 'var(--radius)',
                fontSize: 13,
                color: testResult.ok ? 'var(--accent)' : 'var(--red)',
              }}>
                {testResult.ok ? '✅' : '❌'} {testResult.msg}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  )
}
