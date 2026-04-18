const BASE_URL = 'https://api.tcgdex.net/v2/en'

async function fetchWithTimeout(url, timeoutMs = 8000) {
  const controller = new AbortController()
  const id = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const res = await fetch(url, { signal: controller.signal })
    clearTimeout(id)
    return res
  } catch (err) {
    clearTimeout(id)
    throw err
  }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=1200')

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { type = 'movers' } = req.query

  try {
    if (type === 'sets') {
      const url = `${BASE_URL}/sets?sort:field=releaseDate&sort:order=DESC&pagination:itemsPerPage=8`
      const response = await fetchWithTimeout(url)
      if (!response.ok) throw new Error(`Sets API: ${response.status}`)
      const data = await response.json()

      const sets = (data || []).map(set => ({
        id: set.id,
        name: set.name,
        series: set.serie?.name || null,
        releaseDate: set.releaseDate || null,
        total: set.cardCount?.total || 0,
        images: set.logo ? {
          symbol: set.symbol,
          logo: set.logo,
        } : null,
      }))

      return res.status(200).json({ sets })
    }

    // Market movers: fetch popular Pokemon cards with full price data
    const names = ['charizard', 'pikachu', 'umbreon', 'mewtwo', 'rayquaza', 'gengar']

    const fetches = names.map(async (name) => {
      try {
        const url = `${BASE_URL}/cards?name=${encodeURIComponent(name)}&pagination:itemsPerPage=3&sort:field=releaseDate&sort:order=DESC`
        const response = await fetchWithTimeout(url, 7000)
        if (!response.ok) return []
        const briefs = await response.json()
        if (!Array.isArray(briefs)) return []

        // Fetch full details (includes pricing) for each card
        const details = await Promise.all(
          briefs.slice(0, 3).map(async (brief) => {
            try {
              const detailRes = await fetch(`${BASE_URL}/cards/${brief.id}`)
              if (!detailRes.ok) return null
              return detailRes.json()
            } catch {
              return null
            }
          })
        )

        return details.filter(Boolean)
      } catch {
        return []
      }
    })

    const results = await Promise.all(fetches)
    const allCards = results.flat()

    const cards = allCards
      .map(card => {
        // Extract best price from tcgplayer pricing
        let marketPrice = 0
        let priceType = ''
        let tcgplayerUrl = null
        const tcgPricing = card.pricing?.tcgplayer

        if (tcgPricing) {
          for (const [key, val] of Object.entries(tcgPricing)) {
            if (key === 'updated' || key === 'unit') continue
            if (typeof val === 'object' && val !== null) {
              const p = val.marketPrice || val.midPrice || 0
              if (p > marketPrice) {
                marketPrice = p
                priceType = key
              }
            }
          }
        }

        // Build tcgplayer-compatible object for detail view
        const tcgplayer = buildTcgplayer(tcgPricing)
        const cardmarket = buildCardmarket(card.pricing?.cardmarket)

        return {
          id: card.id,
          name: card.name,
          subtypes: card.stage ? [card.stage] : [],
          rarity: card.rarity || null,
          set: {
            name: card.set?.name || 'Unknown',
            releaseDate: card.set?.releaseDate || null,
            images: card.set?.logo ? {
              symbol: card.set.symbol,
              logo: card.set.logo,
            } : null,
          },
          images: card.image ? {
            small: `${card.image}/low.png`,
            large: `${card.image}/high.png`,
          } : null,
          marketPrice,
          priceType,
          tcgplayerUrl,
          tcgplayer,
          cardmarket,
        }
      })
      // Sort by price descending
      .sort((a, b) => b.marketPrice - a.marketPrice)
      .slice(0, 15)

    return res.status(200).json({ cards })
  } catch (err) {
    console.error('Trending error:', err.message)
    return res.status(500).json({ error: 'Failed to fetch market data' })
  }
}

function buildTcgplayer(tcg) {
  if (!tcg) return null
  const prices = {}
  for (const [key, val] of Object.entries(tcg)) {
    if (key === 'updated' || key === 'unit') continue
    if (typeof val === 'object' && val !== null && val.marketPrice !== undefined) {
      const cleanKey = key.replace(/-/g, '')
      prices[cleanKey] = {
        low: val.lowPrice || null,
        mid: val.midPrice || null,
        high: val.highPrice || null,
        market: val.marketPrice || null,
      }
    }
  }
  return Object.keys(prices).length > 0
    ? { url: null, updatedAt: tcg.updated || null, prices }
    : null
}

function buildCardmarket(cm) {
  if (!cm) return null
  return {
    url: null,
    updatedAt: cm.updated || null,
    prices: {
      averageSellPrice: cm.avg || null,
      lowPrice: cm.low || null,
      trendPrice: cm.trend || null,
    },
  }
}
