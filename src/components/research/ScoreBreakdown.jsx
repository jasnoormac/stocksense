import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from 'recharts'
import { useMode } from '../../context/ModeContext'
import { scoreColor, verdictColor } from '../../utils/formatters'
import ScoreBar from '../shared/ScoreBar'
import Disclaimer from '../shared/Disclaimer'

export default function ScoreBreakdown({ recommendation }) {
  const { isExpert } = useMode()
  if (!recommendation) return null

  const { verdict, finalScore, sentimentScore, fundamentalScore, technicalScore, confidence, reasoning } = recommendation
  const vColor = verdictColor(verdict)
  const sColor = scoreColor(finalScore)

  const gaugeData = [{ value: finalScore, fill: sColor }]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Main verdict */}
      <div style={{ display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap' }}>
        {/* Gauge */}
        <div style={{ position: 'relative', width: 140, height: 140, flexShrink: 0 }}>
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              innerRadius={45}
              outerRadius={65}
              data={gaugeData}
              startAngle={200}
              endAngle={-20}
            >
              <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
              <RadialBar
                background={{ fill: 'var(--text-faint)' }}
                clockWise
                dataKey="value"
                cornerRadius={6}
                angleAxisId={0}
                fill={sColor}
              />
            </RadialBarChart>
          </ResponsiveContainer>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 28, color: sColor }}>{finalScore}</span>
            <span style={{ fontSize: 9, color: 'var(--text-dim)', textTransform: 'uppercase' }}>score</span>
          </div>
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 28, fontFamily: 'var(--font-display)', color: vColor, letterSpacing: isExpert ? 2 : 0, marginBottom: 6 }}>
            {verdict}
          </div>
          {confidence && (
            <div style={{ fontSize: 12, color: 'var(--text-dim)', marginBottom: 8 }}>
              Confidence: <span style={{ color: 'var(--text)', fontWeight: 600 }}>{confidence}%</span>
            </div>
          )}
          {reasoning && (
            <div style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.6 }}>{reasoning}</div>
          )}
        </div>
      </div>

      {/* Component scores */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ fontSize: 11, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1 }}>
          Score Breakdown
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <ScoreBar score={sentimentScore || 0} label="Sentiment (35%)" />
          <ScoreBar score={fundamentalScore || 0} label="Fundamentals (40%)" />
          <ScoreBar score={technicalScore || 0} label="Technicals (25%)" />
        </div>
      </div>

      <Disclaimer />
    </div>
  )
}
