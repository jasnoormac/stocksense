export default function ErrorCard({ error, onRetry }) {
  return (
    <div style={{
      background: 'var(--red-dim)',
      border: '1px solid var(--red)',
      borderRadius: 'var(--radius)',
      padding: 20,
      maxWidth: 480,
      margin: '24px auto',
    }}>
      <div style={{ color: 'var(--red)', fontWeight: 600, marginBottom: 8 }}>
        ⚠ Something went wrong
      </div>
      <div style={{ color: 'var(--text)', fontSize: 13, marginBottom: 16 }}>
        {error || 'An unexpected error occurred. Please try again.'}
      </div>
      {error?.includes('401') && (
        <div style={{ fontSize: 12, color: 'var(--text-dim)', marginBottom: 12 }}>
          💡 Check your API key — it may be invalid or expired. Visit console.anthropic.com to verify.
        </div>
      )}
      {onRetry && (
        <button className="btn btn-danger btn-sm" onClick={onRetry}>
          ↻ Try Again
        </button>
      )}
    </div>
  )
}
