import { useState, useCallback, useRef } from 'react'
import { searchCards, chatWithLumi } from '../lib/api'
import { parseCardQuery } from '../lib/parseCardQuery'
import { formatCardContext } from '../lib/lumiPersonality'
import { LUMI_GREETINGS } from '../lib/constants'

export function useChat() {
  const [messages, setMessages] = useState(() => [{
    id: '0',
    role: 'assistant',
    content: LUMI_GREETINGS[Math.floor(Math.random() * LUMI_GREETINGS.length)],
    cards: null,
  }])
  const [isLoading, setIsLoading] = useState(false)
  const idCounter = useRef(1)

  const sendMessage = useCallback(async (text) => {
    if (!text.trim() || isLoading) return

    const userMsg = {
      id: String(idCounter.current++),
      role: 'user',
      content: text.trim(),
      cards: null,
    }

    setMessages(prev => [...prev, userMsg])
    setIsLoading(true)

    try {
      // Check if the message references a card
      const cardQuery = parseCardQuery(text)
      let cardData = null
      let cardContext = null

      if (cardQuery) {
        try {
          const result = await searchCards(cardQuery)
          if (result.cards?.length > 0) {
            cardData = result.cards.slice(0, 3)
            cardContext = formatCardContext(cardData)
          }
        } catch {
          // Card search failed, continue without card data
        }
      }

      // Build conversation history for Claude (last 10 messages)
      const history = [...messages, userMsg]
        .filter(m => m.role === 'user' || m.role === 'assistant')
        .slice(-10)
        .map(m => ({ role: m.role, content: m.content }))

      const result = await chatWithLumi(history, cardContext)

      const lumiMsg = {
        id: String(idCounter.current++),
        role: 'assistant',
        content: result.response,
        cards: cardData,
      }

      setMessages(prev => [...prev, lumiMsg])
    } catch (err) {
      const errorMsg = {
        id: String(idCounter.current++),
        role: 'assistant',
        content: "...the connection flickers. Something went wrong on my end. Try again in a moment. 💀",
        cards: null,
      }
      setMessages(prev => [...prev, errorMsg])
    } finally {
      setIsLoading(false)
    }
  }, [messages, isLoading])

  return { messages, isLoading, sendMessage }
}
