import { RARITY_COLORS } from '../../lib/constants'

export default function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-ash text-slate-text',
    violet: 'bg-violet-400/15 text-violet-400',
    rose: 'bg-rose-400/15 text-rose-400',
    emerald: 'bg-emerald-400/15 text-emerald-400',
    amber: 'bg-amber-400/15 text-amber-400',
  }

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium ${variants[variant] || variants.default} ${className}`}>
      {children}
    </span>
  )
}

export function RarityBadge({ rarity }) {
  if (!rarity) return null
  const colors = RARITY_COLORS[rarity] || 'bg-ash text-slate-text'

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium ${colors}`}>
      {rarity}
    </span>
  )
}
