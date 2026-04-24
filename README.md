# StockSense — AI-Powered Financial Research & Learning Platform

> Learn Finance. Research Stocks. Think Like an Analyst.

StockSense is a full-featured financial intelligence platform built with React + Claude AI. It brings institutional-grade stock research, real-time market news, financial education, and gamified learning into one sleek app — with both Expert and Beginner modes.

---

## Four Pillars

| Pillar | What It Does |
|--------|-------------|
| **News** | Claude fetches and analyzes breaking market news with sentiment, macro factors, and plain-English summaries |
| **Research** | Deep AI analysis of 40+ stocks: P/E, DCF, RSI, safety scores, price targets, company DNA, and quizzes |
| **Learn** | Concept library, micro vs macro explainer, tooltips on every financial term, and a 30-term glossary |
| **Game** | Virtual $100k portfolio, weekly challenges, prediction game, badge system, and a leaderboard |

---

## Features

- **Dual Mode UI** — Expert (dark terminal aesthetic) and Beginner (light, friendly) toggled instantly
- **AI Stock Analysis** — Two-step analysis: Company DNA + Financial deep-dive via Claude with web search
- **40 Pre-loaded Stocks** — Tech, EV, Finance, Healthcare, Energy, Indian ADRs, AI/Data, and more
- **Custom Stock Search** — Analyze any ticker not in the default list
- **Virtual Portfolio** — Buy/sell with $100k virtual cash, track returns, get AI rebalancing advice
- **Prediction Game** — Make directional predictions, resolve after 7 days, track accuracy
- **Weekly Challenges** — Fresh challenge every week seeded by ISO week number
- **Badge System** — 22 badges awarded for analysis, quiz performance, portfolio milestones, and more
- **Leaderboard** — Rank against mock rivals across quiz score, predictions, badges, and portfolio value
- **News Terminal** — Filtered by category (Earnings, Macro, IPO, etc.) and impact; 30-min cache
- **Tooltip System** — Hover any financial term for an instant definition + analogy (beginner mode)
- **No Backend** — Everything runs in the browser; localStorage for all persistence

---

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 18 + Vite 8 | Core framework |
| Tailwind CSS v4 | Utility styles via `@tailwindcss/vite` |
| React Router v6 | Client-side routing |
| Recharts | Charts (bar, line, pie, radial) |
| Claude API (Sonnet) | AI analysis + web search tool |
| localStorage | All data persistence |

---

## Setup

### 1. Clone and install

```bash
git clone https://github.com/yourusername/stocksense.git
cd stocksense
npm install
```

### 2. Get a Claude API key

Sign up at [console.anthropic.com](https://console.anthropic.com) and create an API key.

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) — the onboarding flow will prompt you to paste your API key. It's stored only in your browser's localStorage.

### 4. Build for production

```bash
npm run build
```

---

## Deploy to Vercel

```bash
npm install -g vercel
vercel
```

No environment variables needed — the API key is entered by each user in the onboarding flow.

---

## Project Structure

```
src/
├── components/
│   ├── game/         # Quiz, WeeklyChallenge, PredictionGame
│   ├── layout/       # Header, Sidebar, Layout
│   ├── learn/        # ConceptLibrary, Tooltip, MicroMacroExplainer
│   ├── news/         # NewsCard, MarketPulse, MacroDashboard
│   ├── research/     # StockGrid, SentimentPanel, FundamentalsPanel, etc.
│   └── shared/       # LoadingTerminal, LoadingFriendly, ErrorCard, ScoreBar
├── constants/
│   ├── badges.js     # 22 badge definitions + award logic
│   ├── challenges.js # 12 weekly challenge templates
│   ├── lessons.js    # 6 concept categories with formulas and examples
│   ├── stocks.js     # 40 pre-loaded stocks across 12 sectors
│   └── tooltips.js   # 20+ financial term definitions
├── context/
│   └── ModeContext.jsx  # Expert/Beginner theme provider
├── hooks/
│   ├── useAnalysis.js   # Claude API calls for stock analysis
│   ├── useGame.js       # Quiz scoring and predictions
│   ├── useHistory.js    # Cached analysis history
│   ├── useNews.js       # News fetching with 30-min cache
│   └── usePortfolio.js  # Portfolio state and calculations
├── pages/
│   ├── CompanyProfile.jsx  # 8-tab stock analysis page
│   ├── Dashboard.jsx       # Home with market overview
│   ├── Game.jsx            # Badges, challenges, predictions
│   ├── Learn.jsx           # Concept library + glossary
│   ├── Leaderboard.jsx     # Rankings and scores
│   ├── News.jsx            # Filtered news feed
│   ├── Onboarding.jsx      # 3-step setup flow
│   ├── Portfolio.jsx       # Virtual portfolio management
│   └── Research.jsx        # Stock grid + search
└── utils/
    ├── formatters.js   # Currency, percent, color helpers
    ├── gameEngine.js   # Portfolio buy/sell logic
    ├── parseResponse.js # JSON extraction from Claude responses
    └── scoring.js      # Weighted score calculations
```

---

## How the AI Works

StockSense makes direct browser-to-API calls to Anthropic using the `anthropic-dangerous-direct-browser-access: "true"` header. Each stock analysis runs two sequential prompts:

1. **DNA Prompt** — Fetches company origin, history, founders, business model, and moat
2. **Analysis Prompt** — Fetches live financial metrics: P/E, EPS, DCF, RSI, moving averages, sentiment, safety score, price targets

Both prompts use the `web_search_20250305` tool so Claude retrieves current data rather than relying on training knowledge.

News fetching uses a single prompt requesting structured JSON with breaking news, market pulse, and macro factors. Results are cached in localStorage for 30 minutes.

---

## Disclaimer

StockSense is for **educational purposes only**. Nothing here is financial advice. All portfolio data is virtual. Always do your own research before making investment decisions.

---

## License

MIT
