export function formatPrice(price) {
  if (price == null || price === 0) return '—'
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(price)
}

export function getPriceColor(price) {
  if (price >= 100) return 'text-rose-400'
  if (price >= 30) return 'text-amber-400'
  if (price >= 10) return 'text-emerald-400'
  return 'text-slate-text'
}

export function getBestPrice(tcgplayer) {
  if (!tcgplayer?.prices) return { price: 0, type: '' }

  const prices = tcgplayer.prices
  let best = 0
  let type = ''

  for (const [key, val] of Object.entries(prices)) {
    const p = val?.market || val?.mid || 0
    if (p > best) {
      best = p
      type = key
    }
  }

  return { price: best, type }
}

export function formatPriceType(type) {
  const map = {
    holofoil: 'Holofoil',
    reverseHolofoil: 'Reverse Holo',
    normal: 'Normal',
    '1stEditionHolofoil': '1st Ed Holo',
    '1stEditionNormal': '1st Ed',
    unlimited: 'Unlimited',
    unlimitedHolofoil: 'Unlimited Holo',
  }
  return map[type] || type
}
