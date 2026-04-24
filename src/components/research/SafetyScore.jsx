import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from 'recharts'
import { useMode } from '../../context/ModeContext'
import { safetyLabel } from '../../utils/formatters'
import Tooltip from '../learn/Tooltip'

export default function SafetyScore({ safetyScore }) {
  const { isExpert } = useMode()
  if (!safetyScore) return null

  const { score, historicalResilience, pastCrises, redFlags, greenFlags, verdict } = safetyScore
  const { label, color } = safetyLabel(score)

  const gaugeData = [{ value: score, fill: color }]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Main Gauge */}
      <div style={{ display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', width: 160, height: 160, flexShrink: 0 }}>
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              innerRadius={50}
              outerRadius={72}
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
                fill={color}
              />
            </RadialBarChart>
          </ResponsiveContainer>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 32, color }}>{score}</span>
            <span style={{ fontSize: 9, color: 'var(--text-dim)', textTransform: 'uppercase' }}>
              <Tooltip term="safety_score">safety</Tooltip>
            </span>
          </div>
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 22, fontFamily: 'var(--font-display)', color, letterSpacing: isExpert ? 2 : 0, marginBottom: 8 }}>
            {label}
          </div>
          {historicalResilience && (
            <div style={{ fontSize: 12, color: 'var(--text-dim)', marginBottom: 6 }}>
              Historical Resilience: <span style={{ color: 'var(--text)', fontWeight: 600 }}>{historicalResilience}</span>
            </div>
          )}
          {verdict && (
            <div style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.6 }}>{verdict}</div>
          )}
        </div>
      </div>

      {/* Score zones legend */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {[
          { range: '0–30', label: 'High Risk', color: 'var(--red)' },
          { range: '31–60', label: 'Moderate Risk', color: 'var(--yellow)' },
          { range: '61–80', label: 'Moderately Safe', color: 'var(--accent)' },
          { range: '81–100', label: 'Very Safe', color: '#00ff99' },
        ].map(zone => (
          <div key={zone.range} style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '4px 10px',
            background: 'var(--surface)',
            borderRadius: 999,
            border: `1px solid ${score >= parseInt(zone.range) ? zone.color : 'var(--border)'}`,
          }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: zone.color }} />
            <span style={{ fontSize: 11, color: 'var(--text-dim)' }}>{zone.range}: {zone.label}</span>
          </div>
        ))}
      </div>

      {/* Flags */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {greenFlags?.length > 0 && (
          <div style={{ padding: 14, background: 'var(--accent-dim)', border: '1px solid var(--accent)', borderRadius: 'var(--radius)' }}>
            <div style={{ fontSize: 11, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>✅ Green Flags</div>
            {greenFlags.map((f, i) => (
              <div key={i} style={{ fontSize: 12, color: 'var(--text)', marginBottom: 4, display: 'flex', gap: 6 }}>
                <span style={{ color: 'var(--accent)' }}>+</span>{f}
              </div>
            ))}
          </div>
        )}
        {redFlags?.length > 0 && (
          <div style={{ padding: 14, background: 'var(--red-dim)', border: '1px solid var(--red)', borderRadius: 'var(--radius)' }}>
            <div style={{ fontSize: 11, color: 'var(--red)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>⚠️ Red Flags</div>
            {redFlags.map((f, i) => (
              <div key={i} style={{ fontSize: 12, color: 'var(--text)', marginBottom: 4, display: 'flex', gap: 6 }}>
                <span style={{ color: 'var(--red)' }}>-</span>{f}
              </div>
            ))}
          </div>
        )}
        {!redFlags?.length && (
          <div style={{ padding: 14, background: 'var(--accent-dim)', border: '1px solid var(--accent)', borderRadius: 'var(--radius)' }}>
            <div style={{ fontSize: 11, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>✅ No Red Flags</div>
            <div style={{ fontSize: 12, color: 'var(--text)' }}>No major risk factors identified at this time.</div>
          </div>
        )}
      </div>

      {/* Crises survived */}
      {pastCrises?.length > 0 && (
        <div>
          <div style={{ fontSize: 11, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 8 }}>
            Historical Resilience
          </div>
          <div style={{ fontSize: 13, color: 'var(--text)', padding: 14, background: 'var(--surface)', borderRadius: 'var(--radius)', lineHeight: 1.6 }}>
            This company has survived: {pastCrises.join(', ')}.
            {!isExpert && ' This historical resilience is factored into the safety score above.'}
          </div>
        </div>
      )}
    </div>
  )
}
