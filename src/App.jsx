import Navbar from './components/layout/Navbar'
import DashboardLayout from './components/layout/DashboardLayout'
import MarketMovers from './components/market/MarketMovers'
import ChatPanel from './components/chat/ChatPanel'
import { useChat } from './hooks/useChat'
import { useMarketData } from './hooks/useMarketData'

export default function App() {
  const { messages, isLoading: isChatLoading, sendMessage } = useChat()
  const { movers, sets, moversLoading, setsLoading } = useMarketData()

  function handleSearchSelect(card) {
    // When a card is selected from navbar search, ask Lumi about it
    sendMessage(`Tell me about ${card.name} from ${card.set?.name}`)
  }

  return (
    <div className="min-h-screen bg-void">
      <Navbar onSearch={handleSearchSelect} isLumiThinking={isChatLoading} />
      <DashboardLayout
        left={
          <MarketMovers
            movers={movers}
            sets={sets}
            moversLoading={moversLoading}
            setsLoading={setsLoading}
          />
        }
        right={
          <ChatPanel
            messages={messages}
            isLoading={isChatLoading}
            onSend={sendMessage}
          />
        }
      />
    </div>
  )
}
