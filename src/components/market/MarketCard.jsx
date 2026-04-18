import { useState } from 'react'
import { RarityBadge } from '../common/Badge'
import PriceTag from '../cards/PriceTag'
import CardDetail from '../cards/CardDetail'

export default function MarketCard({ card }) {
  const [showDetail, setShowDetail] = useState(false)

  const detailCard = card

  return (
    <>
      <div
        onClick={() => setShowDetail(true)}
        className="w-44 shrink-0 cursor-pointer group"
      >
        <div className="relative overflow-hidden rounded-xl card-hover">
          {card.images?.small ? (
            <img
              src={card.images.small}
              alt={card.name}
              className="w-full h-60 object-cover"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-60 bg-smoke rounded-xl flex items-center justify-center text-slate-text text-sm">
              No image
            </div>
          )}
        </div>
        <div className="mt-2 px-0.5">
          <p className="text-sm font-medium text-bone truncate group-hover:text-violet-400 transition-colors">
            {card.name}
          </p>
          <div className="flex items-center justify-between mt-1">
            <span className="text-xs text-slate-text truncate mr-2">{card.set?.name}</span>
            <PriceTag price={card.marketPrice} size="sm" />
          </div>
        </div>
      </div>

      <CardDetail card={detailCard} isOpen={showDetail} onClose={() => setShowDetail(false)} />
    </>
  )
}
