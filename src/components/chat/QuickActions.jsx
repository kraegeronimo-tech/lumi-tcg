import { QUICK_PROMPTS } from '../../lib/constants'

export default function QuickActions({ onSelect, disabled }) {
  return (
    <div className="flex flex-wrap gap-2 px-4">
      {QUICK_PROMPTS.map(({ label, prompt }) => (
        <button
          key={label}
          onClick={() => onSelect(prompt)}
          disabled={disabled}
          className="px-3 py-1.5 text-xs bg-smoke border border-ash rounded-full text-slate-text hover:text-violet-400 hover:border-violet-400/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {label}
        </button>
      ))}
    </div>
  )
}
