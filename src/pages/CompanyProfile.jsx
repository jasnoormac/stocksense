import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAnalysis } from '../hooks/useAnalysis'
import { useHistory } from '../hooks/useHistory'
import { usePortfolio } from '../hooks/usePortfolio'
import { STOCKS } from '../constants/stocks'
import { useMode } from '../context/ModeContext'
import { verdictColor, scoreColor } from '../utils/formatters'
import LoadingTerminal from '../components/shared/LoadingTerminal'
import LoadingFriendly from '../components/shared/LoadingFriendly'
import ErrorCard from '../components/shared/ErrorCard'
import SentimentPanel from '../components/research/SentimentPanel'
import FundamentalsPanel from '../components/research/FundamentalsPanel'
import TechnicalsPanel from '../components/research/TechnicalsPanel'
import PriceTargets from '../components/research/PriceTargets'
import ScoreBreakdown from '../components/research/ScoreBreakdown'
import CompanyDNA from '../components/research/CompanyDNA'
import SafetyScore from '../components/research/SafetyScore'
import InvestabilityCard from '../components/research/InvestabilityCard'
import LearnPanel from '../components/learn/LearnPanel'
import LessonCard from '../components/learn/LessonCard'
import Quiz from '../components/game/Quiz'
import Disclaimer from '../components/shared/Disclaimer'
import Tooltip from '../components/learn/Tooltip'

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'story', label: 'Origin Story' },
  { id: 'analysis', label: 'Analysis' },
  { id: 'safety', label: 'Safety Score' },
  { id: 'targets', label: 'Price Targets' },
  { id: 'macro', label: 'Macro Impact' },
  { id: 'learn', label: 'Learn' },
  { id: 'quiz', label: 'Quiz' },
]

const ANALYSIS_TABS = ['Sentiment', 'Fundamentals', 'Technicals']

export default function CompanyProfile() {
  const { symbol } = useParams()
  const navigate = useNavigate()
  const { isExpert } = useMode()
  const { loading, loadingStep, error, analyzeStock, generateQuiz } = useAnalysis()
  const { getAnalysis } = useHistory()
  const { buy, portfolio } = usePortfolio()

  const [tab, setTab] = useState('overview')
  const [analysisTab, setAnalysisTab] = useState('Sentiment')
  const [result, setResult] = useState(null)
  const [quizData, setQuizData] = useState(null)
  const [quizLoading, setQuizLoading] = useState(false)
  const [buyShares, setBuyShares] = useState(1)
  const [buyFeedback, setBuyFeedback] = useState('')

  const stock = STOCKS.find(s => s.symbol === symbol)
  const companyName = stock?.name || symbol
  const isCustom = !stock

  useEffect(() => {
    const cached = getAnalysis(symbol)
    if (cached) {
      setResult(cached)
    } else {
      runAnalysis()
    }
  }, [symbol])

  const runAnalysis = async () => {
    try {
      const data = await analyzeStock(symbol, companyName, isCustom)
      setResult(data)
    } catch {}
  }

  const loadQuiz = async () => {
    if (!result?.analysis || quizData) return
    setQuizLoading(true)
    try {
      const data = await generateQuiz(symbol, result.analysis)
      setQuizData(data)
    } catch {}
    setQuizLoading(false)
  }

  useEffect(() => {
    if (tab === 'quiz') loadQuiz()
  }, [tab])

  const handleBuy = () => {
    const price = parseFloat(result?.analysis?.currentPrice?.replace(/[^0-9.]/g, '')) || 100
    try {
      buy(symbol, parseInt(buyShares), price, stock?.sector)
      setBuyFeedback(`✅ Bought ${buyShares} shares of ${symbol} at ~${result?.analysis?.currentPrice}`)
      setTimeout(() => setBuyFeedback(''), 3000)
    } catch (e) {
      setBuyFeedback(`❌ ${e.message}`)
    }
  }

  const analysis = result?.analysis
  const dna = result?.dna
  const verdict = analysis?.recommendation?.verdict
  const score = analysis?.recommendation?.finalScore
  const vColor = verdictColor(verdict)
  const sColor = scoreColor(score)

  return (
    <div>
      {/* Back button */}
      <button className="btn btn-ghost btn-sm" onClick={() => navigate('/research')} style={{ marginBottom: 16 }}>
        ← Back to Research
      </button>

      {/* Hero section */}
      <div style={{
        display: 'flex',
        gap: 20,
        alignItems: 'flex-start',
        marginBottom: 24,
        padding: 20,
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        flexWrap: 'wrap',
      }}>
        <div style={{ flex: 1, minWidth: 200 }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 8, flexWrap: 'wrap' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: isExpert ? 42 : 32, color: 'var(--accent)', letterSpacing: isExpert ? 2 : 0 }}>
              {symbol}
            </span>
            {stock?.sector && <span className="pill pill-dim">{stock.sector}</span>}
            {isCustom && <span className="pill pill-yellow">Custom Search</span>}
          </div>
          <div style={{ fontSize: 16, color: 'var(--text)', fontWeight: 600, marginBottom: 6 }}>{companyName}</div>
          {stock?.description && (
            <div style={{ fontSize: 13, color: 'var(--text-dim)' }}>{stock.description}</div>
          )}
          {!isExpert && dna?.beginner_explainer && (
            <div style={{ fontSize: 13, color: 'var(--text)', marginTop: 8, padding: '8px 12px', background: 'var(--blue-dim)', borderRadius: 'var(--radius)', lineHeight: 1.5 }}>
              💡 {dna.beginner_explainer}
            </div>
          )}
        </div>

        {analysis && (
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'flex-start' }}>
            {/* Price */}
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 10, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1 }}>Price</div>
              <div style={{ fontSize: 28, fontFamily: 'var(--font-display)', color: 'var(--text)' }}>{analysis.currentPrice}</div>
              {analysis.priceChange && (
                <div style={{ fontSize: 13, color: analysis.priceChange.startsWith('+') ? 'var(--accent)' : 'var(--red)' }}>
                  {analysis.priceChange}
                </div>
              )}
            </div>

            {/* Score */}
            {score != null && (
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 10, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1 }}>Score</div>
                <div style={{ fontSize: 28, fontFamily: 'var(--font-display)', color: sColor }}>{score}</div>
                <div style={{ fontSize: 13, color: vColor, fontWeight: 600 }}>{verdict}</div>
              </div>
            )}

            {/* Safety */}
            {analysis.safetyScore?.score != null && (
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 10, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1 }}>
                  <Tooltip term="safety_score">Safety</Tooltip>
                </div>
                <div style={{ fontSize: 28, fontFamily: 'var(--font-display)', color: scoreColor(analysis.safetyScore.score) }}>
                  {analysis.safetyScore.score}
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-dim)' }}>{analysis.safetyScore.label}</div>
              </div>
            )}

            {/* Quick buy */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ fontSize: 10, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1 }}>Quick Buy</div>
              <div style={{ display: 'flex', gap: 6 }}>
                <input
                  className="input"
                  type="number"
                  value={buyShares}
                  min="1"
                  onChange={e => setBuyShares(e.target.value)}
                  style={{ width: 60, padding: '6px 8px', fontSize: 13 }}
                />
                <button className="btn btn-primary btn-sm" onClick={handleBuy}>Buy</button>
              </div>
              {buyFeedback && <div style={{ fontSize: 11, color: buyFeedback.startsWith('✅') ? 'var(--accent)' : 'var(--red)' }}>{buyFeedback}</div>}
            </div>
          </div>
        )}
      </div>

      {/* Loading */}
      {loading && (
        <div style={{ marginTop: 20 }}>
          {isExpert ? <LoadingTerminal step={loadingStep} /> : <LoadingFriendly step={loadingStep} />}
        </div>
      )}

      {error && !loading && (
        <ErrorCard error={error} onRetry={runAnalysis} />
      )}

      {result && !loading && (
        <>
          {/* Tabs */}
          <div className="tab-bar">
            {TABS.map(t => (
              <button key={t.id} className={`tab ${tab === t.id ? 'active' : ''}`} onClick={() => setTab(t.id)}>
                {t.label}
              </button>
            ))}
          </div>

          {/* Refresh button */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
            <button className="btn btn-ghost btn-sm" onClick={runAnalysis}>
              ↻ Refresh Analysis
            </button>
          </div>

          {/* Tab content */}
          <div className="animate-fade-in">
            {tab === 'overview' && analysis && (
              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: 20, alignItems: 'start' }}>
                <ScoreBreakdown recommendation={analysis.recommendation} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <LearnPanel analysis={analysis} symbol={symbol} />
                  {analysis.comparables?.length > 0 && (
                    <div className="card" style={{ padding: 14 }}>
                      <div style={{ fontSize: 11, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Compare With</div>
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        {analysis.comparables.map(t => (
                          <button key={t} className="pill pill-dim" style={{ cursor: 'pointer' }} onClick={() => navigate(`/research/${t}`)}>
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {tab === 'story' && (
              <CompanyDNA dna={dna} symbol={symbol} />
            )}

            {tab === 'analysis' && analysis && (
              <div>
                <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
                  {ANALYSIS_TABS.map(t => (
                    <button
                      key={t}
                      className={`btn btn-sm ${analysisTab === t ? 'btn-primary' : 'btn-outline'}`}
                      onClick={() => setAnalysisTab(t)}
                    >{t}</button>
                  ))}
                </div>
                {analysisTab === 'Sentiment' && <SentimentPanel sentiment={analysis.sentiment} />}
                {analysisTab === 'Fundamentals' && <FundamentalsPanel fundamentals={analysis.fundamentals} />}
                {analysisTab === 'Technicals' && <TechnicalsPanel technicals={analysis.technicals} />}
              </div>
            )}

            {tab === 'safety' && analysis?.safetyScore && (
              <SafetyScore safetyScore={analysis.safetyScore} />
            )}

            {tab === 'targets' && analysis?.priceTargets && (
              <PriceTargets priceTargets={analysis.priceTargets} currentPrice={analysis.currentPrice} />
            )}

            {tab === 'macro' && analysis?.macroSensitivity && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ fontSize: 14, color: 'var(--text-dim)', lineHeight: 1.6, marginBottom: 8 }}>
                  How macroeconomic factors affect {companyName}:
                </div>
                {Object.entries(analysis.macroSensitivity).map(([key, value]) => (
                  <div key={key} className="card" style={{ padding: 16 }}>
                    <div style={{ fontSize: 11, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </div>
                    <div style={{ fontSize: 14, color: 'var(--text)' }}>{value}</div>
                  </div>
                ))}
                <InvestabilityCard symbol={symbol} name={companyName} />
              </div>
            )}

            {tab === 'learn' && analysis && (
              <div>
                <LessonCard learning={analysis.learning} symbol={symbol} />
                {analysis.bullThesis && (
                  <div style={{ marginTop: 16 }}>
                    <div style={{ fontSize: 11, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 8 }}>🐂 Bull Thesis</div>
                    <div style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.7, padding: 16, background: 'var(--accent-dim)', border: '1px solid var(--accent)', borderRadius: 'var(--radius)' }}>
                      {analysis.bullThesis}
                    </div>
                  </div>
                )}
                {analysis.bearThesis && (
                  <div style={{ marginTop: 16 }}>
                    <div style={{ fontSize: 11, color: 'var(--red)', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 8 }}>🐻 Bear Thesis</div>
                    <div style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.7, padding: 16, background: 'var(--red-dim)', border: '1px solid var(--red)', borderRadius: 'var(--radius)' }}>
                      {analysis.bearThesis}
                    </div>
                  </div>
                )}
              </div>
            )}

            {tab === 'quiz' && (
              <div>
                {quizLoading && (isExpert ? <LoadingTerminal /> : <LoadingFriendly />)}
                {quizData?.questions?.length > 0 && (
                  <Quiz questions={quizData.questions} />
                )}
                {!quizLoading && !quizData && (
                  <div style={{ textAlign: 'center', padding: 40 }}>
                    <div style={{ fontSize: 48, marginBottom: 12 }}>🧠</div>
                    <div style={{ color: 'var(--text-dim)', marginBottom: 16 }}>
                      Generate a quiz based on this analysis to test your understanding.
                    </div>
                    <button className="btn btn-primary" onClick={loadQuiz}>
                      Generate Quiz
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          <Disclaimer />
        </>
      )}
    </div>
  )
}
