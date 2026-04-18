import Modal from '../common/Modal'
import { RarityBadge } from '../common/Badge'
import PriceTag from './PriceTag'
import { formatPriceType } from '../../lib/formatPrice'

export default function CardDetail({ card, isOpen, onClose }) {
  if (!card) return null

  const prices = card.tcgplayer?.prices || {}

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="p-6">
        <div className="flex flex-col sm:flex-row gap-6">
          {/* Card Image */}
          {card.images?.large && (
            <div className="shrink-0 flex justify-center">
              <img
                src={card.images.large}
                alt={card.name}
                className="w-64 rounded-xl shadow-2xl"
              />
            </div>
          )}

          {/* Card Info */}
          <div className="flex-1 space-y-4">
            <div>
              <h2 className="text-xl font-bold font-[family-name:var(--font-heading)] text-bone">
                {card.name}
              </h2>
              <p className="text-sm text-slate-text mt-1">{card.set?.name}</p>
              <div className="flex items-center gap-2 mt-2">
                <RarityBadge rarity={card.rarity} />
                {card.supertype && (
                  <span className="text-xs text-slate-text">{card.supertype}</span>
                )}
                {card.hp && (
                  <span className="text-xs text-slate-text">HP {card.hp}</span>
                )}
              </div>
            </div>

            {/* Prices */}
            {Object.keys(prices).length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-bone mb-2">Market Prices</h3>
                <div className="space-y-2">
                  {Object.entries(prices).map(([type, vals]) => (
                    <div key={type} className="flex items-center justify-between bg-void/50 rounded-lg p-3">
                      <span className="text-sm text-slate-text">{formatPriceType(type)}</span>
                      <div className="flex items-center gap-4 text-right">
                        {vals?.low != null && (
                          <div>
                            <div className="text-xs text-slate-text/60">Low</div>
                            <PriceTag price={vals.low} size="sm" />
                          </div>
                        )}
                        {vals?.market != null && (
                          <div>
                            <div className="text-xs text-slate-text/60">Market</div>
                            <PriceTag price={vals.market} size="sm" />
                          </div>
                        )}
                        {vals?.high != null && (
                          <div>
                            <div className="text-xs text-slate-text/60">High</div>
                            <PriceTag price={vals.high} size="sm" />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TCGPlayer Link */}
            {card.tcgplayer?.url && (
              <a
                href={card.tcgplayer.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-violet-400 hover:text-violet-300 transition-colors"
              >
                View on TCGPlayer
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>
    </Modal>
  )
}
