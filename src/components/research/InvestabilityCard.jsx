export default function InvestabilityCard({ symbol, name }) {
  return (
    <div style={{
      background: 'var(--yellow-dim)',
      border: '1px solid var(--yellow)',
      borderRadius: 'var(--radius)',
      padding: 20,
      maxWidth: 600,
    }}>
      <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--yellow)', marginBottom: 8 }}>
        🔒 Private / Pre-IPO Company
      </div>
      <div style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.6, marginBottom: 12 }}>
        <strong>{name || symbol}</strong> appears to be a private company or has not yet listed on public stock exchanges.
        You cannot directly buy shares in most cases.
      </div>
      <div style={{ fontSize: 12, color: 'var(--text-dim)', lineHeight: 1.6 }}>
        <strong style={{ color: 'var(--text)' }}>How to get indirect exposure:</strong>
        <ul style={{ marginTop: 8, paddingLeft: 16 }}>
          <li>Invest in publicly-listed companies that have partnerships or investments in this company</li>
          <li>Look for ETFs that hold stakes in private companies (e.g., ARK Innovation ETF)</li>
          <li>Wait for an IPO — many private companies eventually list publicly</li>
          <li>Check if angel investing platforms or equity crowdfunding allow retail access</li>
        </ul>
      </div>
    </div>
  )
}
