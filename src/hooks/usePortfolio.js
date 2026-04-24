import { useState, useCallback } from 'react'
import { getPortfolio, buyStock, sellStock, getHoldingsList, getTotalValue, addPortfolioSnapshot } from '../utils/gameEngine'
import { checkAndAwardBadges } from '../constants/badges'

export function usePortfolio() {
  const [portfolio, setPortfolio] = useState(() => getPortfolio())

  const refresh = useCallback(() => {
    setPortfolio(getPortfolio())
  }, [])

  const buy = useCallback((symbol, shares, price, sector) => {
    const updated = buyStock(symbol, shares, price, sector)
    const totalValue = getTotalValue(updated)
    addPortfolioSnapshot(totalValue)
    checkAndAwardBadges('portfolio_buy', {
      profit: totalValue - 100000,
      totalValue,
    })
    setPortfolio({ ...updated })
    return updated
  }, [])

  const sell = useCallback((symbol, shares, price) => {
    const updated = sellStock(symbol, shares, price)
    setPortfolio({ ...updated })
    return updated
  }, [])

  const holdings = getHoldingsList(portfolio)
  const totalInvested = holdings.reduce((s, h) => s + h.shares * h.avgBuyPrice, 0)
  const totalValue = getTotalValue(portfolio)
  const totalReturn = totalValue - 100000
  const returnPct = ((totalReturn / 100000) * 100).toFixed(2)

  return { portfolio, holdings, totalValue, totalInvested, totalReturn, returnPct, buy, sell, refresh }
}
