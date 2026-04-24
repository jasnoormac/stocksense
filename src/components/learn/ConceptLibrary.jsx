import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CONCEPT_CATEGORIES } from '../../constants/lessons'
import { useMode } from '../../context/ModeContext'

export default function ConceptLibrary() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [expandedConcepts, setExpandedConcepts] = useState(new Set())
  const navigate = useNavigate()
  const { isExpert } = useMode()

  const categories = CONCEPT_CATEGORIES
  const allConcepts = categories.flatMap(c => c.concepts.map(p => ({ ...p, categoryId: c.id, categoryName: c.name })))

  const filtered = allConcepts.filter(concept => {
    const matchSearch = !search ||
      concept.name.toLowerCase().includes(search.toLowerCase()) ||
      concept.definition.toLowerCase().includes(search.toLowerCase())
    const matchCat = activeCategory === 'all' || concept.categoryId === activeCategory
    return matchSearch && matchCat
  })

  return (
    <div>
      {/* Search + category filter */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
        <input
          className="input"
          style={{ maxWidth: 320 }}
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search concepts..."
        />
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <button
            className={`btn btn-sm ${activeCategory === 'all' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setActiveCategory('all')}
          >All</button>
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`btn btn-sm ${activeCategory === cat.id ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Concept cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 12, alignItems: 'start' }}>
        {filtered.map(concept => {
          const isExpanded = expandedConcepts.has(concept.id)
          return (
            <div
              key={concept.id}
              className="card card-hover"
              style={{ padding: 16, cursor: 'pointer' }}
              onClick={() => setExpandedConcepts(prev => {
                const next = new Set(prev)
                isExpanded ? next.delete(concept.id) : next.add(concept.id)
                return next
              })}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                <div>
                  <span className="pill pill-dim" style={{ fontSize: 10, marginBottom: 6 }}>{concept.categoryName}</span>
                  <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)', marginTop: 4 }}>{concept.name}</div>
                </div>
                <span style={{ color: 'var(--text-dim)', fontSize: 12 }}>{isExpanded ? '▲' : '▼'}</span>
              </div>

              <div style={{ fontSize: 12, color: 'var(--text-dim)', fontStyle: 'italic', marginBottom: 8 }}>{concept.tagline}</div>

              {isExpanded && (
                <div style={{ marginTop: 12, borderTop: '1px solid var(--border)', paddingTop: 12 }}>
                  <div style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.6, marginBottom: 10 }}>{concept.definition}</div>

                  {concept.formula && (
                    <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 11, color: 'var(--accent)', background: 'var(--accent-dim)', padding: '6px 10px', borderRadius: 'var(--radius)', marginBottom: 10 }}>
                      {concept.formula}
                    </div>
                  )}

                  <div style={{ fontSize: 12, color: 'var(--text-dim)', marginBottom: 10, lineHeight: 1.5 }}>
                    <strong style={{ color: 'var(--text)' }}>Range: </strong>{concept.good_range}
                  </div>

                  {concept.real_example && (
                    <div style={{ fontSize: 12, color: 'var(--text)', padding: '8px 12px', background: 'var(--surface)', borderRadius: 'var(--radius)', borderLeft: '2px solid var(--accent)', lineHeight: 1.5, marginBottom: 10 }}>
                      📌 {concept.real_example}
                    </div>
                  )}

                  {!isExpert && concept.beginner_tip && (
                    <div style={{ fontSize: 12, color: 'var(--blue)', padding: '8px 12px', background: 'var(--blue-dim)', borderRadius: 'var(--radius)', lineHeight: 1.5, marginBottom: 10 }}>
                      💡 {concept.beginner_tip}
                    </div>
                  )}

                  {concept.see_in_action && (
                    <button
                      className="btn btn-outline btn-sm"
                      onClick={e => { e.stopPropagation(); navigate(`/research/${concept.see_in_action}`) }}
                    >
                      See in {concept.see_in_action} →
                    </button>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', color: 'var(--text-dim)', padding: 40 }}>
          No concepts match "{search}". Try a different term.
        </div>
      )}
    </div>
  )
}
