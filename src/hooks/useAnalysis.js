import { useState } from 'react'
import { parseJSON } from '../utils/parseResponse'
import { checkAndAwardBadges } from '../constants/badges'

const API_URL = 'https://api.anthropic.com/v1/messages'
const MODEL = 'claude-sonnet-4-6'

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
  if (!textBlock?.text) throw new Error('No text response from Claude')
  return parseJSON(textBlock.text)
}

const DNA_PROMPT = (name, symbol) => `Search the web for the complete history and background of ${name} (${symbol}).
Return ONLY a JSON object (no markdown, no code blocks):
{
  "founded": "year and by whom",
  "founders": ["name1", "name2"],
  "origin_story": "2-3 sentence plain English origin story",
  "headquarters": "city, country",
  "timeline": [
    { "year": 1976, "event": "Founded in a garage by..." }
  ],
  "keyMilestones": ["milestone1", "milestone2", "milestone3"],
  "crises_survived": ["crisis1", "crisis2"],
  "ceo": "current CEO name",
  "employees": "approximate number",
  "revenue_latest": "latest annual revenue in dollars",
  "business_model": "plain English explanation of how they make money",
  "competitive_moat": "what makes them hard to compete against",
  "beginner_explainer": "explain this company to a 10 year old in 2 sentences"
}`

const ANALYSIS_PROMPT = (name, symbol) => `Search the web for the latest financial data, analyst reports, and news for ${symbol} (${name}).
Return ONLY a JSON object (no markdown, no code blocks):
{
  "symbol": "${symbol}",
  "name": "${name}",
  "currentPrice": "approximate current price as string e.g. $189.50",
  "priceChange": "+2.3% today",
  "sentiment": {
    "score": 0.65,
    "label": "Bullish",
    "headline": "one punchy market headline",
    "keyEvents": ["event1", "event2", "event3"],
    "recentNews": [
      { "headline": "...", "sentiment": "Positive", "impact": "High" }
    ]
  },
  "fundamentals": {
    "pe": { "value": 28.4, "industryAvg": 22.1, "verdict": "Slightly overvalued vs peers", "explanation": "plain English what P/E means here" },
    "eps": { "growth": "+14%", "trend": "Accelerating", "explanation": "..." },
    "revenue": { "growth": "+8% YoY", "explanation": "..." },
    "debtEquity": { "value": 1.2, "riskFlag": false, "explanation": "..." },
    "profitMargin": { "value": "24%", "explanation": "..." },
    "dcf": { "intrinsicValue": "$198", "currentPrice": "$178", "verdict": "12% undervalued", "explanation": "..." },
    "roe": { "value": "31%", "explanation": "..." }
  },
  "technicals": {
    "rsi": { "value": 58, "signal": "Neutral", "explanation": "..." },
    "movingAverage": { "signal": "Golden Cross", "explanation": "..." },
    "trend": "Uptrend",
    "support": "$165",
    "resistance": "$195",
    "explanation": "plain English technical summary"
  },
  "priceTargets": {
    "oneMonth": { "target": "$185", "change": "+3.9%" },
    "oneYear": { "target": "$220", "change": "+23.6%" },
    "bullCase": "$260",
    "bearCase": "$140",
    "analystConsensus": "Buy"
  },
  "recommendation": {
    "verdict": "Buy",
    "finalScore": 72,
    "sentimentScore": 65,
    "fundamentalScore": 78,
    "technicalScore": 70,
    "confidence": 80,
    "reasoning": "2-3 sentence explanation of the verdict"
  },
  "safetyScore": {
    "score": 74,
    "label": "Moderately Safe",
    "historicalResilience": "High",
    "pastCrises": ["survived 2008 crash", "recovered from 2020 COVID drop"],
    "redFlags": [],
    "greenFlags": ["strong cash position", "consistent dividend history"],
    "verdict": "2 sentence plain English safety verdict for a beginner"
  },
  "macroSensitivity": {
    "interestRates": "Moderately sensitive — rising rates increase borrowing costs",
    "inflation": "Low sensitivity — passes costs to consumers",
    "gdp": "High sensitivity — consumer spending drives revenue",
    "geopolitical": "Medium — global supply chain exposure"
  },
  "learning": {
    "keyLesson": "The single most important thing to learn from this stock analysis",
    "beginnerSummary": "3 sentence plain English verdict for someone who knows nothing about finance",
    "mostImportantMetric": "P/E ratio",
    "whyItMatters": "Why that metric matters for this specific stock"
  },
  "bullThesis": "2 sentence bull case",
  "bearThesis": "2 sentence bear case",
  "comparables": ["MSFT", "GOOGL"],
  "sectorOutlook": "positive/negative/neutral with brief reason"
}`

export function useAnalysis() {
  const [loading, setLoading] = useState(false)
  const [loadingStep, setLoadingStep] = useState('')
  const [error, setError] = useState(null)

  const analyzeStock = async (symbol, name, isCustom = false) => {
    setLoading(true)
    setError(null)
    const apiKey = localStorage.getItem('stocksense_api_key')
    if (!apiKey) throw new Error('No API key set. Please go to settings.')

    try {
      setLoadingStep('Fetching company history...')
      const dna = await callClaude(DNA_PROMPT(name, symbol), apiKey)

      setLoadingStep('Running financial analysis...')
      const analysis = await callClaude(ANALYSIS_PROMPT(name, symbol), apiKey)

      const result = { symbol, name, dna, analysis, timestamp: Date.now(), isCustom }

      const history = JSON.parse(localStorage.getItem('stocksense_history') || '[]')
      const filtered = history.filter(h => h.symbol !== symbol)
      localStorage.setItem('stocksense_history', JSON.stringify([result, ...filtered].slice(0, 20)))

      checkAndAwardBadges('analysis', {
        isCustom,
        score: analysis.recommendation?.finalScore,
        dcfVerdict: analysis.fundamentals?.dcf?.verdict,
      })

      return result
    } catch (e) {
      setError(e.message)
      throw e
    } finally {
      setLoading(false)
      setLoadingStep('')
    }
  }

  const generateQuiz = async (symbol, analysis) => {
    const apiKey = localStorage.getItem('stocksense_api_key')
    const { pe, rsi, dcf, roe } = {
      pe: analysis.fundamentals?.pe?.value,
      rsi: analysis.technicals?.rsi?.value,
      dcf: analysis.fundamentals?.dcf?.verdict,
      roe: analysis.fundamentals?.roe?.value,
    }
    const prompt = `Based on this stock analysis for ${symbol}, generate 3 multiple choice questions that test understanding of the financial concepts shown.
Key data: P/E ${pe}, RSI ${rsi}, DCF: ${dcf}, ROE: ${roe}, Verdict: ${analysis.recommendation?.verdict}, Score: ${analysis.recommendation?.finalScore}.
Make questions progressively harder. Focus on what the numbers MEAN, not just their values.
Return ONLY JSON:
{
  "questions": [
    {
      "question": "...",
      "options": ["A", "B", "C", "D"],
      "correct": 1,
      "explanation": "Clear explanation of why this is correct"
    }
  ]
}`
    return callClaude(prompt, apiKey)
  }

  const getPortfolioAdvice = async (holdings) => {
    const apiKey = localStorage.getItem('stocksense_api_key')
    const summary = holdings.map(h => `${h.symbol} (${h.sector || 'Unknown'}): ${h.shares} shares at avg $${h.avgBuyPrice?.toFixed(2)}`).join(', ')
    const prompt = `Analyze this investment portfolio and provide rebalancing advice: ${summary || 'Empty portfolio'}.
Return ONLY JSON:
{
  "overallHealth": "Good",
  "diversificationScore": 75,
  "riskLevel": "Moderate",
  "suggestions": [
    { "action": "Buy", "symbol": "JNJ", "reason": "Adds healthcare exposure for defensive balance" }
  ],
  "sectorConcentration": { "Technology": 60, "Finance": 20 },
  "verdict": "2-3 sentence overall portfolio assessment"
}`
    return callClaude(prompt, apiKey)
  }

  const testConnection = async (apiKey) => {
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
        max_tokens: 50,
        messages: [{ role: 'user', content: 'Reply with exactly: {"status":"ok"}' }],
      }),
    })
    if (!res.ok) {
      const err = await res.json().catch(() => ({}))
      throw new Error(err.error?.message || `Error ${res.status}`)
    }
    return true
  }

  return { loading, loadingStep, error, analyzeStock, generateQuiz, getPortfolioAdvice, testConnection }
}
