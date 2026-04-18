const API_BASE = '/api'

export async function searchCards(query) {
  const res = await fetch(`${API_BASE}/cards?q=${encodeURIComponent(query)}`)
  if (!res.ok) throw new Error('Failed to search cards')
  return res.json()
}

export async function chatWithLumi(messages, cardContext = null) {
  const res = await fetch(`${API_BASE}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages, cardContext }),
  })
  if (!res.ok) throw new Error('Failed to chat with Lumi')
  return res.json()
}

export async function getTrending(type = 'movers') {
  const res = await fetch(`${API_BASE}/trending?type=${type}`)
  if (!res.ok) throw new Error('Failed to fetch trending')
  return res.json()
}
