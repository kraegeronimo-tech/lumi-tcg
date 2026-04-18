// Parse natural language into a simple card name query for TCGdex
export function parseCardQuery(input) {
  if (!input) return null

  const lower = input.toLowerCase().trim()

  // Check if it looks like a card query
  const cardKeywords = ['price', 'worth', 'cost', 'value', 'how much', 'look up', 'find', 'search', 'show me']
  const isCardQuery = cardKeywords.some(k => lower.includes(k))
    || /^[a-z]+(?: [a-z]+){0,3}$/.test(lower) // simple name like "charizard" or "pikachu vmax"

  if (!isCardQuery && lower.split(' ').length > 6) return null

  // Remove filler words
  let cleaned = lower
    .replace(/\b(how much is|what's the price of|look up|find|search for|show me|worth|price of|value of|a |an |the )\b/g, '')
    .trim()

  if (!cleaned) return null

  // Remove subtype keywords but keep for reference (TCGdex filters by name only)
  const subtypePatterns = [
    /\bvmax\b/, /\bvstar\b/, /\bgx\b/, /\bex\b/,
    /\bmega\b/, /\bbreak\b/, /\btag team\b/,
  ]

  // Keep subtypes in the name since TCGdex does partial name matching
  // e.g. "charizard vmax" will match cards with "Charizard VMAX" in the name

  // Remove the standalone "v" subtype to avoid false matches
  cleaned = cleaned.replace(/\bv\b(?!\w)/g, '').trim()

  return cleaned || null
}
