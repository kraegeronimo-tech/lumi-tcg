import { useRef, useEffect } from 'react'
import ChatMessage from './ChatMessage'
import ChatInput from './ChatInput'
import TypingIndicator from './TypingIndicator'
import QuickActions from './QuickActions'
import LumiAvatar from '../lumi/LumiAvatar'

export default function ChatPanel({ messages, isLoading, onSend }) {
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  const showQuickActions = messages.length <= 1

  return (
    <div className="flex flex-col h-full bg-obsidian border border-ash rounded-xl overflow-hidden relative">
      {/* Lumi 3D Model — hero area */}
      <div className="flex-1 min-h-0 relative">
        <LumiAvatar isThinking={isLoading} isTalking={isLoading} />

        {/* Gradient fade at bottom of model */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-obsidian to-transparent pointer-events-none" />
      </div>

      {/* Chat overlay — sits below the model */}
      <div className="flex flex-col max-h-[45%] shrink-0">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto py-2 space-y-1 min-h-0">
          {messages.map(msg => (
            <ChatMessage key={msg.id} message={msg} />
          ))}

          {isLoading && <TypingIndicator />}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Actions (only at start) */}
        {showQuickActions && (
          <div className="pb-2">
            <QuickActions onSelect={onSend} disabled={isLoading} />
          </div>
        )}

        {/* Input */}
        <ChatInput onSend={onSend} disabled={isLoading} />
      </div>
    </div>
  )
}
