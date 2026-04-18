import { useState } from 'react'
import { RarityBadge } from '../common/Badge'
import PriceTag from '../cards/PriceTag'
import CardDetail from '../cards/CardDetail'
import { formatPriceType } from '../../lib/formatPrice'
import { TableSkeleton } from '../common/Skeleton'

export default function TopMoversTable({ cards, isLoading }) {
  const [selectedCard, setSelectedCard] = useState(null)

  if (isLoading) {
    return (
      <div className="bg-obsidian border border-ash rounded-xl p-4">
        <h2 className="text-sm font-semibold text-bone mb-4 font-[family-name:var(--font-heading)] text-lg">Top Market Cards</h2>
        <TableSkeleton rows={6} />
      </div>
    )
  }

  if (!cards?.length) {
    return (
      <div className="bg-obsidian border border-ash rounded-xl p-6 text-center">
        <p className="text-slate-text text-sm">No market data available</p>
      </div>
    )
  }

  return (
    <>
      <div className="bg-obsidian border border-ash rounded-xl p-4">
        <h2 className="text-lg font-semibold text-bone mb-4 font-[family-name:var(--font-heading)]">Top Market Cards</h2>
        <div className="space-y-1">
          {cards.map((card, i) => (
            <button
              key={card.id}
              onClick={() => setSelectedCard(card)}
              className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-smoke transition-colors text-left"
            >
              <span className="text-xs text-slate-text/50 w-5 text-right font-mono shrink-0">
                {i + 1}
              </span>
              {card.images?.small && (
                <img
                  src={card.images.small}
                  alt=""
                  className="w-8 h-11 rounded object-cover shrink-0"
                  loading="lazy"
                />
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-bone truncate">{card.name}</span>
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs text-slate-text truncate">{card.set?.name}</span>
                  {card.rarity && <RarityBadge rarity={card.rarity} />}
                </div>
              </div>
              <div className="text-right shrink-0">
                <PriceTag price={card.marketPrice} size="sm" />
                {card.priceType && (
                  <div className="text-[10px] text-slate-text/50 mt-0.5">{formatPriceType(card.priceType)}</div>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedCard && (
        <CardDetail
          card={selectedCard}
          isOpen={!!selectedCard}
          onClose={() => setSelectedCard(null)}
        />
      )}
    </>
  )
}
