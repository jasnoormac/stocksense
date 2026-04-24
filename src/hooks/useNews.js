import { useState } from 'react'
import { parseJSON } from '../utils/parseResponse'
import { checkAndAwardBadges } from '../constants/badges'

const API_URL = 'https://api.anthropic.com/v1/messages'
const MODEL = 'claude-sonnet-4-6'
const CACHE_TTL = 30 * 60 * 1000

const NEWS_PROMPT = `Search the web for the latest financial market news from today and recent days.
Return ONLY a JSON object (no markdown, no code blocks):
{
  "breakingNews": [
    {
      "headline": "...",
      "summary": "2 sentence plain English summary",
      "analystTake": "1 sentence expert interpretation",
      "impact": "Positive",
      "affectedSectors": ["Technology"],
      "affectedStocks": ["AAPL"],
      "category": "Earnings",
      "importance": "High",
      "timeAgo": "2 hours ago"
    }
  ],
  "marketPulse": {
    "sentiment": "Bullish",
    "topMover": "NVDA +4.2%",
    "biggestDrop": "INTC -2.1%",
    "keyTheme": "one sentence about today's dominant market theme"
  },
  "macroFactors": {
    "fedStance": "...",
    "inflationTrend": "...",
    "gdpOutlook": "...",
    "keyRisk": "..."
  },
  "newCompanies": [
    {
      "name": "...",
      "what": "plain English what they do",
      "why_it_matters": "market impact explanation",
      "fundingStage": "Series A",
      "sector": "..."
    }
  ],
  "collaborations": [
    {
      "companies": ["Company A", "Company B"],
      "deal": "what the collaboration is",
      "marketImpact": "how this affects the market",
      "affectedStocks": ["TICKER"]
    }
  ]
}`

async function callClaude(prompt, apiKey) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 4000,
      messages: [{ role: 'user', content: prompt }],
    }),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error?.message || `API error ${res.status}`)
  }

  const data = await res.json()
  const textBlock = data.content?.find(b => b.type === 'text')
  if (!textBlock?.text) throw new Error('No text response')
  return parseJSON(textBlock.text)
}

function getCachedNews() {
  try {
    const raw = localStorage.getItem('stocksense_news_cache')
    if (!raw) return null
    const { data, timestamp } = JSON.parse(raw)
    if (Date.now() - timestamp > CACHE_TTL) return null
    return data
  } catch {
    return null
  }
}

function setCachedNews(data) {
  localStorage.setItem('stocksense_news_cache', JSON.stringify({ data, timestamp: Date.now() }))
}

export function useNews() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [news, setNews] = useState(null)
  const [lastFetch, setLastFetch] = useState(null)

  const fetchNews = async (force = false) => {
    if (!force) {
      const cached = getCachedNews()
      if (cached) {
        setNews(cached)
        const raw = JSON.parse(localStorage.getItem('stocksense_news_cache') || '{}')
        setLastFetch(raw.timestamp)
        checkAndAwardBadges('news_read')
        return cached
      }
    }

    setLoading(true)
    setError(null)
    const apiKey = localStorage.getItem('stocksense_api_key')
    if (!apiKey) {
      setError('No API key configured')
      setLoading(false)
      return null
    }

    try {
      const data = await callClaude(NEWS_PROMPT, apiKey)
      setCachedNews(data)
      setNews(data)
      setLastFetch(Date.now())
      checkAndAwardBadges('news_read')
      return data
    } catch (e) {
      setError(e.message)
      return null
    } finally {
      setLoading(false)
    }
  }

  return { loading, error, news, lastFetch, fetchNews }
}
