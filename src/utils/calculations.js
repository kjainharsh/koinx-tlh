export function computeAfterHarvesting(capitalGains, holdings, selectedHoldings) {
    let stcgProfits = capitalGains.stcg.profits
    let stcgLosses = capitalGains.stcg.losses
    let ltcgProfits = capitalGains.ltcg.profits
    let ltcgLosses = capitalGains.ltcg.losses

    selectedHoldings.forEach((index) => {
        const holding = holdings[index]
        if (!holding) return

        const stcgGain = holding.stcg.gain
        const ltcgGain = holding.ltcg.gain

        if (stcgGain > 0) stcgProfits += stcgGain
        else stcgLosses += Math.abs(stcgGain)

        if (ltcgGain > 0) ltcgProfits += ltcgGain
        else ltcgLosses += Math.abs(ltcgGain)
    })

    return {
        stcg: { profits: stcgProfits, losses: stcgLosses },
        ltcg: { profits: ltcgProfits, losses: ltcgLosses }
    }
}

export function computeNetGains(gains) {
    const netStcg = gains.stcg.profits - gains.stcg.losses
    const netLtcg = gains.ltcg.profits - gains.ltcg.losses
    return {
        netStcg,
        netLtcg,
        realised: netStcg + netLtcg
    }
}

export function formatCurrency(value) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    }).format(value)
}

export function formatNumber(value) {
    if (Math.abs(value) < 0.0001) return value.toExponential(2)
    return new Intl.NumberFormat("en-IN", {
        maximumFractionDigits: 6
    }).format(value)
}