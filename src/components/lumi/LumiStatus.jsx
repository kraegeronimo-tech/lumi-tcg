export default function LumiStatus({ isThinking }) {
  return (
    <div className="flex items-center gap-2">
      <div className={`w-2 h-2 rounded-full ${isThinking ? 'bg-amber-400 animate-pulse' : 'bg-emerald-400'}`} />
      <span className="text-xs text-slate-text hidden sm:block">
        {isThinking ? 'Analyzing...' : 'Online'}
      </span>
    </div>
  )
}
