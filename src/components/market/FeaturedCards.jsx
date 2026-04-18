import MarketCard from './MarketCard'
import { CardSkeleton } from '../common/Skeleton'

export default function FeaturedCards({ cards, isLoading }) {
  if (isLoading) {
    return (
      <div className="bg-obsidian border border-ash rounded-xl p-4">
        <h2 className="text-lg font-semibold text-bone mb-4 font-[family-name:var(--font-heading)]">Featured Cards</h2>
        <div className="flex gap-4 overflow-hidden">
          {Array.from({ length: 4 }).map((_, i) => <CardSkeleton key={i} />)}
        </div>
      </div>
    )
  }

  if (!cards?.length) return null

  // Show top 8 most expensive as the featured carousel
  const featured = cards.slice(0, 8)

  return (
    <div className="bg-obsidian border border-ash rounded-xl p-4">
      <h2 className="text-lg font-semibold text-bone mb-4 font-[family-name:var(--font-heading)]">Featured Cards</h2>
      <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
        {featured.map(card => (
          <MarketCard key={card.id} card={card} />
        ))}
      </div>
    </div>
  )
}
