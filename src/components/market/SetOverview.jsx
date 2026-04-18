import Skeleton from '../common/Skeleton'

export default function SetOverview({ sets, isLoading }) {
  if (isLoading) {
    return (
      <div className="bg-obsidian border border-ash rounded-xl p-4">
        <h2 className="text-lg font-semibold text-bone mb-4 font-[family-name:var(--font-heading)]">Recent Sets</h2>
        <div className="grid grid-cols-2 gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-smoke rounded-lg p-3">
              <Skeleton className="h-8 w-8 rounded mb-2" />
              <Skeleton className="h-4 w-3/4 mb-1" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (!sets?.length) return null

  return (
    <div className="bg-obsidian border border-ash rounded-xl p-4">
      <h2 className="text-lg font-semibold text-bone mb-4 font-[family-name:var(--font-heading)]">Recent Sets</h2>
      <div className="grid grid-cols-2 gap-3">
        {sets.map(set => (
          <div key={set.id} className="bg-smoke/50 border border-ash/50 rounded-lg p-3 card-hover cursor-default">
            <div className="flex items-start gap-2">
              {set.images?.symbol && (
                <img src={set.images.symbol} alt="" className="w-6 h-6 shrink-0 mt-0.5" />
              )}
              <div className="min-w-0">
                <p className="text-sm font-medium text-bone truncate">{set.name}</p>
                <p className="text-xs text-slate-text">{set.series}</p>
              </div>
            </div>
            <div className="flex items-center justify-between mt-2 text-xs text-slate-text">
              <span>{set.total} cards</span>
              <span>{set.releaseDate}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
