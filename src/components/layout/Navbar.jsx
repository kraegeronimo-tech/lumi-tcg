import SearchBar from './SearchBar'
import LumiStatus from '../lumi/LumiStatus'

export default function Navbar({ onSearch, isLumiThinking }) {
  return (
    <header className="sticky top-0 z-40 bg-obsidian/90 backdrop-blur-md border-b border-ash">
      <div className="max-w-[1600px] mx-auto px-4 h-14 flex items-center gap-4">
        {/* Brand */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xl font-bold font-[family-name:var(--font-heading)] text-violet-400">
            Lumi
          </span>
          <span className="text-xs text-slate-text hidden sm:block">TCG Analyst</span>
        </div>

        {/* Search */}
        <div className="flex-1 max-w-md">
          <SearchBar onSearch={onSearch} />
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3 shrink-0">
          <LumiStatus isThinking={isLumiThinking} />
        </div>
      </div>
    </header>
  )
}
