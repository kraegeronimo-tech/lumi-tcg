export default function DashboardLayout({ left, right }) {
  return (
    <div className="max-w-[1600px] mx-auto px-4 py-4">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 h-[calc(100vh-72px)]">
        {/* Lumi Panel — 60% (main focus) */}
        <div className="lg:col-span-3 flex flex-col min-h-0 order-first">
          {right}
        </div>

        {/* Market Panel — 40% (sidebar) */}
        <div className="lg:col-span-2 overflow-y-auto space-y-4 pr-1 order-last">
          {left}
        </div>
      </div>
    </div>
  )
}
