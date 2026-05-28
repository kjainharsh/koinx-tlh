import { useState, useMemo } from "react"
import { useApp } from "../context/AppContext"
import { formatCurrency, formatNumber } from "../utils/calculations"

function GainCell({ gain, balance }) {
    const isNegative = gain < 0
    return (
        <div>
            <p className={`font-semibold text-sm ${isNegative ? "text-red-400" : "text-green-400"}`}>
                {isNegative ? "" : "+"}{formatCurrency(gain)}
            </p>
            <p className="text-xs text-gray-400 mt-0.5">{formatNumber(balance)} units</p>
        </div>
    )
}

function SortIcon({ field, sortField, sortDir }) {
    const active = sortField === field
    return (
        <span className="inline-flex flex-col ml-1 leading-none">
            <span className={`text-[10px] ${active && sortDir === "asc" ? "text-white" : "text-gray-600"}`}>▲</span>
            <span className={`text-[10px] ${active && sortDir === "desc" ? "text-white" : "text-gray-600"}`}>▼</span>
        </span>
    )
}

export default function HoldingsTable() {
    const { state, dispatch } = useApp()
    const { holdings, selectedHoldings, showAll } = state

    const [sortField, setSortField] = useState(null)
    const [sortDir, setSortDir] = useState("desc")

    function handleSort(field) {
        if (sortField === field) {
            setSortDir(d => d === "asc" ? "desc" : "asc")
        } else {
            setSortField(field)
            setSortDir("desc")
        }
    }

    const sortedHoldings = useMemo(() => {
        if (!sortField) return holdings
        return [...holdings].sort((a, b) => {
            const aVal = sortField === "stcg" ? a.stcg.gain : a.ltcg.gain
            const bVal = sortField === "stcg" ? b.stcg.gain : b.ltcg.gain
            return sortDir === "asc" ? aVal - bVal : bVal - aVal
        })
    }, [holdings, sortField, sortDir])

    const visibleHoldings = showAll ? sortedHoldings : sortedHoldings.slice(0, 5)
    const allSelected = holdings.length > 0 && selectedHoldings.size === holdings.length

    // Map sorted index back to original index for selection
    const originalIndexMap = useMemo(() => {
        return sortedHoldings.map(h => holdings.indexOf(h))
    }, [sortedHoldings, holdings])

    return (
        <div className="bg-[#0d1117] border border-gray-800 rounded-2xl p-5 mt-6">
            <h2 className="text-white font-semibold text-base mb-4">Holdings</h2>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead>
                        <tr className="border-b border-gray-700">
                            <th className="pb-3 pr-3">
                                <input
                                    type="checkbox"
                                    checked={allSelected}
                                    onChange={() => dispatch({ type: allSelected ? "DESELECT_ALL" : "SELECT_ALL" })}
                                    className="w-4 h-4 cursor-pointer accent-blue-500"
                                />
                            </th>
                            <th className="pb-3 pr-4 text-gray-400 font-medium">Asset</th>
                            <th className="pb-3 pr-4 text-gray-400 font-medium">
                                <div>Holdings</div>
                                <div className="text-xs text-gray-500 font-normal">Current Market Rate</div>
                            </th>
                            <th className="pb-3 pr-4 text-gray-400 font-medium">Total Current Value</th>
                            <th
                                className="pb-3 pr-4 text-gray-400 font-medium cursor-pointer select-none hover:text-white transition-colors"
                                onClick={() => handleSort("stcg")}
                            >
                                Short-term <SortIcon field="stcg" sortField={sortField} sortDir={sortDir} />
                            </th>
                            <th
                                className="pb-3 pr-4 text-gray-400 font-medium cursor-pointer select-none hover:text-white transition-colors"
                                onClick={() => handleSort("ltcg")}
                            >
                                Long-Term <SortIcon field="ltcg" sortField={sortField} sortDir={sortDir} />
                            </th>
                            <th className="pb-3 text-gray-400 font-medium">Amount to Sell</th>
                        </tr>
                    </thead>
                    <tbody>
                        {visibleHoldings.map((holding, i) => {
                            const originalIndex = originalIndexMap[i]
                            const isSelected = selectedHoldings.has(originalIndex)
                            const totalCurrentValue = holding.totalHolding * holding.currentPrice

                            return (
                                <tr
                                    key={`${holding.coinName}-${originalIndex}`}
                                    onClick={() => dispatch({ type: "TOGGLE_HOLDING", id: originalIndex })}
                                    className={`border-b border-gray-800 cursor-pointer transition-colors
                    ${isSelected ? "bg-blue-950 bg-opacity-60" : "hover:bg-gray-900 hover:bg-opacity-60"}`}
                                >
                                    <td className="py-4 pr-3">
                                        <input
                                            type="checkbox"
                                            checked={isSelected}
                                            onChange={() => dispatch({ type: "TOGGLE_HOLDING", id: originalIndex })}
                                            onClick={e => e.stopPropagation()}
                                            className="w-4 h-4 cursor-pointer accent-blue-500"
                                        />
                                    </td>
                                    <td className="py-4 pr-4">
                                        <div className="flex items-center gap-3">
                                            <img
                                                src={holding.logo}
                                                alt={holding.coin}
                                                className="w-8 h-8 rounded-full flex-shrink-0"
                                                onError={e => { e.target.src = "https://koinx-statics.s3.ap-south-1.amazonaws.com/currencies/DefaultCoin.svg" }}
                                            />
                                            <div>
                                                <p className="text-white font-semibold">{holding.coinName}</p>
                                                <p className="text-gray-400 text-xs">{holding.coin}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-4 pr-4">
                                        <p className="text-white">{formatNumber(holding.totalHolding)} {holding.coin}</p>
                                        <p className="text-gray-400 text-xs mt-0.5">{formatCurrency(holding.currentPrice)}/{holding.coin}</p>
                                    </td>
                                    <td className="py-4 pr-4 text-white">{formatCurrency(totalCurrentValue)}</td>
                                    <td className="py-4 pr-4">
                                        <GainCell gain={holding.stcg.gain} balance={holding.stcg.balance} />
                                    </td>
                                    <td className="py-4 pr-4">
                                        <GainCell gain={holding.ltcg.gain} balance={holding.ltcg.balance} />
                                    </td>
                                    <td className="py-4 text-white font-medium">
                                        {isSelected
                                            ? `${formatNumber(holding.totalHolding)} ${holding.coin}`
                                            : <span className="text-gray-500">-</span>}
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>

            {holdings.length > 5 && (
                <button
                    onClick={e => { e.stopPropagation(); dispatch({ type: "TOGGLE_SHOW_ALL" }) }}
                    className="mt-4 w-full text-blue-400 hover:text-blue-300 text-sm font-medium py-2 transition-colors"
                >
                    {showAll ? "Show Less ↑" : "View all ↓"}
                </button>
            )}
        </div>
    )
}