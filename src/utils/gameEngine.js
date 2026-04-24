export function initPortfolio() {
  return { cash: 100000, holdings: {}, history: [] }
}

export function getPortfolio() {
  try {
    const p = localStorage.getItem('stocksense_portfolio')
    if (!p) return initPortfolio()
    return JSON.parse(p)
  } catch {
    return initPortfolio()
  }
}

export function savePortfolio(portfolio) {
  localStorage.setItem('stocksense_portfolio', JSON.stringify(portfolio))
}

export function buyStock(symbol, shares, price, sector = '') {
  const portfolio = getPortfolio()
  const cost = shares * price
  if (cost > portfolio.cash) throw new Error('Insufficient funds')

  portfolio.cash -= cost

  if (portfolio.holdings[symbol]) {
    const existing = portfolio.holdings[symbol]
    const totalShares = existing.shares + shares
    const avgPrice = ((existing.shares * existing.avgBuyPrice) + (shares * price)) / totalShares
    portfolio.holdings[symbol] = { ...existing, shares: totalShares, avgBuyPrice: avgPrice, sector }
  } else {
    portfolio.holdings[symbol] = { shares, avgBuyPrice: price, sector, buyDate: Date.now() }
  }

  portfolio.history.push({ date: Date.now(), type: 'buy', symbol, shares, price })
  savePortfolio(portfolio)
  return portfolio
}

export function sellStock(symbol, shares, price) {
  const portfolio = getPortfolio()
  const holding = portfolio.holdings[symbol]
  if (!holding) throw new Error('No holding found')
  if (shares > holding.shares) throw new Error('Not enough shares to sell')

  portfolio.cash += shares * price
  holding.shares -= shares

  if (holding.shares === 0) {
    delete portfolio.holdings[symbol]
  }

  portfolio.history.push({ date: Date.now(), type: 'sell', symbol, shares, price })
  savePortfolio(portfolio)
  return portfolio
}

export function getHoldingsList(portfolio) {
  return Object.entries(portfolio.holdings).map(([symbol, h]) => ({
    symbol,
    ...h,
  }))
}

export function getTotalValue(portfolio, currentPrices = {}) {
  let stockValue = 0
  Object.entries(portfolio.holdings).forEach(([symbol, h]) => {
    const price = currentPrices[symbol] || h.avgBuyPrice
    stockValue += h.shares * price
  })
  return portfolio.cash + stockValue
}

export function getPortfolioHistory() {
  const portfolio = getPortfolio()
  const snapshots = JSON.parse(localStorage.getItem('stocksense_portfolio_history') || '[]')
  if (!snapshots.length) {
    return [{ date: 'Start', value: 100000 }, { date: 'Today', value: getTotalValue(portfolio) }]
  }
  return snapshots
}

export function addPortfolioSnapshot(value) {
  const snapshots = JSON.parse(localStorage.getItem('stocksense_portfolio_history') || '[]')
  const label = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  const last = snapshots[snapshots.length - 1]
  if (last?.date !== label) {
    snapshots.push({ date: label, value: Math.round(value) })
    if (snapshots.length > 30) snapshots.shift()
    localStorage.setItem('stocksense_portfolio_history', JSON.stringify(snapshots))
  }
}
