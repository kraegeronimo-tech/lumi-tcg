const BASE_URL = 'https://api.tcgdex.net/v2/en'

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { q, page = 1, pageSize = 12 } = req.query

  if (!q) {
    return res.status(400).json({ error: 'Query parameter "q" is required' })
  }

  try {
    const searchUrl = `${BASE_URL}/cards?name=${encodeURIComponent(q)}&pagination:page=${page}&pagination:itemsPerPage=${pageSize}&sort:field=releaseDate&sort:order=DESC`

    const searchRes = await fetch(searchUrl)

    if (!searchRes.ok) {
      console.error('TCGdex search error:', searchRes.status)
      return res.status(searchRes.status).json({ error: 'Card API error' })
    }

    const briefs = await searchRes.json()

    if (!Array.isArray(briefs) || briefs.length === 0) {
      return res.status(200).json({ cards: [], totalCount: 0, page: Number(page), pageSize: Number(pageSize) })
    }

    // Fetch full details for each card in parallel (includes pricing)
    const detailFetches = briefs.slice(0, Number(pageSize)).map(async (brief) => {
      try {
        const detailRes = await fetch(`${BASE_URL}/cards/${brief.id}`)
        if (!detailRes.ok) return null
        return detailRes.json()
      } catch {
        return null
      }
    })

    const details = (await Promise.all(detailFetches)).filter(Boolean)

    const cards = details.map(card => mapCard(card))

    return res.status(200).json({
      cards,
      totalCount: briefs.length,
      page: Number(page),
      pageSize: Number(pageSize),
    })
  } catch (err) {
    console.error('Cards error:', err)
    return res.status(500).json({ error: 'Internal server error' })
  }
}

function mapCard(card) {
  // Map TCGdex pricing to tcgplayer-compatible format
  const tcgplayer = mapTcgplayerPricing(card.pricing?.tcgplayer)
  const cardmarket = mapCardmarketPricing(card.pricing?.cardmarket)

  return {
    id: card.id,
    name: card.name,
    supertype: card.category || 'Pokemon',
    subtypes: card.stage ? [card.stage] : [],
    hp: card.hp ? String(card.hp) : null,
    types: card.types || [],
    set: {
      id: card.set?.id || null,
      name: card.set?.name || 'Unknown',
      series: card.set?.serie?.name || null,
      releaseDate: card.set?.releaseDate || null,
      images: card.set?.logo ? {
        symbol: card.set.symbol,
        logo: card.set.logo,
      } : null,
    },
    number: card.localId,
    rarity: card.rarity || null,
    images: card.image ? {
      small: `${card.image}/low.png`,
      large: `${card.image}/high.png`,
    } : null,
    tcgplayer,
    cardmarket,
  }
}

function mapTcgplayerPricing(tcg) {
  if (!tcg) return null

  const prices = {}

  // Map each variant type (holofoil, reverse-holofoil, normal, etc.)
  for (const [key, val] of Object.entries(tcg)) {
    if (key === 'updated' || key === 'unit') continue
    if (typeof val === 'object' && val !== null && val.marketPrice !== undefined) {
      const cleanKey = key.replace(/-/g, '')
      prices[cleanKey] = {
        low: val.lowPrice || null,
        mid: val.midPrice || null,
        high: val.highPrice || null,
        market: val.marketPrice || null,
        directLow: val.directLowPrice || null,
      }
    }
  }

  return Object.keys(prices).length > 0
    ? { url: null, updatedAt: tcg.updated || null, prices }
    : null
}

function mapCardmarketPricing(cm) {
  if (!cm) return null

  return {
    url: null,
    updatedAt: cm.updated || null,
    prices: {
      averageSellPrice: cm.avg || null,
      lowPrice: cm.low || null,
      trendPrice: cm.trend || null,
      avg1: cm.avg1 || null,
      avg7: cm.avg7 || null,
      avg30: cm.avg30 || null,
    },
  }
}
