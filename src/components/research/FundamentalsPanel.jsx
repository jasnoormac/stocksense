import { useMode } from '../../context/ModeContext'
import Tooltip from '../learn/Tooltip'

const BEGINNER_TRANSLATIONS = {
  pe: (v, avg) => `This stock costs $${v} for every $1 it earns (industry average is $${avg})`,
  rsi_overbought: 'Too many people are buying — price might drop soon',
  dcf_undervalued: v => `Our model suggests this stock is ${v} right now`,
  golden_cross: 'Short-term price trend just crossed above long-term — usually a good sign',
}

function MetricRow({ label, value, verdict, explanation, isExpert, tooltipKey, riskFlag }) {
  return (
    <div style={{
      padding: '12px 0',
      borderBottom: '1px solid var(--border)',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
        <span style={{ fontSize: 12, color: 'var(--text-dim)' }}>
          {tooltipKey ? <Tooltip term={tooltipKey}>{label}</Tooltip> : label}
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {riskFlag !== undefined && (
            <span style={{ fontSize: 12 }}>{riskFlag ? '⚠️' : '✅'}</span>
          )}
          <span style={{ fontWeight: 700, color: 'var(--text)', fontSize: 14 }}>{value}</span>
        </div>
      </div>
      {verdict && (
        <div style={{ fontSize: 12, color: 'var(--yellow)', marginBottom: 3 }}>
          {verdict}
        </div>
      )}
      {explanation && !isExpert && (
        <div style={{ fontSize: 12, color: 'var(--text-dim)', lineHeight: 1.5 }}>
          {explanation}
        </div>
      )}
      {explanation && isExpert && (
        <div style={{ fontSize: 11, color: 'var(--text-faint)', lineHeight: 1.4 }}>
          {explanation}
        </div>
      )}
    </div>
  )
}

export default function FundamentalsPanel({ fundamentals }) {
  const { isExpert } = useMode()
  if (!fundamentals) return null

  const { pe, eps, revenue, debtEquity, profitMargin, dcf, roe } = fundamentals

  return (
    <div>
      {pe && (
        <MetricRow
          label="P/E Ratio"
          value={pe.value != null ? `${pe.value}x` : '—'}
          verdict={pe.verdict}
          explanation={isExpert ? pe.explanation : (pe.value && pe.industryAvg ? BEGINNER_TRANSLATIONS.pe(pe.value, pe.industryAvg) : pe.explanation)}
          isExpert={isExpert}
          tooltipKey="pe_ratio"
        />
      )}
      {eps && (
        <MetricRow
          label="EPS Growth"
          value={eps.growth}
          verdict={eps.trend}
          explanation={eps.explanation}
          isExpert={isExpert}
          tooltipKey="eps"
        />
      )}
      {revenue && (
        <MetricRow
          label="Revenue Growth"
          value={revenue.growth}
          explanation={revenue.explanation}
          isExpert={isExpert}
        />
      )}
      {profitMargin && (
        <MetricRow
          label="Profit Margin"
          value={profitMargin.value}
          explanation={profitMargin.explanation}
          isExpert={isExpert}
          tooltipKey="profit_margin"
        />
      )}
      {roe && (
        <MetricRow
          label="Return on Equity"
          value={roe.value}
          explanation={roe.explanation}
          isExpert={isExpert}
          tooltipKey="roe"
        />
      )}
      {debtEquity && (
        <MetricRow
          label="Debt/Equity Ratio"
          value={debtEquity.value != null ? `${debtEquity.value}x` : '—'}
          riskFlag={debtEquity.riskFlag}
          explanation={debtEquity.explanation}
          isExpert={isExpert}
          tooltipKey="debt_equity"
        />
      )}
      {dcf && (
        <div style={{
          marginTop: 16,
          padding: 14,
          background: 'var(--accent-dim)',
          border: '1px solid var(--accent)',
          borderRadius: 'var(--radius)',
        }}>
          <div style={{ fontSize: 11, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>
            <Tooltip term="dcf">DCF Valuation</Tooltip>
          </div>
          <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontSize: 10, color: 'var(--text-dim)' }}>Intrinsic Value</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--accent)' }}>{dcf.intrinsicValue}</div>
            </div>
            <div>
              <div style={{ fontSize: 10, color: 'var(--text-dim)' }}>Current Price</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text)' }}>{dcf.currentPrice}</div>
            </div>
          </div>
          <div style={{ marginTop: 8, fontSize: 13, fontWeight: 600, color: 'var(--accent)' }}>{dcf.verdict}</div>
          {dcf.explanation && (
            <div style={{ fontSize: 12, color: 'var(--text-dim)', marginTop: 6 }}>
              {isExpert ? dcf.explanation : BEGINNER_TRANSLATIONS.dcf_undervalued(dcf.verdict)}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
