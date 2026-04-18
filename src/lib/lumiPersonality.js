// Reference for Lumi's personality (actual system prompt lives in api/chat.js)
// This file provides client-side helpers for Lumi's character

export function formatCardContext(cards) {
  if (!cards || cards.length === 0) return null

  return cards.map(card => {
    const prices = card.tcgplayer?.prices || {}
    const priceLines = Object.entries(prices)
      .map(([type, vals]) => {
        const market = vals?.market ? `$${vals.market.toFixed(2)}` : 'N/A'
        const low = vals?.low ? `$${vals.low.toFixed(2)}` : 'N/A'
        return `  ${type}: market ${market}, low ${low}`
      })
      .join('\n')

    return [
      `Card: ${card.name}`,
      `Set: ${card.set?.name || 'Unknown'}`,
      `Rarity: ${card.rarity || 'Unknown'}`,
      `Prices:\n${priceLines || '  No price data'}`,
      card.tcgplayer?.url ? `TCGPlayer: ${card.tcgplayer.url}` : '',
    ].filter(Boolean).join('\n')
  }).join('\n---\n')
}
