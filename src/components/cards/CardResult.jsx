import { useState } from 'react'
import { RarityBadge } from '../common/Badge'
import PriceTag from './PriceTag'
import CardDetail from './CardDetail'
import { getBestPrice, formatPriceType } from '../../lib/formatPrice'

export default function CardResult({ card }) {
  const [showDetail, setShowDetail] = useState(false)
  const { price, type } = getBestPrice(card.tcgplayer)

  return (
    <>
      <div
        onClick={() => setShowDetail(true)}
        className="flex items-center gap-3 p-3 bg-smoke/50 rounded-lg border border-ash/50 cursor-pointer card-hover"
      >
        {card.images?.small && (
          <img
            src={card.images.small}
            alt={card.name}
            className="w-12 h-16 rounded object-cover shrink-0"
            loading="lazy"
          />
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-bone truncate">{card.name}</span>
            <RarityBadge rarity={card.rarity} />
          </div>
          <div className="text-xs text-slate-text mt-0.5">
            {card.set?.name}
            {type && <span className="ml-2 text-violet-400/60">({formatPriceType(type)})</span>}
          </div>
        </div>
        <PriceTag price={price} size="sm" />
      </div>

      <CardDetail card={card} isOpen={showDetail} onClose={() => setShowDetail(false)} />
    </>
  )
}
