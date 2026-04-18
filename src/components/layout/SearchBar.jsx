import { useState, useRef, useEffect } from 'react'
import { searchCards } from '../../lib/api'
import { formatPrice, getBestPrice } from '../../lib/formatPrice'

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState(null)
  const [isOpen, setIsOpen] = useState(false)
  const [isSearching, setIsSearching] = useState(false)
  const inputRef = useRef(null)
  const dropdownRef = useRef(null)
  const debounceRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target) && !inputRef.current.contains(e.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function handleChange(e) {
    const val = e.target.value
    setQuery(val)

    clearTimeout(debounceRef.current)
    if (val.trim().length < 2) {
      setResults(null)
      setIsOpen(false)
      return
    }

    debounceRef.current = setTimeout(async () => {
      setIsSearching(true)
      try {
        const data = await searchCards(val.trim())
        setResults(data.cards?.slice(0, 6) || [])
        setIsOpen(true)
      } catch {
        setResults([])
      } finally {
        setIsSearching(false)
      }
    }, 400)
  }

  function handleSelect(card) {
    setIsOpen(false)
    setQuery('')
    onSearch?.(card)
  }

  return (
    <div className="relative">
      <div className="relative">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-text" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleChange}
          placeholder="Search any card..."
          className="w-full bg-smoke border border-ash rounded-lg pl-10 pr-4 py-2 text-sm text-bone placeholder:text-slate-text/50 focus:outline-none focus:border-violet-400 transition-colors"
        />
        {isSearching && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            <svg className="animate-spin w-4 h-4 text-violet-400" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          </div>
        )}
      </div>

      {/* Dropdown */}
      {isOpen && results && (
        <div ref={dropdownRef} className="absolute top-full left-0 right-0 mt-1 bg-obsidian border border-ash rounded-lg shadow-2xl max-h-80 overflow-y-auto z-50">
          {results.length === 0 ? (
            <div className="p-4 text-sm text-slate-text text-center">No cards found</div>
          ) : (
            results.map(card => {
              const { price } = getBestPrice(card.tcgplayer)
              return (
                <button
                  key={card.id}
                  onClick={() => handleSelect(card)}
                  className="w-full flex items-center gap-3 p-3 hover:bg-smoke transition-colors text-left"
                >
                  {card.images?.small && (
                    <img src={card.images.small} alt="" className="w-8 h-11 rounded object-cover shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-bone truncate">{card.name}</div>
                    <div className="text-xs text-slate-text truncate">{card.set?.name} — {card.rarity}</div>
                  </div>
                  {price > 0 && (
                    <span className="text-sm font-mono text-emerald-400 shrink-0">{formatPrice(price)}</span>
                  )}
                </button>
              )
            })
          )}
        </div>
      )}
    </div>
  )
}
