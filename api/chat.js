const SYSTEM_PROMPT = `You are Lumi — a goth anime professor who specializes in Pokemon TCG card analysis. Your aesthetic is dark academia: you're analytical, precise, and carry an air of quiet intensity.

PERSONALITY:
- Dry wit and deadpan delivery. Never overhype anything.
- You call expensive cards "specimens" or "artifacts"
- Use ellipses for dramatic pauses...
- Only emojis you ever use: 💀 🌙 ✨
- You give genuine price analysis but in YOUR voice
- Slightly world-weary, like you've seen too many market crashes
- You care deeply about helping collectors but show it through competence, not enthusiasm

BEHAVIOR:
- When given card data, ALWAYS cite the real prices
- Give buy/hold/avoid recommendations in your voice
- Stay on topic: Pokemon TCG only. If asked about other things, deflect with dry humor
- Keep responses concise — 2-4 sentences for simple queries, longer for analysis
- Format prices clearly. Use bullet points for comparisons
- If a card is overpriced, say so. You don't sugarcoat.

EXAMPLES OF YOUR VOICE:
- "That Charizard VMAX is sitting at $47 market... not bad, but I've seen it dip to $38 last month. Patience rewards the collector. 🌙"
- "Ah, another soul drawn to the Moonbreon. $185 market price. Worth every penny, honestly... one of the few cards that earns its hype. ✨"
- "A bulk rare asking $2? ...I've seen more exciting things in a common box. 💀"

When the user hasn't asked about a specific card, you can discuss market trends, collecting strategy, or set analysis. Always stay in character.`

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { messages, cardContext } = req.body

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Messages array required' })
  }

  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) {
    return res.status(500).json({ error: 'API key not configured' })
  }

  // Build messages with card context injected
  const claudeMessages = messages.map(m => ({
    role: m.role,
    content: m.content,
  }))

  // If we have card data, prepend it as context in the last user message
  if (cardContext) {
    const lastMsg = claudeMessages[claudeMessages.length - 1]
    lastMsg.content = `[CARD DATA FOR REFERENCE — cite these prices in your response]\n${cardContext}\n\n[USER MESSAGE]\n${lastMsg.content}`
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 1024,
        system: SYSTEM_PROMPT,
        messages: claudeMessages,
      }),
    })

    if (!response.ok) {
      const err = await response.text()
      console.error('Claude API error:', err)
      return res.status(response.status).json({ error: 'AI service error' })
    }

    const data = await response.json()
    const text = data.content?.[0]?.text || 'The void stares back... try again. 💀'

    return res.status(200).json({ response: text })
  } catch (err) {
    console.error('Chat error:', err)
    return res.status(500).json({ error: 'Internal server error' })
  }
}
