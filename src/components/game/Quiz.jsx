import { useState } from 'react'
import { useGame } from '../../hooks/useGame'
import { useMode } from '../../context/ModeContext'

export default function Quiz({ questions, onComplete }) {
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState(null)
  const [answered, setAnswered] = useState(false)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)
  const { addQuizPoints } = useGame()
  const { isExpert } = useMode()

  if (!questions?.length) return null

  const q = questions[current]

  const handleSelect = (idx) => {
    if (answered) return
    setSelected(idx)
    setAnswered(true)
    const correct = idx === q.correct
    if (correct) setScore(s => s + 1)
    addQuizPoints(correct)
  }

  const handleNext = () => {
    if (current < questions.length - 1) {
      setCurrent(c => c + 1)
      setSelected(null)
      setAnswered(false)
    } else {
      setDone(true)
      onComplete && onComplete(score + (selected === q.correct ? 1 : 0))
    }
  }

  if (done) {
    const finalScore = score + (selected === q.correct ? 1 : 0)
    return (
      <div style={{ textAlign: 'center', padding: 24 }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>
          {finalScore === questions.length ? '🏆' : finalScore >= questions.length / 2 ? '✨' : '📚'}
        </div>
        <div style={{ fontSize: 22, fontFamily: 'var(--font-display)', color: 'var(--accent)', marginBottom: 8 }}>
          {finalScore}/{questions.length} Correct
        </div>
        <div style={{ fontSize: 14, color: 'var(--text-dim)' }}>
          {finalScore === questions.length ? 'Perfect score! You really understood this analysis.' :
           finalScore > 0 ? 'Good effort! Review the explanations to deepen your understanding.' :
           'Keep studying — the explanations below will help.'}
        </div>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: 560 }}>
      {/* Progress */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16, fontSize: 12, color: 'var(--text-dim)' }}>
        <span>Question {current + 1} of {questions.length}</span>
        <span style={{ color: 'var(--accent)' }}>Score: {score}</span>
      </div>

      {/* Question */}
      <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)', lineHeight: 1.5, marginBottom: 20 }}>
        {q.question}
      </div>

      {/* Options */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
        {q.options.map((option, idx) => {
          let bg = 'var(--surface)'
          let border = 'var(--border)'
          let color = 'var(--text)'

          if (answered) {
            if (idx === q.correct) { bg = 'var(--accent-dim)'; border = 'var(--accent)'; color = 'var(--accent)' }
            else if (idx === selected && selected !== q.correct) { bg = 'var(--red-dim)'; border = 'var(--red)'; color = 'var(--red)' }
          } else if (selected === idx) {
            border = 'var(--accent)'
          }

          return (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '12px 16px',
                background: bg,
                border: `1px solid ${border}`,
                borderRadius: 'var(--radius)',
                cursor: answered ? 'default' : 'pointer',
                textAlign: 'left',
                color,
                fontFamily: 'var(--font-body)',
                fontSize: 13,
                transition: 'all 0.2s',
              }}
            >
              <span style={{
                width: 24,
                height: 24,
                borderRadius: '50%',
                background: border,
                color: answered && idx === q.correct ? 'var(--bg)' : 'var(--text-dim)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 11,
                fontWeight: 700,
                flexShrink: 0,
              }}>
                {String.fromCharCode(65 + idx)}
              </span>
              {option}
            </button>
          )
        })}
      </div>

      {/* Explanation */}
      {answered && q.explanation && (
        <div style={{
          padding: '12px 16px',
          background: selected === q.correct ? 'var(--accent-dim)' : 'var(--red-dim)',
          border: `1px solid ${selected === q.correct ? 'var(--accent)' : 'var(--red)'}`,
          borderRadius: 'var(--radius)',
          fontSize: 13,
          color: 'var(--text)',
          lineHeight: 1.6,
          marginBottom: 16,
        }}>
          <span style={{ fontWeight: 600 }}>
            {selected === q.correct ? '✅ Correct! ' : '❌ Not quite. '}
          </span>
          {q.explanation}
        </div>
      )}

      {answered && (
        <button className="btn btn-primary" onClick={handleNext}>
          {current < questions.length - 1 ? 'Next Question →' : 'See Results'}
        </button>
      )}
    </div>
  )
}
