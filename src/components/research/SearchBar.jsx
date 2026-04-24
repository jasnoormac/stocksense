import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function SearchBar() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = () => {
    const q = query.trim().toUpperCase()
    if (!q) return
    navigate(`/research/${q}`)
  }

  return (
    <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
      <input
        className="input"
        value={query}
        onChange={e => setQuery(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && handleSearch()}
        placeholder="Search any stock (e.g. AAPL, Tesla, RELIANCE, OpenAI...)"
        style={{ maxWidth: 480 }}
      />
      <button className="btn btn-primary" onClick={handleSearch}>
        🔍 Analyze
      </button>
    </div>
  )
}
