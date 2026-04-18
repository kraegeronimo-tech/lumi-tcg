import TopMoversTable from './TopMoversTable'
import FeaturedCards from './FeaturedCards'
import SetOverview from './SetOverview'

export default function MarketMovers({ movers, sets, moversLoading, setsLoading }) {
  return (
    <div className="space-y-4">
      <FeaturedCards cards={movers} isLoading={moversLoading} />
      <TopMoversTable cards={movers} isLoading={moversLoading} />
      <SetOverview sets={sets} isLoading={setsLoading} />
    </div>
  )
}
