export default function TypingIndicator() {
  return (
    <div className="flex items-center gap-2 px-4 py-3">
      <div className="flex items-center gap-1.5 bg-smoke rounded-2xl rounded-tl-sm px-4 py-3">
        <span className="text-xs text-violet-400 mr-1">Lumi</span>
        <span className="typing-dot w-1.5 h-1.5 rounded-full bg-violet-400" />
        <span className="typing-dot w-1.5 h-1.5 rounded-full bg-violet-400" />
        <span className="typing-dot w-1.5 h-1.5 rounded-full bg-violet-400" />
      </div>
    </div>
  )
}
