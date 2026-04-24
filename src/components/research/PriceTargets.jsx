import { useMode } from '../../context/ModeContext'
import { verdictColor } from '../../utils/formatters'

export default function PriceTargets({ priceTargets, currentPrice }) {
  const { isExpert } = useMode()
  if (!priceTargets) return null

  const { oneMonth, oneYear, bullCase, bearCase, analystConsensus } = priceTargets
  const consensusColor = verdictColor(analystConsensus)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Analyst Consensus */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: 20,
        background: `color-mix(in srgb, ${consensusColor} 10%, var(--surface))`,
        border: `1px solid ${consensusColor}`,
        borderRadius: 'var(--radius)',
      }}>
        <div style={{ textAlign: 'center', minWidth: 80 }}>
          <div style={{ fontSize: 28, fontFamily: 'var(--font-display)', fontWeight: 900, color: consensusColor }}>
            {analystConsensus}
          </div>
          <div style={{ fontSize: 10, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1 }}>
            Analyst Consensus
          </div>
        </div>
        <div style={{ flex: 1 }}>
          {!isExpert && (
            <div style={{ fontSize: 13, color: 'var(--text-dim)' }}>
              Wall Street analysts who cover this stock have collectively rated it as a <strong style={{ color: consensusColor }}>{analystConsensus}</strong>. This reflects the professional consensus.
            </div>
          )}
          {isExpert && (
            <div style={{ fontSize: 12, color: 'var(--text-dim)' }}>
              Analyst consensus based on latest ratings. Subject to change on earnings events.
            </div>
          )}
        </div>
      </div>

      {/* Price Targets */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {oneMonth && (
          <div className="card" style={{ padding: 14 }}>
            <div style={{ fontSize: 10, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>1-Month Target</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--text)', fontFamily: 'var(--font-display)' }}>{oneMonth.target}</div>
            <div style={{ fontSize: 13, color: oneMonth.change?.startsWith('+') ? 'var(--accent)' : 'var(--red)' }}>{oneMonth.change}</div>
          </div>
        )}
        {oneYear && (
          <div className="card" style={{ padding: 14 }}>
            <div style={{ fontSize: 10, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>12-Month Target</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--text)', fontFamily: 'var(--font-display)' }}>{oneYear.target}</div>
            <div style={{ fontSize: 13, color: oneYear.change?.startsWith('+') ? 'var(--accent)' : 'var(--red)' }}>{oneYear.change}</div>
          </div>
        )}
      </div>

      {/* Bull/Bear Range Visual */}
      {(bullCase || bearCase) && (
        <div>
          <div style={{ fontSize: 11, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>
            Bull / Bear Price Range
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            {bearCase && (
              <div style={{
                flex: 1,
                padding: 14,
                background: 'var(--red-dim)',
                border: '1px solid var(--red)',
                borderRadius: 'var(--radius)',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: 10, color: 'var(--red)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>🐻 Bear Case</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--red)' }}>{bearCase}</div>
                {!isExpert && <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 4 }}>Worst-case scenario if things go wrong</div>}
              </div>
            )}
            {bullCase && (
              <div style={{
                flex: 1,
                padding: 14,
                background: 'var(--accent-dim)',
                border: '1px solid var(--accent)',
                borderRadius: 'var(--radius)',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: 10, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>🐂 Bull Case</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--accent)' }}>{bullCase}</div>
                {!isExpert && <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 4 }}>Best-case scenario if all goes well</div>}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
