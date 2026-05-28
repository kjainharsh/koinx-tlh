import { useMemo, useState } from "react"
import { AppProvider, useApp } from "./context/AppContext"
import CapitalGainsCard from "./components/CapitalGainsCard"
import HoldingsTable from "./components/HoldingsTable"
import { computeAfterHarvesting, computeNetGains } from "./utils/calculations"

function DisclaimerAccordion() {
  const [open, setOpen] = useState(false)

  return (
    <div className="border border-blue-800 rounded-xl mb-6 overflow-hidden bg-[#0d1529]">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-blue-950 transition-colors"
      >
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-full border border-blue-400 flex items-center justify-center flex-shrink-0">
            <span className="text-blue-400 text-xs font-bold">i</span>
          </div>
          <span className="text-white text-sm font-medium">Important Notes & Disclaimers</span>
        </div>
        <span className="text-gray-400 text-sm">{open ? "∧" : "∨"}</span>
      </button>

      {open && (
        <div className="border-t border-blue-900 px-5 py-4">
          <ul className="text-gray-300 text-sm space-y-3">
            <li className="flex gap-2">
              <span className="text-gray-500 mt-0.5 flex-shrink-0">•</span>
              <span><span className="text-white font-semibold">Price Source Disclaimer:</span> Please note that the current price of your coins may differ from the prices listed on specific exchanges. This is because we use <span className="text-white font-semibold">CoinGecko</span> as our default price source for certain exchanges, rather than fetching prices directly from the exchange.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-gray-500 mt-0.5 flex-shrink-0">•</span>
              <span><span className="text-white font-semibold">Country-specific Availability:</span> Tax loss harvesting may <span className="text-white font-semibold">not be supported in all countries</span>. We strongly recommend consulting with your local tax advisor or accountant before performing any related actions on your exchange.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-gray-500 mt-0.5 flex-shrink-0">•</span>
              <span><span className="text-white font-semibold">Utilization of Losses:</span> Tax loss harvesting typically allows you to offset capital gains. However, if you have <span className="text-white font-semibold">zero or no applicable crypto capital gains</span>, the usability of these harvested losses may be limited. Kindly confirm with your tax advisor how such losses can be applied in your situation.</span>
            </li>
          </ul>
        </div>
      )}
    </div>
  )
}

function Dashboard() {
  const { state } = useApp()
  const { capitalGains, holdings, selectedHoldings, loading, error } = state

  const afterHarvestingGains = useMemo(() => {
    if (!capitalGains) return null
    return computeAfterHarvesting(capitalGains, holdings, selectedHoldings)
  }, [capitalGains, holdings, selectedHoldings])

  const savings = useMemo(() => {
    if (!capitalGains || !afterHarvestingGains) return 0
    const pre = computeNetGains(capitalGains).realised
    const post = computeNetGains(afterHarvestingGains).realised
    return pre > post ? pre - post : 0
  }, [capitalGains, afterHarvestingGains])

  if (loading) {
    return (
      <div className="min-h-screen bg-[#060a10] flex items-center justify-center">
        <div className="text-white text-lg animate-pulse">Loading your portfolio...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#060a10] flex items-center justify-center">
        <div className="text-red-400 text-lg">Error: {error}</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#060a10] text-white">
      {/* Top Nav */}
      <nav className="border-b border-gray-800 px-6 py-4 flex items-center">
        <div className="flex items-center">
          <span className="text-blue-500 font-bold text-xl tracking-tight">Koin</span>
          <span className="text-orange-400 font-bold text-xl tracking-tight">X</span>
          <span className="text-white text-xs align-super ml-0.5">®</span>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-6">
        {/* Page Header */}
        <div className="flex items-center gap-3 mb-5">
          <h1 className="text-xl font-bold text-white">Tax Harvesting</h1>
          <div className="relative group">
            <a href="#" className="text-blue-400 text-sm hover:underline">How it works?</a>
            <div className="absolute left-0 top-6 z-50 hidden group-hover:block bg-[#1a1f2e] border border-gray-700 rounded-xl p-4 w-72 text-xs text-gray-300 shadow-xl">
              <ul className="space-y-2 mb-3">
                <li className="flex gap-2"><span>•</span><span>See your capital gains for FY 2024-25 in the left card</span></li>
                <li className="flex gap-2"><span>•</span><span>Check boxes for assets you plan on selling to reduce your tax liability</span></li>
                <li className="flex gap-2"><span>•</span><span>Instantly see your updated tax liability in the right card</span></li>
              </ul>
              <p className="text-gray-300"><span className="text-white font-bold">Pro tip:</span> Experiment with different combinations of your holdings to optimize your tax liability</p>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <DisclaimerAccordion />

        {/* Cards */}
        <div className="flex flex-col md:flex-row gap-4 mb-2">
          <CapitalGainsCard gains={capitalGains} variant="dark" />
          {afterHarvestingGains && (
            <CapitalGainsCard
              gains={afterHarvestingGains}
              variant="blue"
              savings={savings}
            />
          )}
        </div>

        {/* Holdings */}
        <HoldingsTable />
      </div>
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <Dashboard />
    </AppProvider>
  )
}