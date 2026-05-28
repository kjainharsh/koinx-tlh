import { computeNetGains, formatCurrency } from "../utils/calculations"

export default function CapitalGainsCard({ gains, variant = "dark", savings = null }) {
    const { netStcg, netLtcg, realised } = computeNetGains(gains)
    const isDark = variant === "dark"

    const bg = isDark ? "bg-[#0d1117] border border-gray-800" : "bg-[#1a56db]"
    const labelColor = isDark ? "text-gray-400" : "text-blue-100"
    const dividerColor = isDark ? "border-gray-700" : "border-blue-400"

    function val(v) {
        const neg = v < 0
        const color = isDark
            ? neg ? "text-red-400" : "text-white"
            : "text-white"
        return <span className={`${color} font-medium`}>{formatCurrency(v)}</span>
    }

    return (
        <div className={`rounded-2xl p-5 flex-1 ${bg}`}>
            <h2 className="text-white font-semibold text-base mb-4">
                {isDark ? "Pre Harvesting" : "After Harvesting"}
            </h2>

            {/* Column headers */}
            <div className={`grid grid-cols-3 text-xs font-medium pb-2 border-b ${dividerColor} ${labelColor}`}>
                <span></span>
                <span className="text-center">Short-term</span>
                <span className="text-right">Long-term</span>
            </div>

            {/* Profits */}
            <div className={`grid grid-cols-3 py-2 border-b ${dividerColor} items-center`}>
                <span className={`text-sm ${labelColor}`}>Profits</span>
                <span className="text-center">{val(gains.stcg.profits)}</span>
                <span className="text-right">{val(gains.ltcg.profits)}</span>
            </div>

            {/* Losses */}
            <div className={`grid grid-cols-3 py-2 border-b ${dividerColor} items-center`}>
                <span className={`text-sm ${labelColor}`}>Losses</span>
                <span className="text-center">{val(-gains.stcg.losses)}</span>
                <span className="text-right">{val(-gains.ltcg.losses)}</span>
            </div>

            {/* Net Capital Gains */}
            <div className={`grid grid-cols-3 py-2 items-center`}>
                <span className={`text-sm font-medium ${isDark ? "text-white" : "text-blue-100"}`}>
                    Net Capital Gains
                </span>
                <span className="text-center">{val(netStcg)}</span>
                <span className="text-right">{val(netLtcg)}</span>
            </div>

            {/* Divider */}
            <div className={`border-t ${dividerColor} mt-2 pt-3`}>
                <div className="flex justify-between items-center">
                    <span className={`text-sm font-semibold ${isDark ? "text-white" : "text-blue-100"}`}>
                        {isDark ? "Realised Capital Gains:" : "Effective Capital Gains:"}
                    </span>
                    <span className={`text-2xl font-bold ${realised < 0 ? (isDark ? "text-red-400" : "text-white") : "text-white"}`}>
                        {formatCurrency(realised)}
                    </span>
                </div>
            </div>

            {/* Savings Banner */}
            {savings !== null && savings > 0 && (
                <div className="mt-3 bg-blue-400 bg-opacity-25 border border-blue-300 border-opacity-30 rounded-xl px-4 py-2 flex items-center gap-2">
                    <span className="text-lg">🎉</span>
                    <span className="text-sm text-white">
                        You are going to save upto{" "}
                        <span className="font-bold">{formatCurrency(savings)}</span>
                    </span>
                </div>
            )}
        </div>
    )
}