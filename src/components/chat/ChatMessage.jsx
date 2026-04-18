import CardResult from '../cards/CardResult'

export default function ChatMessage({ message }) {
  const isLumi = message.role === 'assistant'

  return (
    <div className={`chat-message px-4 py-1.5 ${isLumi ? '' : 'flex justify-end'}`}>
      <div className={`max-w-[85%] ${isLumi ? '' : 'ml-auto'}`}>
        {/* Message bubble */}
        <div
          className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
            isLumi
              ? 'bg-smoke rounded-tl-sm text-bone'
              : 'bg-violet-500/15 rounded-tr-sm text-bone'
          }`}
        >
          {isLumi && (
            <span className="text-[10px] font-medium text-violet-400 block mb-1">Lumi</span>
          )}
          <div className="whitespace-pre-wrap">{message.content}</div>
        </div>

        {/* Inline card results */}
        {message.cards && message.cards.length > 0 && (
          <div className="mt-2 space-y-2">
            {message.cards.map(card => (
              <CardResult key={card.id} card={card} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
