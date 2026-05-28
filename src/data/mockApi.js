import holdingsData from "./holdingsData";
import capitalGainsData from "./capitalGainsData";

export const fetchHoldings = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(holdingsData);
        }, 800);
    });
};

export const fetchCapitalGains = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(capitalGainsData.capitalGains);
        }, 600);
    });
};